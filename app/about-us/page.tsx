import AboutOverview from "@/components/about-us/about-overview/AboutOverview";
import styles from "./page.module.css";
import OurVows from "@/components/about-us/our-vows/OurVows";
import FoundingTeam from "@/components/about-us/founding-team/FoundingTeam";
import ContentDivider from "@/components/content-divider";
import OurTeam from "@/components/about-us/our-team/OurTeam";
import WhyUs from "@/components/about-us/why-us/WhyUs";
import Footer from "@/components/footer";
import BlogSection from "@/components/Blogs";
import Card from "@/components/cards";
import { TESTIMONIALS } from "@/utils/constant";
import LandingSection from "@/components/landing";
import type { Metadata } from "next";
import ImgShowcase from "@/components/img-showcase";
import JsonLd from "@/components/JsonLd";
import {
  webpageJsonLd,
  breadcrumbJsonLd,
  peopleJsonLd,
  reviewsJsonLd,
} from "@/lib/schema/jsonld";

export const metadata: Metadata = {
  title: "About Shuru | AI-Native Engineering Company",
  description:
    "An AI-native engineering company supporting businesses build and scale with top 1% technical talent and founder-led expertise.",
  keywords: [
    "about Shurutech",
    "technology company",
    "AI-native team",
    "founding team",
    "tech leadership",
    "software development company",
    "remote engineering team",
  ],
  openGraph: {
    title: "About Shuru | AI-Native Engineering Company",
    description:
      "An AI-native engineering company supporting businesses build and scale with top 1% technical talent and founder-led expertise.",
    url: "https://shurutech.com/about-us",
    siteName: "Shurutech",
    images: [
      {
        url: "https://shurutech.com/images/about-us-bg.jpg",
        width: 1200,
        height: 630,
        alt: "About Shurutech",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Shuru | AI-Native Engineering Company",
    description:
      "An AI-native engineering company supporting businesses build and scale with top 1% technical talent and founder-led expertise.",
    images: ["https://shurutech.com/images/about-us-bg.jpg"],
  },
  alternates: {
    canonical: "https://shurutech.com/about-us",
  },
};

export default function AboutUs() {
  const MEMBERS = [
    {
      name: "Diwakar Kaushik",
      role: "CEO & Co-founder",
      photo: "/images/Diwakar.png",
    },
    {
      name: "Kshitij Bhardwaj",
      role: "COO & Co-founder",
      photo: "/images/Kshitij.png",
    },
    {
      name: "Akashdeep Singh",
      role: "CTO & Co-founder",
      photo: "/images/Akash.png",
    },
    {
      name: "Prabhakar Kaushik",
      role: "SVP, Growth & Marketing",
      photo: "/images/Prabhakar.png",
    },
    {
      name: "Aram Bhusal",
      role: "SVP, Technology",
      photo: "/images/Aram_Bhusal.jpeg",
    },
    {
      name: "Mehakdeep Singh",
      role: "SVP & Head of AI",
      photo: "/images/MSK-HeadOfAI.jpeg",
    },
  ];

  const leadershipPeople = peopleJsonLd(
    MEMBERS.map((m) => ({
      name: m.name,
      jobTitle: m.role,
      imagePath: m.photo,
    }))
  );

  const testimonialReviews = reviewsJsonLd(
    TESTIMONIALS.map((t) => ({
      authorName: "ShuruTech",
      authorRole: t.authorRole,
      rating: t.rating,
      quote: t.quote,
    }))
  );

  return (
    <div className={styles.about}>
      <JsonLd
        id="about-jsonld"
        data={[
          webpageJsonLd({
            title: "About Us",
            path: "/about-us",
            type: "AboutPage",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about-us" },
          ]),
          ...peopleJsonLd(
            MEMBERS.map((m) => ({
              name: m.name,
              jobTitle: m.role,
              imagePath: m.photo,
            }))
          ),
          ...testimonialReviews,
          ...leadershipPeople,
        ]}
      />

      <LandingSection
        heading="About Us"
        body="Trusted technology partners for building AI-native products that scale."
        // ctaText="Book a meeting"
        // ctaRoute="/contact"
        bg={{
          type: "img",
          text: "/images/about-us-bg.jpg",
        }}
      />
      <AboutOverview />
      <FoundingTeam
        description="At Shuru, leadership is not claimed, it’s proven. We stand behind high-performance, founder-led tech teams that turn ideas into products, products into platforms, and platforms into growth engines"
        cardDataList={MEMBERS}
        title="Meet The Leadership That Inspires"
        subtitle="The Shuru Team"
        eyebrow="Our Leadership Team"
      />
      <OurVows />
      <ContentDivider
        mainText="Struggling to find the right tech talent you can depend on?<br />Let's talk"
        cta={{
          action: "email",
          actionValue: "hello@shurutech.com",
          name: "hello@shurutech.com",
        }}
      />
      <WhyUs />
      <OurTeam />
      <ImgShowcase
        images={[
          "/images/hero-main.jpeg",
          "/images/team-1.jpeg",
          "/images/team-2.jpg",
          "/images/team-3.jpg",
          "/images/team-4.webp",
          "/images/team-5.webp",
          "/images/team-6.webp",
          "/images/team-7.webp",
          "/images/team-8.webp",
          "/images/team-9.webp",
          "/images/team-10.webp",
          "/images/team-11.jpeg",
          "/images/team-12.jpeg",
          "/images/team-13.jpeg",
          "/images/team-14.jpeg",
          "/images/team-15.jpeg",
          "/images/team-16.jpeg",
          "/images/team-17.jpeg",
          "/images/team-18.jpeg",
          "/images/team-19.jpeg",
          "/images/team-20.jpeg",
          "/images/team-21.jpeg",
          "/images/team-22.jpeg",
          "/images/team-23.jpeg",
          "/images/team-24.jpeg",
          "/images/team-25.jpeg",
          "/images/team-26.jpeg",
          "/images/team-27.jpeg",
          "/images/team-28.jpeg",
        ]}
      />
      <div className={styles.testimonials}>
        <h1 className={styles.testimonialHeader}>
          What our employees have to say
        </h1>
        <div className={styles.testimonialCards}>
          {TESTIMONIALS.map((testimonial, index) => (
            <Card
              key={index}
              title=""
              subtitle=""
              variant="testimonial"
              authorRole={testimonial.authorRole}
              quote={testimonial.quote}
              rating={testimonial.rating}
            />
          ))}
        </div>
      </div>
      <ContentDivider
        mainText="Is your current IT setup holding back your business growth?<br />Let's Talk"
        cta={{
          action: "email",
          actionValue: "hello@shurutech.com",
          name: "hello@shurutech.com",
        }}
      />
      <BlogSection />
      <Footer />
    </div>
  );
}
