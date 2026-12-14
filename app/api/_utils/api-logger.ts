type LogOptions = {
  includeBody?: boolean;
};

export type ApiLogContext = {
  requestId: string;
  startedAt: number;
  route: string;
  method: string;
  url: string;
  requestHeaders: Record<string, string>;
  parsedBody?: unknown;
};

const MAX_LOG_BODY_CHARS = 2000;

function truncate(value: string, maxChars: number) {
  if (value.length <= maxChars) return value;
  return `${value.slice(0, maxChars)}...<truncated>`;
}

function headersToObject(headers: Headers) {
  const result: Record<string, string> = {};
  for (const [key, value] of headers.entries()) {
    result[key] = value;
  }
  return result;
}

function safeJsonParse(text: string) {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function serializeBody(body: unknown) {
  if (body === undefined) return undefined;
  if (typeof body === "string") return truncate(body, MAX_LOG_BODY_CHARS);
  try {
    const json = JSON.stringify(body);
    return truncate(json, MAX_LOG_BODY_CHARS);
  } catch {
    return "<unserializable>";
  }
}

export async function logApiRequest(
  req: Request,
  route: string,
  options: LogOptions = {}
): Promise<ApiLogContext> {
  const requestId = Math.random().toString(36).slice(2, 10);
  const startedAt = Date.now();
  const method = req.method;
  const url = req.url;
  const requestHeaders = headersToObject(req.headers);

  let requestBodyText: string | undefined;
  let parsedBody: unknown;
  if (options.includeBody) {
    requestBodyText = await req.clone().text();
    parsedBody = safeJsonParse(requestBodyText);
  }

  const bodyForLog = requestBodyText
    ? truncate(requestBodyText, MAX_LOG_BODY_CHARS)
    : undefined;

  console.log(
    `[api] ${route} requestId=${requestId} method=${method} url=${url} headers=${serializeBody(
      requestHeaders
    )} body=${serializeBody(bodyForLog)}`
  );

  return {
    requestId,
    startedAt,
    route,
    method,
    url,
    requestHeaders,
    parsedBody,
  };
}

export function logApiResponse(
  context: ApiLogContext,
  response: Response,
  step: string
) {
  const durationMs = Date.now() - context.startedAt;
  const responseHeaders = headersToObject(response.headers);

  console.log(
    `[api] ${context.route} requestId=${context.requestId} step=${step} status=${response.status} durationMs=${durationMs} responseHeaders=${serializeBody(
      responseHeaders
    )}`
  );
}

export function logApiError(
  context: ApiLogContext,
  error: unknown,
  step: string
) {
  const durationMs = Date.now() - context.startedAt;
  console.log(
    `[api] ${context.route} requestId=${context.requestId} step=${step} status=error durationMs=${durationMs} error=${serializeBody(
      String(error)
    )}`
  );
}
