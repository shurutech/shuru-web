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
import type { Industry } from "@/utils/industry-page-data/types";

import { RETAIL_ECOMMERCE_INDUSTRY } from "@/utils/industry-page-data/retail-ecommerce";
import { FINTECH_BFSI_INDUSTRY } from "@/utils/industry-page-data/fintech-bfsi";

import { webpageJsonLd, breadcrumbJsonLd } from "@/lib/schema/jsonld";
import { LOGISTICS_SUPPLY_CHAIN_INDUSTRY } from "@/utils/industry-page-data/logistics-supply-chain";
import { AGRITECH_INDUSTRY } from "@/utils/industry-page-data/agritech";
import { HEALTHCARE_INDUSTRY } from "@/utils/industry-page-data/healthcare";
import { ON_DEMAND_INDUSTRY } from "@/utils/industry-page-data/on-demand";
import { REAL_ESTATE_INDUSTRY } from "@/utils/industry-page-data/real-estate";
import { CheckCircle } from "lucide-react";
import CustomSwiper from "@/components/card-swiper";

async function getIndustryData(slug: string): Promise<Industry | null> {
  const data: Record<string, Industry | undefined> = {
    "retail-ecommerce": RETAIL_ECOMMERCE_INDUSTRY,
    "fintech-bfsi": FINTECH_BFSI_INDUSTRY,
    "logistics-supply-chain": LOGISTICS_SUPPLY_CHAIN_INDUSTRY,
    "real-estate": REAL_ESTATE_INDUSTRY,
    healthcare: HEALTHCARE_INDUSTRY,
    agritech: AGRITECH_INDUSTRY,
    "on-demand-apps": ON_DEMAND_INDUSTRY,
  };
  return data[slug] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getIndustryData(slug);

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
      "software development",
      "AI solutions",
      "digital transformation",
    ],
    openGraph: {
      title: data.metadata.title,
      description: data.metadata.description,
      url: `https://shurutech.com/industries/${slug}`,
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
      canonical: `https://shurutech.com/industries/${slug}`,
    },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getIndustryData(slug);

  if (!data) redirect("/");

  const pagePath = `/industries/${slug}`;

  const jsonLd = [
    webpageJsonLd({
      title: data.metadata.title || data.landing.title,
      path: pagePath,
      type: "WebPage",
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/#industries" },
      { name: stripTags(data.metadata.title), path: pagePath },
    ]),
  ];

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

      <section>
        <ContentDivider mainText={data.intro.title} body={data.intro.body} />
      </section>

      <section className={styles.offeringsSection}>
        <WhyChooseUs
          title={data.offerings.title}
          services={data.offerings.data}
          subtitle={data.offerings?.description || ""}
        />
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

      {data.who_we_work_with && (
        <section className={styles.workWith}>
          <h2 className={styles.workWithTitle}>
            {data.who_we_work_with.title}
          </h2>
          {data.who_we_work_with.subtitle ? (
            <p className={styles.workWithSubtitle}>
              {data.who_we_work_with.subtitle}
            </p>
          ) : null}

          <div className={styles.workWithGrid}>
            {data.who_we_work_with.cards.map((c, i) => (
              <div key={i} className={styles.workWithCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.label}
                  className={styles.workWithIcon}
                />
                <div className={styles.workWithLabel}>{c.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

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

      {/* {data.metrics?.length ? (
        <section className={styles.metric}>
          <div>
            {data.metrics.map((item, index) => (
              <AnimatedCounter
                dark={true}
                key={index}
                initial={0}
                final={item.number}
                title={item.title}
                suffix={item.postfix}
              />
            ))}
          </div>
        </section>
      ) : null} */}

      <section className={styles.cardsBlock}>
        <div className={styles.aiSolutionsWrap}>
          <div className={styles.aiLeftCard}>
            <h2 className={styles.aiLeftTitle}>{data.ai_solutions.title}</h2>
            <p className={styles.aiLeftSubtitle}>
              {data.ai_solutions.subtitle}
            </p>
            {/* CTA button if present in data - keep existing pattern */}
            <div style={{ marginTop: 24 }}>
              <a className={styles.requestBtn} href="/contact-us">
                Request a Quote
              </a>
            </div>
          </div>

          <div className={styles.aiRightList}>
            <div className={styles.aiListInner}>
              {data.ai_solutions.cards.map((c, idx) => (
                <article key={idx} className={styles.aiListItem}>
                  {c.iconSvg ? (
                    // svg is a filepath - render as an <img>
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.iconSvg}
                      alt={c.label ?? `ai-icon-${idx}`}
                      className={styles.aiItemIcon}
                    />
                  ) : null}
                  <div>
                    <h3 className={styles.aiItemTitle}>{c.label}</h3>
                    <p className={styles.aiItemDesc}>{c.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      {data?.tech_used && (
        <section className={styles.agile}>
          <h2>{data.tech_used.title}</h2>
          <CustomSwiper
            hoverDisabled={true}
            cardRounded
            cards={data.tech_used.cards.map((c, idx) => ({
              // ensure required SwiperCardData fields exist
              id: (c as any).id ?? `tech-${idx}`,
              title: (c as any).label ?? (c as any).title ?? "",
              subtext: (c as any).description ?? (c as any).subtext ?? "",
              iconSvg: (c as any).iconSvg ?? "",
              // preserve other optional props like icon if present
              ...((c as any).icon ? { icon: (c as any).icon } : {}),
            }))}
            cardBgColor="#FFF"
            gridBgColor="#FFF"
          />
        </section>
      )}
      {/* <section className={styles.cardsBlockAlt}>
        <h2 className={styles.blockTitle}>{data.tech_used.title}</h2>
        <div className={styles.cardsGridSmall}>
          {data.tech_used.cards.map((c, idx) => (
            <div key={idx} className={styles.infoCardSmall}>
              <h3>{c.label}</h3>
              <p>{c.description}</p>
            </div>
          ))}
        </div>
      </section> */}

      <section className={styles.engagement}>
        <ContentDivider
          mainText={data.engagement_models.title}
          body={data.engagement_models.subtitle || ""}
        />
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

      {data.who_we_serve && (
        <section className={styles.whoServe}>
          <h2 className={styles.blockTitle}>{data.who_we_serve.title}</h2>
          {data.who_we_serve.subtitle ? (
            <p className={styles.blockSubtitle}>{data.who_we_serve.subtitle}</p>
          ) : null}

          <div className={styles.cardsGrid}>
            {data.who_we_serve.cards.map((item, idx) => (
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

      {data.tech_stack && (
        <section className={styles.techStack}>
          <h2>{data.tech_stack.grid_title}</h2>
          <div className={styles.techStackWrapper}>
            {data.tech_stack.stack_data.map((row, rowIndex) => (
              <div key={rowIndex} className={styles.techStackRow}>
                <h3>{row.name}</h3>
                {row.data.map((stackInfo, stackInfoIndex) => (
                  <div key={stackInfoIndex}>
                    <span
                      className={styles.stackIcon}
                      dangerouslySetInnerHTML={{ __html: stackInfo.iconSvg }}
                    />
                    <div>{stackInfo.title}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className={styles.whyChooseShuru}>
        <div className={styles.whyChooseShuruWrapper}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.why_choose_us.img}
            alt="industry why choose us"
            className={styles.whyChooseShuruImg}
          />
          <div className={styles.whyChooseShuruContent}>
            <h2>{data.why_choose_us.title}</h2>
            <p>{data.why_choose_us.desc}</p>
            {data.why_choose_us.list.map((t, i) => (
              <div key={i} className={styles.whyChooseShuruItem}>
                <CheckCircle color="#154580" size={28} />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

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
