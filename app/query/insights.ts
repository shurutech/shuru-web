"use client";

import {
  useQuery,
  queryOptions,
  keepPreviousData,
} from "@tanstack/react-query";
import { mapInsightToUI } from "@/app/types/insights";
import type { StrapiPaginated, StrapiInsight } from "@/app/types/insights";
import type { InterfaceInsightFeed } from "@/models/InsightFeed";

/** ---------- List Types & Fetcher ---------- **/
export type GetInsightsParams = {
  page?: number;
  pageSize?: number;
  title?: string; // containsi
  type?: string; // blog | event | video | case study
  priority?: number;
  priorityFilterType?: "eq" | "lte" | "gte"; // $eq, $lte (less than or equal), $gte (greater than or equal)
  excludePrioritiesUpTo?: number; // exclude priorities from 1 up to this value (e.g., 6 means exclude 1-6)
  fetchOnlyReady?: boolean; // when true, only fetch items where isReady=true; when false, fetch all
};

const fetchInsights = async (p: GetInsightsParams) => {
  const qs = new URLSearchParams();
  if (p.page) qs.set("page", String(p.page));
  if (p.pageSize) qs.set("pageSize", String(p.pageSize));
  if (p.title) qs.set("title", p.title);
  if (p.type) qs.set("type", p.type);
  if (p.priority !== undefined) {
    qs.set("priority", String(p.priority));
    if (p.priorityFilterType) {
      qs.set("priorityFilterType", p.priorityFilterType);
    }
  }
  if (p.excludePrioritiesUpTo !== undefined) {
    qs.set("excludePrioritiesUpTo", String(p.excludePrioritiesUpTo));
  }
  if (p.fetchOnlyReady !== undefined) {
    qs.set("fetchOnlyReady", String(p.fetchOnlyReady));
  }

  const res = await fetch(`/api/insights?${qs.toString()}`, {
    // Let React Query do the caching; server route already revalidates
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`/api/insights (list): ${res.status}`);
  return res.json() as Promise<StrapiPaginated<StrapiInsight>>;
};

export const insightsKeys = {
  all: ["insights"] as const,
  list: (p: GetInsightsParams) => [...insightsKeys.all, "list", p] as const,
  detail: (id: number | string) => [...insightsKeys.all, "detail", id] as const,
  detailBySlug: (slug: string) =>
    [...insightsKeys.all, "detailBySlug", slug] as const,
};

export function insightsQueryOptions(p: GetInsightsParams) {
  return queryOptions({
    queryKey: insightsKeys.list(p),
    queryFn: () => fetchInsights(p),
    placeholderData: keepPreviousData,
    staleTime: 0, // always refetch to get latest data
  });
}

export function useInsights(p: GetInsightsParams) {
  const q = useQuery(insightsQueryOptions(p));
  const items = (q.data?.data ?? []).map(mapInsightToUI) as InterfaceInsightFeed[];
  const pagination = q.data?.meta.pagination;
  return { ...q, items, pagination };
}

/** ---------- Detail (by ID) Types & Fetcher ---------- **/
export type GetInsightByIdParams = {
  id: number | string;
};

const fetchInsightById = async ({ id }: GetInsightByIdParams) => {
  const qs = new URLSearchParams();
  qs.set("id", String(id)); // route converts to filters[id][$eq]
  const res = await fetch(`/api/insights?${qs.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`/api/insights (detail): ${res.status}`);
  return res.json() as Promise<StrapiPaginated<StrapiInsight>>;
};

export function useInsight(id?: number | string) {
  const q = useQuery({
    queryKey: id ? insightsKeys.detail(id) : insightsKeys.detail("undefined"),
    queryFn: () => fetchInsightById({ id: id as number | string }),
    enabled: id != null,
    staleTime: 0, // always refetch to get latest data
  });

  const raw = q.data?.data?.[0]; // Strapi returns an array even for id filter
  const item = raw ? mapInsightToUI(raw) : undefined;

  return { ...q, item };
}

/** ---------- Detail by Slug Types & Fetcher ---------- **/
export type GetInsightBySlugParams = {
  slug: string;
};

const fetchInsightBySlug = async ({ slug }: GetInsightBySlugParams) => {
  const qs = new URLSearchParams();
  qs.set("slug", slug);
  const res = await fetch(`/api/insights?${qs.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`/api/insights (detail by slug): ${res.status}`);
  return res.json() as Promise<StrapiPaginated<StrapiInsight>>;
};

export function useInsightBySlug(slug?: string) {
  const q = useQuery({
    queryKey: slug
      ? insightsKeys.detailBySlug(slug)
      : insightsKeys.detailBySlug("undefined"),
    queryFn: () => fetchInsightBySlug({ slug: slug as string }),
    enabled: slug != null && slug !== "",
    staleTime: 0, // always refetch to get latest data
  });

  const raw = q.data?.data?.[0]; // Strapi returns an array
  const item = raw ? mapInsightToUI(raw) : undefined;

  return { ...q, item };
}
