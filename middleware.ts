import { NextRequest, NextResponse } from "next/server";

const REQUEST_LOG_PREFIX = "[request]";
const API_LOG_PREFIX = "[api]";
const MAX_BODY_CHARS = Number(process.env.REQUEST_BODY_LOG_MAX_CHARS ?? "500");

async function getBodyPreview(req: NextRequest, maxChars: number) {
  const clone = req.clone();
  const text = await clone.text();
  const bytes = new TextEncoder().encode(text).length;
  if (!text) {
    return { preview: "[empty]", bytes, truncated: false };
  }
  if (maxChars > 0 && text.length > maxChars) {
    return {
      preview: `${text.slice(0, maxChars)}...[truncated]`,
      bytes,
      truncated: true,
    };
  }
  return { preview: text, bytes, truncated: false };
}

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  if (pathname.startsWith("/_next") || pathname.startsWith("/images")) {
    return NextResponse.next();
  }
  const method = req.method;
  const host = req.headers.get("host") ?? "-";
  const ip = req.headers.get("x-forwarded-for") ?? "-";
  const userAgent = req.headers.get("user-agent") ?? "-";
  const url = `${pathname}${search}`;

  const baseLog = `${REQUEST_LOG_PREFIX} ${method} ${url} host=${host} ip=${ip} ua=${userAgent}`;
  try {
    const { preview, bytes, truncated } = await getBodyPreview(
      req,
      MAX_BODY_CHARS
    );
    const truncLabel = truncated ? " truncated" : "";
    console.log(`${baseLog} body bytes=${bytes}${truncLabel} ${preview}`);
  } catch (error) {
    console.log(`${baseLog} body failed error=${String(error)}`);
  }

  if (pathname.startsWith("/api/")) {
    console.log(`${API_LOG_PREFIX} ${method} ${url} host=${host} ip=${ip}`);
  }

  return NextResponse.next();
}
