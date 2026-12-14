"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export interface DailyMetric {
  day: string;
  linesAdded: number;
  linesRemoved: number;
  activeDevelopers: number;
}

interface Props {
  data: DailyMetric[];
  totalLinesAdded: number;
  totalTokensConsumed: number;
}

const BLUE = "#3b82f6";
const ORANGE = "#f97316";
const AMBER = "#f59e0b";
const CHART_RANGE_DAYS = 30;

function formatDay(day: string): string {
  const d = new Date(day + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

function formatCompact(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function parseUtcDay(day: string): Date {
  return new Date(`${day}T00:00:00Z`);
}

function subtractDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() - days);
  return result;
}

export default function MetricsDashboard({
  data,
  totalLinesAdded,
  totalTokensConsumed,
}: Props) {
  const latestDay = data.at(-1)?.day;
  const rangeStart = latestDay
    ? subtractDays(parseUtcDay(latestDay), CHART_RANGE_DAYS - 1)
    : null;
  const chartData = data
    .filter((d) => !rangeStart || parseUtcDay(d.day) >= rangeStart)
    .map((d) => ({ ...d, label: formatDay(d.day) }));

  return (
    <div
      style={{
        fontFamily: "var(--font-poppins, sans-serif)",
        padding: "2rem",
        maxWidth: 1040,
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          color: "#111",
          margin: 0,
          marginBottom: "1.5rem",
        }}
      >
        Agentic Coding Metrics
      </h1>

      {/* KPIs */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          marginBottom: "1.5rem",
        }}
      >
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 16,
            padding: "2.5rem 2rem",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1.25rem",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke={BLUE}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#111",
              }}
            >
              Lines of code added
            </span>
          </div>
          <div
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 800,
              color: "#0b1220",
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            {formatNumber(totalLinesAdded)}
          </div>
        </div>

        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 16,
            padding: "2.5rem 2rem",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1.25rem",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={AMBER}
              stroke={AMBER}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#111",
              }}
            >
              Tokens consumed
            </span>
          </div>
          <div
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 800,
              color: "#0b1220",
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            {formatCompact(totalTokensConsumed)}
          </div>
        </div>
      </div>

      {/* Combo chart */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: "1.5rem",
          marginBottom: "1.5rem",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        <h2
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            marginBottom: "1rem",
            color: "#374151",
          }}
        >
          Lines added vs active developers
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="label" hide />
            <YAxis
              yAxisId="lines"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) =>
                v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)
              }
            />
            <YAxis
              yAxisId="devs"
              orientation="right"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              labelStyle={{ display: "none" }}
              formatter={(value, name) => [
                name === "activeDevelopers"
                  ? Number(value ?? 0)
                  : formatNumber(Number(value ?? 0)),
                name === "activeDevelopers"
                  ? "Active developers"
                  : "Lines added",
              ]}
              contentStyle={{
                border: "1px solid #e5e7eb",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Legend
              formatter={(value) =>
                value === "activeDevelopers"
                  ? "Active developers"
                  : "Lines added"
              }
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            />
            <Bar
              yAxisId="lines"
              dataKey="linesAdded"
              fill={BLUE}
              radius={[2, 2, 0, 0]}
            />
            <Line
              yAxisId="devs"
              type="monotone"
              dataKey="activeDevelopers"
              stroke={ORANGE}
              strokeWidth={2}
              dot={{ r: 3, fill: ORANGE, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
