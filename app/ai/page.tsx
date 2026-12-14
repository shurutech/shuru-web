import { Metadata } from "next";
import MetricsDashboard, { DailyMetric } from "./MetricsDashboard";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface StrapiMetricDoc {
  id: number;
  day: string;
  userEmail: string;
  linesAdded: number;
  linesRemoved: number;
}

interface StrapiTokenDoc {
  id: number;
  input_tokens: number | string | null;
  output_tokens: number | string | null;
  cache_read_tokens: number | string | null;
  cache_creation_tokens: number | string | null;
}

interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

async function fetchMetrics(): Promise<DailyMetric[]> {
  const baseUrl = process.env.CMS_BASE_URL?.replace(/\/+$/, "");
  const token = process.env.CMS_TOKEN;

  if (!baseUrl || !token) return [];

  const allDocs: StrapiMetricDoc[] = [];
  let page = 1;

  while (true) {
    // Use raw bracket notation — URLSearchParams encodes [ ] as %5B %5D which Strapi ignores
    const qs = `pagination[page]=${page}&pagination[pageSize]=100&sort=day:asc`;

    const res = await fetch(`${baseUrl}/daily-code-metrics?${qs}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(
        "[ai/metrics] fetch failed:",
        res.status,
        await res.text().catch(() => "")
      );
      break;
    }

    const json: StrapiResponse<StrapiMetricDoc> = await res.json();

    if (json.data?.length > 0) {
      console.log(
        `[ai/metrics] page ${page} day range: ${json.data[0].day} → ${json.data[json.data.length - 1].day}`
      );
    }
    allDocs.push(...json.data);

    if (page >= json.meta.pagination.pageCount) break;
    page++;
  }
  const byDay = new Map<
    string,
    { linesAdded: number; linesRemoved: number; users: Set<string> }
  >();

  for (const doc of allDocs) {
    const day = doc.day?.slice(0, 10);
    if (!day) continue;

    let entry = byDay.get(day);
    if (!entry) {
      entry = { linesAdded: 0, linesRemoved: 0, users: new Set() };
      byDay.set(day, entry);
    }
    entry.linesAdded += Number(doc.linesAdded ?? 0);
    entry.linesRemoved += Number(doc.linesRemoved ?? 0);
    if (doc.userEmail) entry.users.add(doc.userEmail);
  }

  return Array.from(byDay.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, { linesAdded, linesRemoved, users }]) => ({
      day,
      linesAdded,
      linesRemoved,
      activeDevelopers: users.size,
    }));
}

async function fetchTotalTokensConsumed(): Promise<number> {
  const baseUrl = process.env.CMS_BASE_URL?.replace(/\/+$/, "");
  const token = process.env.CMS_TOKEN;

  if (!baseUrl || !token) return 0;

  let total = 0;
  let page = 1;

  while (true) {
    const qs = `pagination[page]=${page}&pagination[pageSize]=100`;

    const res = await fetch(`${baseUrl}/claude-code-daily-tokens?${qs}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(
        "[ai/tokens] fetch failed:",
        res.status,
        await res.text().catch(() => "")
      );
      break;
    }

    const json: StrapiResponse<StrapiTokenDoc> = await res.json();

    for (const doc of json.data ?? []) {
      total +=
        Number(doc.input_tokens ?? 0) +
        Number(doc.output_tokens ?? 0) +
        Number(doc.cache_read_tokens ?? 0) +
        Number(doc.cache_creation_tokens ?? 0);
    }

    if (page >= (json.meta?.pagination?.pageCount ?? 0)) break;
    page++;
  }

  return total;
}

export default async function AiDashboardPage() {
  const [metrics, totalTokensConsumed] = await Promise.all([
    fetchMetrics(),
    fetchTotalTokensConsumed(),
  ]);
  const totalLinesAdded = metrics.reduce((s, r) => s + r.linesAdded, 0);

  return (
    <main
      style={{ minHeight: "100vh", background: "#f9fafb", paddingTop: "6rem" }}
    >
      <MetricsDashboard
        data={metrics}
        totalLinesAdded={totalLinesAdded}
        totalTokensConsumed={totalTokensConsumed}
      />
    </main>
  );
}
