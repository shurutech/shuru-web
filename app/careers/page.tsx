import Footer from "@/components/footer";
import styles from "./page.module.css";
import BlogSection from "@/components/Blogs";
import OurTeam from "@/components/about-us/our-team/OurTeam";
import LandingSection from "@/components/landing";
import Showcase from "@/components/showcase";
import ContentDivider from "@/components/content-divider";
import Card from "@/components/cards";
import { TESTIMONIALS } from "@/utils/constant";
import JobListings from "@/components/job-listing";
import type { Metadata } from "next";
import ImgShowcase from "@/components/img-showcase";
import JsonLd from "@/components/JsonLd";
import { webpageJsonLd } from "@/lib/schema/jsonld";

export const metadata: Metadata = {
  title: "Career at Shuru",
  description:
    "Join the Shuru tribe and grow with a team that believes in a culture of collaboration and growth.",
  keywords: [
    "careers at Shurutech",
    "remote engineering jobs",
    "AI engineer jobs",
    "software developer careers",
    "tech jobs",
    "remote work",
    "engineering opportunities",
    "join Shurutech",
  ],
  openGraph: {
    title: "Career at Shuru",
    description:
      "Join the Shuru tribe and grow with a team that believes in a culture of collaboration and growth.",
    url: "https://shurutech.com/careers",
    siteName: "Shurutech",
    images: [
      {
        url: "https://shurutech.com/images/team-1.jpeg",
        width: 1200,
        height: 630,
        alt: "Careers at Shurutech",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Career at Shuru",
    description:
      "Join the Shuru tribe and grow with a team that believes in a culture of collaboration and growth.",
    images: ["https://shurutech.com/images/team-1.jpeg"],
  },
  alternates: {
    canonical: "https://shurutech.com/careers",
  },
};

type Item = {
  imgUrl?: string;
  subtitle: string;
  title: string;
  iconComponent?: React.ElementType;
};

export default function Career() {
  const BENEFITS = [
    {
      subtitle: "We have fully remote set up with 5 days working.",
      title: "Fully Remote",
      imgUrl: "/images/benefit-4.jpg",
    },
    {
      subtitle: "Enjoy peace of mind with insurance policy.",
      title: "Insurance",
      imgUrl: "/images/benefit-3.jpg",
    },
    {
      subtitle: "Get advantage of learning latest technologies",
      title: "Learn and Grow",
      imgUrl: "/images/benefit-2.jpg",
    },
    {
      subtitle: "Team gatherings at Shuru are a quarterly ritual",
      title: "Team outings",
      imgUrl: "/images/benefit-1.jpg",
    },
  ];

  return (
    <div className={styles.career}>
      <JsonLd
        id="careers-webpage-jsonld"
        data={webpageJsonLd({ title: "Careers", path: "/careers" })}
      />
      <LandingSection
        heading="Career at Shuru"
        body="Join Shuru to be a part of crafting the next-gen technology solutions and grow your potential."
        bg={{
          type: "img",
          text: "/images/about-us-bg.jpg",
        }}
      />
      <Showcase
        bgColor="#f4f6fb"
        title="Why Our Tribe Loves Being Here?"
        subtitle="Because careers here go beyond jobs. They grow into journeys."
        body="At Shuru, we believe in building more than technology, we build people. Our culture, benefits, and opportunities are designed to help every tribe member thrive, achieve balance, and grow to their fullest potential."
        img="/images/team-1.jpeg"
        barValues={[
          { text: "Work-Life Balance", width: "90%" },
          { text: "Continuous Learning", width: "95%" },
          { text: "Inclusive Culture", width: "99%" },
        ]}
      />
      <div className={styles.benefits}>
        <ContentDivider
          mainText="We Offer Numerous Benefits to Shuru Tribe"
          body="At Shuru, we go beyond salaries, offering wellness, learning, and growth benefits that keep our tribe happy, healthy, and inspired."
        />
        <div className={styles.benefitCards}>
          {BENEFITS.map((item: Item, index: number) => (
            <Card
              key={index}
              subtitle={item.subtitle}
              title={item.title}
              variant="dark"
              imgUrl={item.imgUrl}
              align="center"
            />
          ))}
        </div>
      </div>
      <div className={styles.testimonials}>
        <h1 className={styles.testimonialHeader}>
          Life at Shuru, From the Inside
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
      <OurTeam />
      <ImgShowcase
        images={[
          "/images/hero-main.jpeg",
          "/images/team-1.jpeg",
          "/images/team-2.jpg",
          "/images/team-3.jpg",
          "/images/team-5.webp",
          "/images/team-6.webp",
          "/images/team-7.webp",
          "/images/team-8.webp",
          "/images/team-9.webp",
          "/images/team-10.webp",
          "/images/team-11.jpeg",
        ]}
      />
      <JobListings />
      <BlogSection />
      <Footer />
    </div>
  );
}
