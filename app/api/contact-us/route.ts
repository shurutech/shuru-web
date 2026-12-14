import { NextRequest, NextResponse } from "next/server";
import {
  logApiError,
  logApiRequest,
  logApiResponse,
} from "@/app/api/_utils/api-logger";

export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  message: string;
};

// ============================================
// Generate JWT for Google Service Account
// ============================================
async function generateJWT() {
  console.log("[api] contact-us step=generate_jwt_start");
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!serviceAccountEmail || !privateKey) {
    console.log("[api] contact-us step=generate_jwt_missing_credentials");
    throw new Error("Service account credentials not configured");
  }

  const now = Math.floor(Date.now() / 1000);
  const header = {
    alg: "RS256",
    typ: "JWT",
  };

  const payload = {
    iss: serviceAccountEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const encoder = new TextEncoder();
  const headerB64 = btoa(JSON.stringify(header))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
  const payloadB64 = btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");

  const signatureInput = `${headerB64}.${payloadB64}`;

  // Import private key
  const keyData = privateKey
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s/g, "");
  const binaryKey = Uint8Array.from(atob(keyData), (c) => c.charCodeAt(0));

  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    binaryKey,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    encoder.encode(signatureInput)
  );

  const signatureB64 = btoa(String.fromCharCode(...new Uint8Array(signature)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");

  console.log("[api] contact-us step=generate_jwt_success");
  return `${signatureInput}.${signatureB64}`;
}

// ============================================
// Get OAuth2 Access Token
// ============================================
async function getAccessToken() {
  console.log("[api] contact-us step=get_access_token_start");
  const jwt = await generateJWT();

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  });

  if (!response.ok) {
    const error = await response.text();
    console.log("[api] contact-us step=get_access_token_failed");
    throw new Error(`Failed to get access token: ${error}`);
  }

  const data = await response.json();
  console.log("[api] contact-us step=get_access_token_success");
  return data.access_token;
}

// ============================================
// Save to Google Sheets using REST API with OAuth2
// ============================================
async function saveToGoogleSheet(data: FormData) {
  console.log("[api] contact-us step=save_sheet_start");
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!spreadsheetId) {
    console.log("[api] contact-us step=save_sheet_missing_sheet_id");
    console.warn("GOOGLE_SHEET_ID not configured, skipping sheet save");
    return;
  }

  const timestamp = new Date().toISOString();
  const values = [
    [
      timestamp,
      data.firstName,
      data.lastName,
      data.email,
      data.countryCode,
      data.phone,
      data.message,
      "Pending", // Status column for Apps Script
    ],
  ];

  const accessToken = await getAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/!A:H:append?valueInputOption=RAW`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      values: values,
    }),
  });

  if (!response.ok) {
    console.log("[api] contact-us step=save_sheet_failed");
    throw new Error(`Failed to save to Google Sheets`);
  }

  console.log("[api] contact-us step=save_sheet_success");
}

// ============================================
// Main API Route Handler
// ============================================
export async function POST(req: NextRequest) {
  const logContext = await logApiRequest(req, "contact-us", {
    includeBody: true,
  });
  try {
    const data =
      (logContext.parsedBody as FormData | undefined) ?? (await req.json());

    // Validate data
    if (!data.firstName || !data.email || !data.message) {
      const payload = { error: "Missing required fields" };
      const response = NextResponse.json(payload, { status: 400 });
      logApiResponse(logContext, response, "validation_failed");
      return response;
    }

    await saveToGoogleSheet(data);

    const payload = {
      success: true,
      message: "Form submitted successfully",
    };
    const response = NextResponse.json(payload, { status: 200 });
    logApiResponse(logContext, response, "ok");
    return response;
  } catch (error) {
    logApiError(logContext, error, "exception");
    const payload = { error: "Failed to process form submission" };
    const response = NextResponse.json(payload, { status: 500 });
    logApiResponse(logContext, response, "exception_response");
    return response;
  }
}

// Allow GET requests with query params for environments where POST is problematic.
export async function GET(req: NextRequest) {
  const logContext = await logApiRequest(req, "contact-us", {
    includeBody: false,
  });

  try {
    // Read values from query params
    const url = req.nextUrl || new URL(req.url);
    const params = url.searchParams;
    const data: FormData = {
      firstName: params.get("firstName") || "",
      lastName: params.get("lastName") || "",
      email: params.get("email") || "",
      countryCode: params.get("countryCode") || "",
      phone: params.get("phone") || "",
      message: params.get("message") || "",
    };

    // Validate data
    if (!data.firstName || !data.email || !data.message) {
      const payload = { error: "Missing required fields" };
      const response = NextResponse.json(payload, { status: 400 });
      logApiResponse(logContext, response, "validation_failed_get");
      return response;
    }

    await saveToGoogleSheet(data);

    const payload = {
      success: true,
      message: "Form submitted successfully",
    };
    const response = NextResponse.json(payload, { status: 200 });
    logApiResponse(logContext, response, "ok_get");
    return response;
  } catch (error) {
    logApiError(logContext, error, "exception_get");
    const payload = { error: "Failed to process form submission" };
    const response = NextResponse.json(payload, { status: 500 });
    logApiResponse(logContext, response, "exception_response_get");
    return response;
  }
}
