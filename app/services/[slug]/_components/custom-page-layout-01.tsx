/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from "../page.module.css";
import { Service } from "@/utils/types";
import LandingSection from "@/components/landing";
import Footer from "@/components/footer";
import JsonLd from "@/components/JsonLd";
import {
  webpageJsonLd,
  breadcrumbJsonLd,
  serviceJsonLd,
} from "@/lib/schema/jsonld";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import Showcase from "@/components/showcase";
import ContentDivider from "@/components/content-divider";
import CustomSwiper from "@/components/card-swiper";
import Image from "next/image";
import SecurityCompliance from "@/components/security-compliance";
import DynamicSwiper from "@/components/dynamic-swiper";
import WhyUs from "@/components/about-us/why-us/WhyUs";
import BlogSection from "@/components/Blogs";
import { CLIENT_TESTIMONIALS } from "@/utils/constant";
import Testimonials from "@/components/testimonial";
import PortfolioSection from "@/components/portfolio-section";
import CardGrid from "@/components/card-grid";

type Props = {
  slug: string;
  data: Service;
};

export default function StaffAugmentationPage({ slug, data }: Props) {
  const pagePath = `/services/${slug}`;

  const jsonLd = [
    webpageJsonLd({
      title: data.metadata.title || data.landing.title,
      path: pagePath,
      type: "WebPage",
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/#services" },
      { name: data.landing.title, path: pagePath },
    ]),
    serviceJsonLd({
      name: data.service_section.title,
      description: data?.service_description?.body,
      path: pagePath,
    }),
  ];

  const wayOfEngagement = data?.ways_of_engagement?.cards.map((card) => {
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
      <JsonLd id={`service-page-jsonld-${slug}`} data={jsonLd} />

      <section>
        <LandingSection
          heading={data.landing.title}
          body={data.landing.subtitle}
          bg={{ text: data.landing.bg.text, type: data.landing.bg.type }}
        />
      </section>

      {data.data_points && (
        <section>
          <Showcase
            bgColor="#FFF"
            title={data.data_points.title}
            subtitle={data.data_points.subtitle}
            body={data.data_points.desc}
            img={data.data_points.img || "/images/service-showcase.jpg"}
            barValues={[
              {
                text: data.data_points.bars[0].text,
                width: data.data_points.bars[0].fill_value,
              },
              {
                text: data.data_points.bars[1].text,
                width: data.data_points.bars[1].fill_value,
              },
              {
                text: data.data_points.bars[2].text,
                width: data.data_points.bars[2].fill_value,
              },
            ]}
          />
        </section>
      )}

      <section>
        <WhyChooseUs
          title={data.service_section.title}
          subtitle={data.service_section.description}
          services={data.service_section.data}
        />
      </section>

      {data.our_portfolio && (
        <section className={styles.portfolio}>
          <PortfolioSection
            title={data.our_portfolio.title}
            subtitle={data.our_portfolio.subtitle}
            bgColor="#FFF"
            viewAll="/work"
          />
        </section>
      )}

      {data.industry && (
        <section className={styles.industrySection}>
          <ContentDivider mainText={data.industry.title} />
          <div className={styles.industry}>
            <CustomSwiper
              cards={data.industry.cards}
              cardBgColor="#291f3b"
              gridBgColor="#291f3b"
              headingColor="#ffffff"
              subtextColor="#eeeeee"
              cardRounded={true}
            />
          </div>
        </section>
      )}

      {data?.solutions && (
        <section
          className={styles.cardsBlock}
          style={{ backgroundColor: !data?.industry ? "#FFF" : undefined }}
        >
          <div className={styles.solutionsWrap}>
            <div className={styles.solutionsLeftCard}>
              <h2 className={styles.solutionsLeftTitle}>
                {data.solutions.title}
              </h2>
              <p className={styles.solutionsLeftSubtitle}>
                {data.solutions.subtitle}
              </p>
              {/* CTA button if present in data - keep existing pattern */}
              <div style={{ marginTop: 24 }}>
                <a className={styles.requestBtn} href="/contact-us">
                  Request a Quote
                </a>
              </div>
            </div>

            <div className={styles.solutionsRightList}>
              <div className={styles.solutionsListInner}>
                {data.solutions.cards.map((c, idx) => (
                  <article key={idx} className={styles.solutionsListItem}>
                    {c.iconSvg ? (
                      <Image
                        src={c.iconSvg}
                        alt={c.label ?? `ai-icon-${idx}`}
                        className={styles.solutionsItemIcon}
                        width={48}
                        height={48}
                        sizes="48px"
                        unoptimized={isSvgSrc(c.iconSvg)}
                      />
                    ) : null}
                    <div>
                      <h3 className={styles.solutionsItemTitle}>{c.label}</h3>
                      <p className={styles.solutionsItemDesc}>
                        {c.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section>
        <ContentDivider
          mainText={data.join_us.title}
          cta={{
            action: data.join_us.cta.action,
            actionValue: data.join_us.cta.text,
            name: data.join_us.cta.text,
          }}
        />
      </section>
      {data?.portfolio && (
        <section className={styles.agile}>
          <h2>{data.portfolio.title}</h2>
          <p>{data.portfolio.subtitle}</p>
          <CustomSwiper
            hoverDisabled={false}
            cardRounded
            cardImageCss={styles.image}
            imageContainerCss={styles.imageContainer}
            cards={data.portfolio.cards.map((c, idx) => ({
              // ensure required SwiperCardData fields exist
              id: (c as any).id ?? `tech-${idx}`,
              title: (c as any).label ?? (c as any).title ?? "",
              subtext: (c as any).description ?? (c as any).subtext ?? "",
              image: (c as any).image ?? "",
              // preserve other optional props like icon if present
              ...((c as any).icon ? { icon: (c as any).icon } : {}),
            }))}
            cardBgColor="#FFF"
            gridBgColor="#FFF"
          />
        </section>
      )}

      {data.business_benefits && (
        <section className={styles.businessBenefits}>
          <h2 className={styles.blockTitle}>{data.business_benefits.title}</h2>
          {data.business_benefits.subtitle ? (
            <p className={styles.blockSubtitle}>
              {data.business_benefits.subtitle}
            </p>
          ) : null}

          <div className={styles.cardsGrid}>
            {data.business_benefits.cards.map((item, idx) => (
              <article key={idx} className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  {(item as any).image ? (
                    <Image
                      src={(item as any).image}
                      alt={item.label ?? `icon-${idx}`}
                      className={styles.infoCardIcon}
                      width={50}
                      height={50}
                      sizes="50px"
                      unoptimized={isSvgSrc((item as any).image)}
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
      <section className={styles.useCasesSection}>
        <h2 className={styles.blockTitle}>{data?.industries?.title}</h2>
        {data?.industries?.subtitle ? (
          <p className={styles.blockSubtitle}>{data?.industries?.subtitle}</p>
        ) : null}
        <DynamicSwiper items={data?.industries?.items} interval={4500} />
      </section>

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

      {data?.ways_of_engagement && (
        <div className={styles.wayOfEngagement}>
          <CardGrid
            cardHeaderTextColor="#154580"
            bgColor="#ffffff"
            gridTitle={data?.ways_of_engagement?.title || ""}
            data={wayOfEngagement || []}
            textCentered={true}
          />
        </div>
      )}

      {data?.ways_of_engagement && data.target_audience && (
        <section
          className={styles.businessBenefits}
          style={{ backgroundColor: "#f1f1f1" }}
        >
          <h2 className={styles.blockTitle}>{data.target_audience.title}</h2>
          {data.target_audience.subtitle ? (
            <p className={styles.blockSubtitle}>
              {data.target_audience.subtitle}
            </p>
          ) : null}

          <div className={styles.cardsGrid}>
            {data.target_audience.cards.map((item, idx) => (
              <article key={idx} className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  {(item as any).image ? (
                    <Image
                      src={(item as any).image}
                      alt={item.label ?? `icon-${idx}`}
                      className={styles.infoCardIcon}
                      width={50}
                      height={50}
                      sizes="50px"
                      unoptimized={isSvgSrc((item as any).image)}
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

      {data?.ways_of_engagement && (
        <WhyUs
          heading={data?.whyUs?.heading}
          subtitle={data?.whyUs?.subtitle}
          items={data?.whyUs?.items}
        />
      )}

      <section>
        <ContentDivider
          mainText={data?.cta?.title || ""}
          cta={{
            action: data?.cta?.cta?.action || "",
            actionValue: data?.cta?.cta?.text || "",
            name: data?.cta?.cta?.text || "",
          }}
        />
      </section>

      {data.security_compliance && (
        <SecurityCompliance
          title={data.security_compliance.title}
          subtitle={data.security_compliance.subtitle}
          categories={data.security_compliance.categories}
          bgColor="#ebebeb"
          textColor="#767676"
          headingColor="#291f3b"
          accentColor="#154580"
        />
      )}

      {!data?.ways_of_engagement && data.target_audience && (
        <section
          className={styles.businessBenefits}
          style={{ backgroundColor: "white" }}
        >
          <h2 className={styles.blockTitle}>{data.target_audience.title}</h2>
          {data.target_audience.subtitle ? (
            <p className={styles.blockSubtitle}>
              {data.target_audience.subtitle}
            </p>
          ) : null}

          <div className={styles.cardsGrid}>
            {data.target_audience.cards.map((item, idx) => (
              <article key={idx} className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  {(item as any).image ? (
                    <Image
                      src={(item as any).image}
                      alt={item.label ?? `icon-${idx}`}
                      className={styles.infoCardIcon}
                      width={50}
                      height={50}
                      sizes="50px"
                      unoptimized={isSvgSrc((item as any).image)}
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

      {!data?.ways_of_engagement && (
        <WhyUs
          heading={data?.whyUs?.heading}
          subtitle={data?.whyUs?.subtitle}
          items={data?.whyUs?.items}
        />
      )}

      <section>
        <Testimonials
          data={CLIENT_TESTIMONIALS}
          bgColor={data.fixed_grid ? "#f4f6fb" : "#ffffff"}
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
        <BlogSection />
      </section>

      <footer>
        <Footer />
      </footer>
    </main>
  );
}

function isSvgSrc(src?: string) {
  return !!src && src.toLowerCase().endsWith(".svg");
}
