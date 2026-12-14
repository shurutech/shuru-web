import { MetadataRoute } from "next";
import {
  INDUSTRY_ITEMS,
  LOCATION_ITEMS,
  SERVICES_ITEMS,
} from "@/utils/constant";
export const revalidate = 21600; // 6 hours
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://shurutech.com";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Service pages
  const servicePages: MetadataRoute.Sitemap = SERVICES_ITEMS.map((service) => ({
    url: `${baseUrl}${service.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Industry pages
  const industryPages: MetadataRoute.Sitemap = INDUSTRY_ITEMS.map(
    (industry) => ({
      url: `${baseUrl}${industry.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })
  );

  // Location pages
  const locationPages: MetadataRoute.Sitemap = LOCATION_ITEMS.map(
    (location) => ({
      url: `${baseUrl}${location.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })
  );

  // Fetch insights from API
  let insightPages: MetadataRoute.Sitemap = [];
  try {
    const allInsights: Array<{
      id: number;
      documentId: string;
      slug: string;
      type: string;
    }> = [];
    let page = 1;
    let hasMore = true;

    // Fetch all pages (only ready items)
    while (hasMore) {
      const res = await fetch(
        `${process.env.CMS_BASE_URL}insights?fields=slug,type&filters[type][$eq]=blog&filters[type][$eq]=case_study&filters[isReady][$eq]=true&pagination[page]=${page}&pagination[pageSize]=100`,
        {
          headers: {
            Authorization: `Bearer ${process.env.CMS_TOKEN}`,
          },
          next: { revalidate: 21600 },
        }
      );

      if (!res.ok) break;

      const data: {
        data: Array<{
          id: number;
          documentId: string;
          slug: string;
          type: string;
        }>;
        meta: {
          pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
          };
        };
      } = await res.json();

      const insights = data?.data || [];
      allInsights.push(...insights);

      const pagination = data?.meta?.pagination;
      hasMore = pagination && page < pagination.pageCount;
      page++;
    }

    insightPages = allInsights.map((insight) => {
      const typeMap: Record<string, string> = {
        blog: "blog",
        case_study: "case-study",
        event: "event",
        video: "video",
      };

      const type = typeMap[insight.type || "blog"] || "blog";
      const slug = insight.slug;

      return {
        url: `${baseUrl}/insights/${type}/${slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      };
    });
  } catch (error) {
    console.error("Error fetching insights for sitemap:", error);
  }

  return [
    ...staticPages,
    ...servicePages,
    ...industryPages,
    ...locationPages,
    ...insightPages,
  ];
}
