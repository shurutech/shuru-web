import { SERVICES_ITEMS } from "@/utils/constant";
import { redirect } from "next/navigation";
import { Service } from "@/utils/types";
import type { Metadata } from "next";

import { AI_AND_AUTOMATION } from "@/utils/service-page-data/ai";
import { API_DEVELOPMENT } from "@/utils/service-page-data/api";
import { CLOUD_DEVOPS } from "@/utils/service-page-data/cloud";
import { DATA_VISULISATION } from "@/utils/service-page-data/data-vis";
import { DATA_ENGINEERING } from "@/utils/service-page-data/data-eng";
import { PRODCUCT_ENGINEERING } from "@/utils/service-page-data/product-eng";
import { CUSTOM_SOFTWARE } from "@/utils/service-page-data/custom-software";
import { TECH_CONSULTING } from "@/utils/service-page-data/tech-consulting";
import { ENGINEERING_TEAM_EXTENSION } from "@/utils/service-page-data/eng-team-extension";
import { AI_NATIVE_ENGINEERING_FINTECH } from "@/utils/service-page-data/ai-native-engineering-fintech";
import { STAFF_AUGMENTATION } from "@/utils/service-page-data/staff-augmentation";
import { AI_NATIVE_ENGINEERING } from "@/utils/service-page-data/ai-native-engineering";
import { HIRE_SENIOR_ENGINEERS } from "@/utils/service-page-data/hire-senior-engineers";
import { HIRE_FORWARD_DEPLOYED_ENGINEERS } from "@/utils/service-page-data/hire-forward-deployed-engineers";

import DefaultServicePage from "./_components/default-service-page";
import StaffAugmentationPage from "./_components/custom-page-layout-01";
import HireSeniorEngineersPage from "./_components/custom-page-layout-02";

async function getServiceData(slug: string): Promise<Service | null> {
  const data: Record<string, Service | null> = {
    "ai-and-automation": AI_AND_AUTOMATION,
    "api-development-integration": API_DEVELOPMENT,
    "cloud-and-devops": CLOUD_DEVOPS,
    "custom-software-development": CUSTOM_SOFTWARE,
    "data-analytics-and-visualisation": DATA_VISULISATION,
    "data-engineering": DATA_ENGINEERING,
    "engineering-team-extension": ENGINEERING_TEAM_EXTENSION,
    "product-engineering": PRODCUCT_ENGINEERING,
    "tech-consulting": TECH_CONSULTING,
    "it-staff-augmentation": STAFF_AUGMENTATION,
    "ai-native-engineering-for-fintech": AI_NATIVE_ENGINEERING_FINTECH,
    "hire-forward-deployed-engineers": HIRE_FORWARD_DEPLOYED_ENGINEERS,
    "ai-native-engineering": AI_NATIVE_ENGINEERING,
    "hire-senior-engineers-for-startups": HIRE_SENIOR_ENGINEERS,
  };

  return data[slug] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getServiceData(slug);

  if (!data) {
    return {
      title: "Service Not Found - Shurutech",
      description: "The requested service could not be found.",
    };
  }

  return {
    title: data.metadata.title,
    description: data.metadata.description,
    keywords: [
      data.landing.title,
      "Shurutech services",
      "technology solutions",
      "software development",
      "AI solutions",
    ],
    openGraph: {
      title: data.landing.title,
      description: data.landing.subtitle,
      url: `https://shurutech.com/services/${slug}`,
      siteName: "Shurutech",
      images: [
        {
          url: `https://shurutech.com${data.landing.bg.text}`,
          width: 1200,
          height: 630,
          alt: data.landing.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.landing.title,
      description: data.landing.subtitle,
      images: [`https://shurutech.com${data.landing.bg.text}`],
    },
    alternates: {
      canonical: `https://shurutech.com/services/${slug}`,
    },
  };
}

function isCustomPageSlug(slug: string) {
  return (
    slug === "it-staff-augmentation" ||
    slug === "ai-native-engineering-for-fintech" ||
    slug === "ai-native-engineering" ||
    slug === "hire-forward-deployed-engineers"
  );
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const found = SERVICES_ITEMS.find((item) => {
    const segments = item.href.replace(/^\//, "").split("/");
    const lastSegment = segments[segments.length - 1];
    return lastSegment === slug;
  });

  if (!found) redirect("/");

  const data = await getServiceData(slug);
  if (!data) redirect("/");

  if (slug === "hire-senior-engineers-for-startups") {
    return <HireSeniorEngineersPage slug={slug} data={data} />;
  }

  if (isCustomPageSlug(slug)) {
    return <StaffAugmentationPage slug={slug} data={data} />;
  }

  return <DefaultServicePage slug={slug} data={data} />;
}
