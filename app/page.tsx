import WhyChooseUs from "@/components/services/WhyChooseUs";
import Hero from "@/components/hero";
import SectionClients from "@/components/Clients";
import Testimonials from "@/components/testimonial";
import ContentDivider from "@/components/content-divider";
import AnimatedCounter from "@/components/counter";
import CardGrid from "@/components/card-grid";
import { Layers, LightbulbIcon, Users } from "lucide-react";
import BlogSection from "@/components/Blogs";
import ContactCtaSection from "@/views/ui/home/ContactCtaSection";
import "./page.css";
import CustomSwiper from "@/components/card-swiper";
import PortfolioSection from "@/components/portfolio-section";
import type { Metadata } from "next";
import { CLIENT_TESTIMONIALS } from "@/utils/constant";
import JsonLd from "@/components/JsonLd";
import { webpageJsonLd } from "@/lib/schema/jsonld";
import InsightsSection  from "@/views/ui/home/InsightsSection";
import InsideShuruSection from "@/views/ui/home/InsideShuruSection";

export const metadata: Metadata = {
  title: "AI-Native Engineering Company | Shuru",
  description:
    "Shuru is an AI-native engineering company transforming how businesses build and scale with product development, tech consulting, and staff augmentation.",
  keywords: [
    "AI consulting",
    "product development",
    "technology consulting",
    "staff augmentation",
    "hire developers",
    "AI engineers",
    "software development",
    "CTO consulting",
    "CPO consulting",
  ],
  authors: [{ name: "Shurutech" }],
  openGraph: {
    title: "AI-Native Engineering Company | Shuru",
    description:
      "Shuru is an AI-native engineering company transforming how businesses build and scale with product development, tech consulting, and staff augmentation.",
    url: "https://shurutech.com",
    siteName: "Shurutech",
    images: [
      {
        url: "https://shurutech.com/images/hero-main.jpeg",
        width: 1200,
        height: 630,
        alt: "Shurutech - AI-Native Engineers",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Native Engineering Company | Shuru",
    description:
      "Shuru is an AI-native engineering company transforming how businesses build and scale with product development, tech consulting, and staff augmentation.",
    images: ["https://shurutech.com/images/hero-main.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://shurutech.com",
  },
};

export default function Home() {
  const homePageSwiperData = [
    {
      subtitle: "Who we are",
      header: "AI-native engineers powering innovation worldwide",
      cta: {
        btnText: "Contact us",
        page: "/contact-us",
      },
      bgImageName: "hero-3.webp",
      shiftBgImgTowards: "left",
    },
    {
      subtitle: "What We Deliver",
      header: "Products trusted by millions, built for scale",
      cta: {
        btnText: "Contact us",
        page: "/contact-us",
      },
      bgImageName: "team-shuru-umrao.webp",
    },
    {
      subtitle: "How we build",
      header: "Self-managed teams that own outcomes, not just tasks",
      cta: {
        btnText: "Contact us",
        page: "/contact-us",
      },
      bgImageName: "hero-main.jpeg",
    },
    {
      subtitle: "Gitex 2025",
      header: "Building the future with AI-native teams",
      cta: {
        btnText: "Contact us",
        page: "/contact-us",
      },
      bgImageName: "hero-4.webp",
    },
  ];

  const impactFocus = [
    {
      id: 1,
      image: "/images/impact-1.jpg",
      title: "High Ownership",
      subtext:
        "We take full responsibility for the outcomes we deliver. From ideation to execution, our teams own every detail, proactively solving challenges, and staying accountable.",
    },
    {
      id: 2,
      image: "/images/impact-2.jpg",
      title: "First Principles",
      subtext:
        "We solve problems by breaking them down to their core. We rebuild solutions from the ground up, rooted in logic, clarity, and a deep understanding of fundamentals.",
    },
    {
      id: 3,
      image: "/images/impact-4.jpg",
      title: "Design Thinking",
      subtext:
        "We put people at the heart of every solution. Through empathy-driven exploration and rapid prototyping, we create responsive and user-friendly digital experiences.",
    },
    {
      id: 4,
      image: "/images/impact-3.jpg",
      title: "Experimental Mindset",
      subtext:
        "We believe bold ideas spark breakthrough solutions. That's why we experiment quickly, learn rapidly, and adapt to emerging technologies.",
    },
  ];

  const wayOfEngagement = [
    {
      header: "Hire Developers",
      iconComponent: () => <Users size={72} className="engagement-icon" />,
      body: "Hire elite developers, vetted for skill and business acumen, who accelerate delivery and integrate seamlessly into your team.",
    },
    {
      header: "Dedicated Development Teams",
      iconComponent: () => <Layers size={72} className="engagement-icon" />,
      body: "Get your dedicated development team that acts like your own to build an app, a software platform, or scale your tech product.",
    },
    {
      header: "Consulting CTO & CPO",
      iconComponent: () => (
        <LightbulbIcon size={72} className="engagement-icon" />
      ),
      body: "Turn your ideas into viable and market-fit digital products with expert guidance from our technical specialists, founders, and CTO.",
    },
  ];
  return (
    <div className="home-root">
      <JsonLd
        id="home-webpage-jsonld"
        data={webpageJsonLd({ title: "ShuruTech", path: "/", type: "WebPage" })}
      />
      {/* <Hero data={homePageSwiperData} />
      <ContentDivider
        mainText="Who we are"
        body="Shuru is an AI-native technology company delivering end-to-end product development, AI solutions, and engineering services. Through Forward Deployed Engineers (FDEs) and dedicated technology teams, we help businesses turn ambitious ideas into scalable, real-world solutions."
      />
      <h2 className="metric-heading">
        <span className="text-accent-purple">Architecting </span>
        <span className="text-accent-blue">AI-native Excellence </span>
        <span className="text-accent-purple">for Industry Leaders</span>
      </h2>
      <div className="metric">
        <AnimatedCounter
          initial={0}
          final={200}
          suffix="+"
          title="AI Native Engineers"
          icon="Users"
        />
        <AnimatedCounter
          initial={0}
          final={4}
          title="Global Locations"
          icon="MapPin"
        />
        <AnimatedCounter
          initial={0}
          final={100}
          suffix="+"
          title="Customers"
          icon="Handshake"
        />
        <AnimatedCounter
          initial={0}
          final={30}
          suffix="+"
          title="Tech Stacks"
          icon="Layers"
        />
      </div>
      <WhyChooseUs />
      <ContentDivider
        mainText="Ready to build smarter and scale faster?<br />Let's talk."
        cta={{
          action: "email",
          actionValue: "hello@shurutech.com",
          name: "hello@shurutech.com",
        }}
      />
      <SectionClients />
      <PortfolioSection
        title="Our Portfolio"
        subtitle="Every partnership tells a story of challenges solved, systems reimagined, and growth unlocked. Explore the projects that showcase not just what we do, but how we empower our clients to succeed."
        viewAll="/work"
      />
      <div className="impact-focus">
        <ContentDivider
          mainText="Impact-Focused Ways Of Working"
          body="Impact isn’t a promise at Shuru, it’s built into how we work. We partner deeply, align with your vision, and deliver technology that makes growth inevitable."
        />
        <div className="impact-focus-cards">
          <CustomSwiper
            cards={impactFocus}
            cardBgColor="#291f3b"
            gridBgColor="#291f3b"
            headingColor="#ffffff"
            subtextColor="#b8b0c7ff"
            cardRounded={true}
          />
        </div>
      </div>
      <div className="way-of-engagement">
        <CardGrid
          cardHeaderTextColor="#154580"
          bgColor="#ffffff"
          gridTitle="Ways of Engagement"
          data={wayOfEngagement}
          textCentered={true}
        />
      </div>
      <Testimonials data={CLIENT_TESTIMONIALS} bgColor="#f4f6fb" />
      <BlogSection /> */}
      <InsideShuruSection />
      <InsightsSection />
      <ContactCtaSection />
    </div>
  );
}
