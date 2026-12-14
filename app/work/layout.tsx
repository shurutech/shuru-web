import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Portfolio - Shuru | Our Client Success Stories",
  description:
    "Explore Shuru's case studies showcasing how we have solved business challenges and brought real impact.",
  keywords: [
    "Shurutech portfolio",
    "case studies",
    "client projects",
    "AI projects",
    "product development work",
    "technology solutions",
    "software projects",
  ],
  openGraph: {
    title: "Our Portfolio - Shuru | Our Client Success Stories",
    description:
      "Explore Shuru's case studies showcasing how we have solved business challenges and brought real impact.",
    url: "https://shurutech.com/work",
    siteName: "Shurutech",
    images: [
      {
        url: "https://shurutech.com/images/about-us-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Shurutech Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Portfolio - Shuru | Our Client Success Stories",
    description:
      "Explore Shuru's case studies showcasing how we have solved business challenges and brought real impact.",
    images: ["https://shurutech.com/images/about-us-bg.jpg"],
  },
  alternates: {
    canonical: "https://shurutech.com/work",
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
