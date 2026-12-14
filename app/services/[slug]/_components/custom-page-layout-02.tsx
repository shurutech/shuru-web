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
import DynamicSwiper from "@/components/dynamic-swiper";
import WhyUs from "@/components/about-us/why-us/WhyUs";
import BlogSection from "@/components/Blogs";
import { CLIENT_TESTIMONIALS } from "@/utils/constant";
import Testimonials from "@/components/testimonial";

type Props = {
  slug: string;
  data: Service;
};

export default function HireSeniorEngineersPage({ slug, data }: Props) {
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

      {data.industries && (
        <section className={styles.useCasesSection}>
          <h2 className={styles.blockTitle}>{data.industries.title}</h2>
          {data.industries.subtitle ? (
            <p className={styles.blockSubtitle}>{data.industries.subtitle}</p>
          ) : null}
          <DynamicSwiper items={data.industries.items} interval={4500} />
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

      {data.portfolio && (
        <section className={styles.agile}>
          <h2>{data.portfolio.title}</h2>
          <p>{data.portfolio.subtitle}</p>
          <CustomSwiper
            hoverDisabled={false}
            cardRounded
            cardImageCss={styles.howItWorksImage}
            imageContainerCss={styles.howItWorksImageContainer}
            cards={data.portfolio.cards.map((c, idx) => ({
              id: (c as any).id ?? `tech-${idx}`,
              title: (c as any).label ?? (c as any).title ?? "",
              subtext: (c as any).description ?? (c as any).subtext ?? "",
              image: (c as any).image ?? "",
              ...((c as any).icon ? { icon: (c as any).icon } : {}),
            }))}
            cardBgColor="#FFF"
            gridBgColor="#FFF"
          />
        </section>
      )}

      <WhyUs
        heading={data?.whyUs?.heading}
        subtitle={data?.whyUs?.subtitle}
        items={data?.whyUs?.items}
      />

      {data.cta && (
        <section>
          <ContentDivider
            mainText={data.cta.title}
            cta={{
              action: data.cta.cta.action,
              actionValue: data.cta.cta.text,
              name: data.cta.cta.text,
            }}
          />
        </section>
      )}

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
        <Testimonials
          data={CLIENT_TESTIMONIALS}
          bgColor={data.fixed_grid ? "#f4f6fb" : "#ffffff"}
        />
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
