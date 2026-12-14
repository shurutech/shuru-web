import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Latest AI & Tech Blog | Shuru",
  description:
    "Discover the latest insights, news, and case studies on AI, Cloud, Data, Software Development and technology.",
  keywords: [
    "technology insights",
    "AI blog",
    "case studies",
    "tech events",
    "engineering blog",
    "product development insights",
    "Shurutech blog",
  ],
  openGraph: {
    title: "Latest AI & Tech Blog | Shuru",
    description:
      "Discover the latest insights, news, and case studies on AI, Cloud, Data, Software Development and technology.",
    url: "https://shurutech.com/insights",
    siteName: "Shurutech",
    images: [
      {
        url: "https://shurutech.com/images/about-us-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Shurutech Insights",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Latest AI & Tech Blog | Shuru",
    description:
      "Discover the latest insights, news, and case studies on AI, Cloud, Data, Software Development and technology.",
    images: ["https://shurutech.com/images/about-us-bg.jpg"],
  },
  alternates: {
    canonical: "https://shurutech.com/insights",
  },
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
