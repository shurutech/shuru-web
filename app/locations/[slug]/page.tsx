/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import styles from "./page.module.css";
import LandingSection from "@/components/landing";
import ContentDivider from "@/components/content-divider";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import Showcase from "@/components/showcase";
import Testimonials from "@/components/testimonial";
import BlogSection from "@/components/Blogs";
import Footer from "@/components/footer";
import JsonLd from "@/components/JsonLd";

import { CLIENT_TESTIMONIALS } from "@/utils/constant";
import type { LocationLandingData } from "@/utils/location-landing-page-data/types";

import { uae } from "@/utils/location-landing-page-data/uae";
import { customDevUAE } from "@/utils/location-landing-page-data/custom-development-in-uae";
import { appDevUAE } from "@/utils/location-landing-page-data/app-development-company-in-uae";
import { staffAugmentationUAE } from "@/utils/location-landing-page-data/staff-augmentation-company-in-uae";
import { ksa } from "@/utils/location-landing-page-data/ksa";

import { webpageJsonLd, breadcrumbJsonLd } from "@/lib/schema/jsonld";
import CustomSwiper from "@/components/card-swiper";
import CardGrid from "@/components/card-grid";
import WhyUs from "@/components/about-us/why-us/WhyUs";
import DynamicSwiper from "@/components/dynamic-swiper";

async function getLocationData(
  slug: string
): Promise<LocationLandingData | null> {
  const data: Record<string, LocationLandingData | undefined> = {
    uae: uae,
    ksa: ksa,
    "custom-software-development-company-uae": customDevUAE,
    "app-development-company-uae": appDevUAE,
    "it-staff-augmentation-company-uae": staffAugmentationUAE,
  };
  return data[slug] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getLocationData(slug);

  if (!data) {
    return {
      title: "Industry Not Found - Shurutech",
      description: "The requested industry page could not be found.",
    };
  }

  return {
    title: data.metadata.title,
    description: data.metadata.description,
    keywords: [
      data.metadata.title,
      "Shurutech industries",
      "Shurutech locations",
      "software development",
      "AI solutions",
      "digital transformation",
    ],
    openGraph: {
      title: data.metadata.title,
      description: data.metadata.description,
      url: `https://shurutech.com/locations/${slug}`,
      siteName: "Shurutech",
      images: [
        {
          url: `https://shurutech.com${data.landing.bg.text}`,
          width: 1200,
          height: 630,
          alt: data.metadata.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.metadata.title,
      description: data.metadata.description,
      images: [`https://shurutech.com${data.landing.bg.text}`],
    },
    alternates: {
      canonical: `https://shurutech.com/locations/${slug}`,
    },
  };
}

export default async function LocationLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getLocationData(slug);

  if (!data) redirect("/");

  const pagePath = `/locations/${slug}`;

  const jsonLd = [
    webpageJsonLd({
      title: data.metadata.title || data.landing.title,
      path: pagePath,
      type: "WebPage",
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/#locations" },
      { name: stripTags(data.metadata.title), path: pagePath },
    ]),
  ];

  const wayOfEngagement = data.ways_of_engagement.cards.map((card) => {
    const Icon = card.icon;
    return {
      header: card.header,
      body: card.body,
      btnRoute: card.btnRoute,
      iconSvg: card.iconSvg,
      iconComponent: Icon
        ? () => <Icon size={72} className={styles.engagementIcon} />
        : undefined,
    };
  });

  return (
    <main className={styles.main}>
      <JsonLd id={`industry-page-jsonld-${slug}`} data={jsonLd} />

      <section>
        <LandingSection
          heading={data.landing.title}
          body={data.landing.subtitle}
          bg={{
            text: data.landing.bg.text,
            type: (data.landing.bg.type === "video"
              ? "img"
              : data.landing.bg.type) as "img" | "color",
          }}
        />
      </section>

      {data.data_points && (
        <section>
          <Showcase
            bgColor="#FFF"
            title={data.data_points?.title || ""}
            subtitle={data.data_points?.subtitle || ""}
            body={data.data_points?.desc || ""}
            img={data.data_points?.img || "/images/service-showcase.jpg"}
            barValues={[
              {
                text: data.data_points?.bars[0]?.text ?? "",
                width: data.data_points?.bars[0]?.fill_value ?? "0%",
              },
              {
                text: data.data_points?.bars[1]?.text ?? "",
                width: data.data_points?.bars[1]?.fill_value ?? "0%",
              },
              {
                text: data.data_points?.bars[2]?.text ?? "",
                width: data.data_points?.bars[2]?.fill_value ?? "0%",
              },
            ]}
          />
        </section>
      )}

      <section>
        <WhyChooseUs
          title={data.service_section.title}
          services={data.service_section.data}
        />
      </section>

      <section style={{ padding: "10px 50px" }}>
        <h2 className={styles.blockTitle}>{data?.our_process.title}</h2>
        {data?.our_process?.subtitle ? (
          <p className={styles.blockSubtitle}>{data?.our_process?.subtitle}</p>
        ) : null}
        <DynamicSwiper items={data?.our_process.items} interval={4500} />
      </section>

      <section>
        <ContentDivider
          mainText={data.cta_block_1.title}
          cta={{
            action: "email",
            actionValue: "hello@shurutech.com",
            name: "hello@shurutech.com",
          }}
        />
      </section>

      {data.our_benefits && (
        <section className={styles.whoServe}>
          <h2 className={styles.blockTitle}>{data.our_benefits.title}</h2>
          <div className={styles.cardsGrid}>
            {data.our_benefits.cards.map((item, idx) => (
              <article key={idx} className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  {(item as any).image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={(item as any).image}
                      alt={item.label ?? `icon-${idx}`}
                      className={styles.infoCardIcon}
                    />
                  ) : null}
                  <h3>{item.label}</h3>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {data.tech_deployed && (
        <section className={styles.agile}>
          <h2>{data.tech_deployed.title}</h2>
          <CustomSwiper
            hoverDisabled={true}
            cardRounded
            cards={data.tech_deployed.cards}
            cardBgColor="#FFF"
            gridBgColor="#FFF"
          />
        </section>
      )}

      <section className={styles.engagement}>
        <ContentDivider mainText={data.engagement_models.title} />
        <div className={styles.engagement_models}>
          <CustomSwiper
            cards={data.engagement_models.cards.map((c, idx) => ({
              // ensure required SwiperCardData fields exist
              id: (c as any).id ?? `engagement-${idx}`,
              title: (c as any).label ?? (c as any).title ?? "",
              subtext: (c as any).description ?? (c as any).subtext ?? "",
              image: (c as any).iconSvg ?? "",
              // preserve other optional props like icon if present
              ...((c as any).icon ? { icon: (c as any).icon } : {}),
            }))}
            cardBgColor="#291f3b"
            gridBgColor="#291f3b"
            headingColor="#ffffff"
            subtextColor="#eeeeee"
            cardRounded={true}
          />
        </div>
      </section>

      <div className={styles.wayOfEngagement}>
        <CardGrid
          cardHeaderTextColor="#154580"
          bgColor="#ffffff"
          gridTitle={data.ways_of_engagement.title}
          data={wayOfEngagement}
          textCentered={true}
        />
      </div>

      <WhyUs heading={data.whyUs.heading} items={data.whyUs.items} />

      <section>
        <ContentDivider
          mainText={data.cta_block_2.title}
          cta={{
            action: "email",
            actionValue: "hello@shurutech.com",
            name: "hello@shurutech.com",
          }}
        />
      </section>

      <section className={styles.faqWrap}>
        <div className={styles.faqLeft}>
          <h2 className={styles.faqTitle}>{data.faqs.title}</h2>
          {data.faqs.subtitle ? (
            <a className={styles.faqCta} href="/contact-us">
              {data.faqs.subtitle}
            </a>
          ) : null}
        </div>

        <div className={styles.faqRight}>
          {data.faqs.items.map((it, idx) => (
            <details key={idx} className={styles.faqItem}>
              <summary className={styles.faqSummary}>
                <span>{it.q}</span>
                <span className={styles.faqChevron} aria-hidden="true" />
              </summary>
              <div className={styles.faqAnswer}>{it.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section>
        <Testimonials data={CLIENT_TESTIMONIALS} bgColor="#f4f6fb" />
      </section>

      <section className={styles.insights}>
        <BlogSection />
      </section>

      <footer>
        <Footer />
      </footer>
    </main>
  );
}

function stripTags(s: string) {
  return s.replace(/<[^>]*>/g, "");
}
