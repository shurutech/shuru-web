import { NextResponse } from "next/server";
import { CMS_BASE_URL, CMS_TOKEN } from "@/app/api/api.config";
import {
  logApiError,
  logApiRequest,
  logApiResponse,
} from "@/app/api/_utils/api-logger";

export const revalidate = 0; // disable route-level caching
export const dynamic = "force-dynamic"; // ensure dynamic rendering

export async function GET(req: Request) {
  const logContext = await logApiRequest(req, "insights");
  const { searchParams } = new URL(req.url);

  const page = searchParams.get("page") ?? "1";
  const pageSize = searchParams.get("pageSize") ?? "9";
  const title = searchParams.get("title") ?? "";
  const type = searchParams.get("type") ?? "";
  const id = searchParams.get("id") ?? ""; // when present, we fetch a single item
  const slug = searchParams.get("slug") ?? "";
  const priority = searchParams.get("priority") ?? "";
  const priorityFilterType = searchParams.get("priorityFilterType") ?? "eq";
  const excludePrioritiesUpTo = searchParams.get("excludePrioritiesUpTo") ?? "";
  const fetchOnlyReadyParam = searchParams.get("fetchOnlyReady");
  const fetchOnlyReady =
    fetchOnlyReadyParam === "true" || fetchOnlyReadyParam === null; // default to true

  const qs = new URLSearchParams();

  // filters - prioritize slug over id
  if (slug) {
    qs.set("filters[slug][$eq]", slug);
  } else if (id) {
    qs.set("filters[id][$eq]", id);
  }

  // filters
  if (type) qs.set("filters[type][$eq]", type);
  if (title) qs.set("filters[title][$containsi]", title);

  if (priority) {
    // priority is basically ordering
    // currently it is used to fetch those 6 case studies which fit the masonry layout perfectly
    const operator =
      priorityFilterType === "lte"
        ? "$lte"
        : priorityFilterType === "gte"
          ? "$gte"
          : "$eq";
    qs.set(`filters[priority][${operator}]`, priority);
  }

  // Exclude priorities from 1 up to the specified value (e.g., 6 means exclude 1-6)
  if (excludePrioritiesUpTo) {
    // Use $or: either priority is null OR priority > excludePrioritiesUpTo OR priority <= 0
    qs.set(`filters[$or][0][priority][$null]`, "true");
    qs.set(`filters[$or][1][priority][$gt]`, excludePrioritiesUpTo);
    qs.set(`filters[$or][2][priority][$lte]`, "0");
  }

  // populate (both modes)
  qs.set("populate[coverImage]", "true");
  // Support multiple authors - populate authors array with avatar
  qs.set("populate[authors][populate]", "avatar");
  // Keep author for backward compatibility
  qs.set("populate[author][populate]", "avatar");
  qs.set("sort[0]", "insightPublishDate:desc");

  // By default, only fetch ready items. If fetchOnlyReady is false, fetch all items
  if (fetchOnlyReady) {
    qs.set("filters[isReady][$eq]", "true");
  }

  // pagination only for list mode (no id)
  if (!id && !slug) {
    qs.set("pagination[page]", page);
    qs.set("pagination[pageSize]", pageSize);

    // Note: We don't use fields trimming in list mode because we need relations (authors, coverImage)
    // Fields trimming would exclude populated relations even if we populate them
  }

  const url = `${CMS_BASE_URL}insights?${qs.toString()}`;

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${CMS_TOKEN}`,
        "Content-Type": "application/json",
      },
      cache: "no-store", // disable fetch caching
    });

    if (!res.ok) {
      const details = await res.text().catch(() => "");
      const payload = { error: "Failed to fetch insights", details };
      const response = NextResponse.json(payload, { status: res.status });
      logApiResponse(logContext, response, "fetch_failed");
      return response;
    }

    const data = await res.json();
    const response = NextResponse.json(data);
    logApiResponse(logContext, response, "ok");
    return response;
  } catch (error) {
    logApiError(logContext, error, "exception");
    const payload = {
      error: "Unexpected server error",
      details: (error as Error).message,
    };
    const response = NextResponse.json(payload, { status: 500 });
    logApiResponse(logContext, response, "exception_response");
    return response;
  }
}
