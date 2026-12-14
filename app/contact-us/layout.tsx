import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Shuru",
  description:
    "Reach out to Shuru, your trusted partner for software development, product engineering, and AI solutions that drive impact.",
  keywords: [
    "contact Shurutech",
    "get in touch",
    "business inquiry",
    "AI consulting contact",
    "technology consulting",
    "hire developers",
  ],
  openGraph: {
    title: "Contact Us | Shuru",
    description:
      "Reach out to Shuru, your trusted partner for software development, product engineering, and AI solutions that drive impact.",
    url: "https://shurutech.com/contact",
    siteName: "Shurutech",
    images: [
      {
        url: "https://shurutech.com/images/hero-main.jpeg",
        width: 1200,
        height: 630,
        alt: "Contact Shurutech",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Shuru",
    description:
      "Reach out to Shuru, your trusted partner for software development, product engineering, and AI solutions that drive impact.",
    images: ["https://shurutech.com/images/hero-main.jpeg"],
  },
  alternates: {
    canonical: "https://shurutech.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
