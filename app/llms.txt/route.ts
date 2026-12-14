import { NextResponse } from "next/server";
import {
  SERVICES_ITEMS,
  INDUSTRY_ITEMS,
  LOCATION_ITEMS,
  PORTFOLIO_DATA,
  CONTACTS,
  LOCATIONS,
  LEADERSHIP_TEAM,
  COMPANY_STATS,
} from "@/utils/constant";

// Service data imports - one per service file
// Note: it-staff-augmentation has no data file yet; renders as link-only
import { AI_AND_AUTOMATION } from "@/utils/service-page-data/ai";
import { API_DEVELOPMENT } from "@/utils/service-page-data/api";
import { CLOUD_DEVOPS } from "@/utils/service-page-data/cloud";
import { CUSTOM_SOFTWARE } from "@/utils/service-page-data/custom-software";
import { DATA_VISULISATION } from "@/utils/service-page-data/data-vis";
import { DATA_ENGINEERING } from "@/utils/service-page-data/data-eng";
import { ENGINEERING_TEAM_EXTENSION } from "@/utils/service-page-data/eng-team-extension";
import { PRODCUCT_ENGINEERING } from "@/utils/service-page-data/product-eng";
import { TECH_CONSULTING } from "@/utils/service-page-data/tech-consulting";

// Industry data imports
import { FINTECH_BFSI_INDUSTRY } from "@/utils/industry-page-data/fintech-bfsi";
import { HEALTHCARE_INDUSTRY } from "@/utils/industry-page-data/healthcare";
import { LOGISTICS_SUPPLY_CHAIN_INDUSTRY } from "@/utils/industry-page-data/logistics-supply-chain";
import { ON_DEMAND_INDUSTRY } from "@/utils/industry-page-data/on-demand";
import { REAL_ESTATE_INDUSTRY } from "@/utils/industry-page-data/real-estate";
import { RETAIL_ECOMMERCE_INDUSTRY } from "@/utils/industry-page-data/retail-ecommerce";
import { AGRITECH_INDUSTRY } from "@/utils/industry-page-data/agritech";

export const revalidate = 21600; // 6 hours, matches sitemap.ts

const BASE_URL = "https://shurutech.com";

// Map service slugs → metadata.description from their data files
const SERVICE_DATA_MAP: Record<string, { metadata: { description: string } }> =
  {
    "/services/ai-and-automation": AI_AND_AUTOMATION,
    "/services/api-development-integration": API_DEVELOPMENT,
    "/services/cloud-and-devops": CLOUD_DEVOPS,
    "/services/custom-software-development": CUSTOM_SOFTWARE,
    "/services/data-analytics-and-visualisation": DATA_VISULISATION,
    "/services/data-engineering": DATA_ENGINEERING,
    "/services/engineering-team-extension": ENGINEERING_TEAM_EXTENSION,
    "/services/product-engineering": PRODCUCT_ENGINEERING,
    "/services/tech-consulting": TECH_CONSULTING,
    "/services/it-staff-augmentation": {
      metadata: {
        description:
          "Vetted IT professionals on flexible contracts - from individual contributors to full engineering pods. Hire .NET, Java, Python, Go, Node.js, React, Angular, and more.",
      },
    },
  };

// Map industry slugs → metadata.description from their data files
const INDUSTRY_DATA_MAP: Record<string, { metadata: { description: string } }> =
  {
    "/industries/fintech-bfsi": FINTECH_BFSI_INDUSTRY,
    "/industries/healthcare": HEALTHCARE_INDUSTRY,
    "/industries/logistics-supply-chain": LOGISTICS_SUPPLY_CHAIN_INDUSTRY,
    "/industries/on-demand-apps": ON_DEMAND_INDUSTRY,
    "/industries/real-estate": REAL_ESTATE_INDUSTRY,
    "/industries/retail-ecommerce": RETAIL_ECOMMERCE_INDUSTRY,
    "/industries/agritech": AGRITECH_INDUSTRY,
  };

async function fetchRecentInsights(type: "blog" | "case_study", limit: number) {
  const urlType = type === "case_study" ? "case-study" : "blog";
  try {
    const qs = new URLSearchParams({
      "fields[0]": "slug",
      "fields[1]": "type",
      "fields[2]": "title",
      "fields[3]": "description",
      "filters[type][$eq]": type,
      "filters[isReady][$eq]": "true",
      "sort[0]": "insightPublishDate:desc",
      "pagination[page]": "1",
      "pagination[pageSize]": String(limit),
    });
    const baseUrl = process.env.CMS_BASE_URL ?? "";
    const url = new URL("insights", baseUrl);
    url.search = qs.toString();
    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${process.env.CMS_TOKEN}` },
      next: { revalidate: 21600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data?.data || []).map(
      (item: { slug: string; title: string; description?: string }) => ({
        slug: item.slug,
        type: urlType,
        title: item.title,
        description: item.description,
      })
    );
  } catch {
    return [];
  }
}

export async function GET() {
  const [recentBlogs, recentCaseStudies] = await Promise.all([
    fetchRecentInsights("blog", 10),
    fetchRecentInsights("case_study", 8),
  ]);

  const officeList = LOCATIONS.map((l) => l.country).join(", ");

  const serviceLines = SERVICES_ITEMS.map((s) => {
    const desc = SERVICE_DATA_MAP[s.href]?.metadata.description;
    return desc
      ? `- [${s.name}](${BASE_URL}${s.href}): ${desc}`
      : `- [${s.name}](${BASE_URL}${s.href})`;
  }).join("\n");

  const industryLines = INDUSTRY_ITEMS.map((i) => {
    const desc = INDUSTRY_DATA_MAP[i.href]?.metadata.description;
    return desc
      ? `- [${i.name}](${BASE_URL}${i.href}): ${desc}`
      : `- [${i.name}](${BASE_URL}${i.href})`;
  }).join("\n");

  const locationLines = LOCATION_ITEMS.map(
    (l) => `- [${l.name}](${BASE_URL}${l.href})`
  ).join("\n");

  const portfolioLines = PORTFOLIO_DATA.map(
    (p) => `- ${p.title}: ${p.subtitle}`
  ).join("\n");

  const leadershipLines = LEADERSHIP_TEAM.map(
    (l) => `- **${l.name}** - ${l.title}`
  ).join("\n");

  const contactLines = CONTACTS.map((c) => `- **${c.title}**: ${c.email}`).join(
    "\n"
  );

  const blogLines = recentBlogs.length
    ? recentBlogs
        .map(
          (b: {
            title: string;
            type: string;
            slug: string;
            description?: string;
          }) => {
            const desc = b.description ? `: ${b.description}` : "";
            return `- [${b.title}](${BASE_URL}/insights/${b.type}/${b.slug})${desc}`;
          }
        )
        .join("\n")
    : `- [View all blog posts](${BASE_URL}/insights?category=Blog)`;

  const caseStudyLines = recentCaseStudies.length
    ? recentCaseStudies
        .map(
          (c: {
            title: string;
            type: string;
            slug: string;
            description?: string;
          }) => {
            const desc = c.description ? `: ${c.description}` : "";
            return `- [${c.title}](${BASE_URL}/insights/${c.type}/${c.slug})${desc}`;
          }
        )
        .join("\n")
    : `- [View all case studies](${BASE_URL}/insights?category=Case+Study)`;

  const content = `# ShuruTech

> ShuruTech is an AI-native engineering and technology consulting company. We help startups, scale-ups, and enterprises build software products, automate operations with AI, and extend engineering capacity with elite remote talent. Offices in ${officeList}. Serving clients across the Middle East, Southeast Asia, North America, and Europe.

ShuruTech (also known as Shuru) operates with ${COMPANY_STATS.engineers} AI-native engineers, ${COMPANY_STATS.model}, supporting ${COMPANY_STATS.stacks} technology stacks. Every engagement starts AI-first - we identify where automation and intelligence can reduce cost and accelerate time-to-market before defaulting to traditional software approaches.

## Services

${serviceLines}

## Industries

${industryLines}

## Location Pages

${locationLines}

## Key Pages

- [About ShuruTech](${BASE_URL}/about-us): Company story, leadership team, mission, and values
- [Our Work](${BASE_URL}/work): Client portfolio and results
- [Insights & Blog](${BASE_URL}/insights): Technical articles, case studies, and engineering content
- [Careers](${BASE_URL}/careers): Open roles for engineers, PMs, and growth professionals
- [Contact Us](${BASE_URL}/contact-us): Sales inquiries and partnerships

## Leadership

${leadershipLines}

## Key Facts

- ${COMPANY_STATS.engineers} AI-native engineers
- ${COMPANY_STATS.locations} global offices: ${LOCATIONS.map((l) => l.country).join(", ")}
- ${COMPANY_STATS.model} organization
- ${COMPANY_STATS.stacks} technology stacks

## Notable Clients

${portfolioLines}

## Contact

${contactLines}
- Website: ${BASE_URL}/contact-us

## Recent Blog Posts

${blogLines}

## Recent Case Studies

${caseStudyLines}

`;

  return new NextResponse(content.trim(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=43200",
    },
  });
}
