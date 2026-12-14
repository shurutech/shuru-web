import { NextResponse } from "next/server";
import {
  logApiError,
  logApiRequest,
  logApiResponse,
} from "@/app/api/_utils/api-logger";

// In-memory token cache
let cachedToken: string;
let tokenExpiry: number = 0;

async function getAccessToken(): Promise<string> {
  const now = Date.now();

  // Return cached token if still valid (with 10s buffer)
  if (cachedToken && now < tokenExpiry - 10000) {
    return cachedToken;
  }

  // Fetch new token
  const params = new URLSearchParams({
    refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
    client_id: process.env.ZOHO_CLIENT_ID!,
    client_secret: process.env.ZOHO_CLIENT_SECRET!,
    grant_type: "refresh_token",
  });

  const oauthUrl = `${process.env.ZOHO_OAUTH_URL}?${params.toString()}`;
  const oauthRes = await fetch(oauthUrl, {
    method: "POST",
  });

  if (!oauthRes.ok) {
    throw new Error(`OAuth failed: ${await oauthRes.text()}`);
  }

  const oauthData = await oauthRes.json();
  /**
   * response format for get access token
      {
          "access_token": "XXX",
          "scope": "XXX,
          "api_domain": "https://www.zohoapis.in",
          "token_type": "Bearer",
          "expires_in": 3600
      }
   */
  // Cache token with expiry (3600s - 10s buffer = 3590s)
  cachedToken = oauthData.access_token;
  tokenExpiry = now + (oauthData.expires_in - 10) * 1000;

  return cachedToken;
}

export async function GET(req: Request) {
  const logContext = await logApiRequest(req, "careers");
  try {
    const accessToken = await getAccessToken();

    const recruitUrl = process.env.ZOHO_RECRUIT_URL + "Job_Openings";
    const res = await fetch(recruitUrl, {
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
      },
    });
    if (!res.ok) {
      const errorText = await res.text();
      const payload = { error: "Failed to fetch", details: errorText };
      const response = NextResponse.json(payload, { status: res.status });
      logApiResponse(logContext, response, "fetch_failed");
      return response;
    }
    const data: Root = await res.json();
    const jobs = (data.data || [])
      .filter((job: JobListingData) => job.Publish !== false)
      .filter((job: JobListingData) => job.Job_Opening_Status === "In-progress")
      .map((job: JobListingData) => ({
        client_name: job.Client_Name?.name || null,
        posting_title: job.Posting_Title || null,
        id: job.id,
        designation: job.Designation || null,
        city: job.City || null,
        work_experience: job.Work_Experience || null,
        job_type: job.Job_Type || null,
        state: job.State || null,
        country: job.Country || null,
        job_opening_name: job.Job_Opening_Name || null,
      }));
    const payload = { data: jobs, success: true };
    const response = NextResponse.json(payload);
    logApiResponse(logContext, response, "ok");
    return response;
  } catch (error) {
    logApiError(logContext, error, "exception");
    const payload = {
      error: "Internal server error",
      details: String(error),
      success: false,
    };
    const response = NextResponse.json(payload, { status: 500 });
    logApiResponse(logContext, response, "exception_response");
    return response;
  }
}

type Root = {
  data: JobListingData[];
  info: {
    per_page: number;
    count: number;
    page: number;
    more_records: string;
  };
};

type JobListingData = {
  Client_Name: ClientName;
  Salary: string | null;
  $currency_symbol: string;
  Posting_Title: string;
  Assigned_Recruiters: AssignedRecruiter[];
  Account_Manager: AccountManager;
  No_of_Candidates_Hired: number;
  Target_Date: string;
  Required_Skills: string;
  Last_Activity_Time: string;
  Industry: string;
  Modified_By: ModifiedBy;
  $state: string;
  $process_flow: boolean;
  Exchange_Rate: number;
  Is_Hot_Job_Opening: boolean;
  Currency: string;
  Zip_Code: string;
  id: string;
  $approved: boolean;
  Publish: boolean;
  Date_Opened: string;
  Designation: string;
  $approval: Approval;
  Modified_Time: string;
  Remote_Job: boolean;
  Created_Time: string;
  $followed: boolean;
  No_of_Candidates_Associated: number;
  $editable: boolean;
  Is_Locked: boolean;
  City: string;
  Job_Opening_Status: string;
  // Associated_Tags: any[];
  Assigned_Recruiter: AssignedRecruiter2[];
  Job_Opening_ID: string;
  Job_Description: string;
  Work_Experience: string;
  Job_Type: string;
  Job_Opening_Name: string;
  Number_of_Positions: string;
  State: string;
  Country: string;
  Created_By: CreatedBy;
  Is_Attachment_Present: boolean;
  $approval_state: string;
  Keep_on_Career_Site: boolean;
};

type ClientName = {
  name: string;
  id: string;
};

type AssignedRecruiter = {
  name: string;
  id: string;
  email: string;
  photoSrc: string;
};

type AccountManager = {
  name: string;
  id: string;
};

type ModifiedBy = {
  name: string;
  id: string;
};

type Approval = {
  delegate: boolean;
  approve: boolean;
  reject: boolean;
  resubmit: boolean;
};

type AssignedRecruiter2 = {
  name: string;
  id: string;
  email: string;
  photoSrc: string;
};

type CreatedBy = {
  name: string;
  id: string;
};
