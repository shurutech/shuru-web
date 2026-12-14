import styles from "../page.module.css";
import { Service } from "@/utils/types";
import LandingSection from "@/components/landing";
import ContentDivider from "@/components/content-divider";
import AnimatedCounter from "@/components/counter";
import CustomSwiper from "@/components/card-swiper";
import Footer from "@/components/footer";
import Showcase from "@/components/showcase";
import BlogSection from "@/components/Blogs";
import Testimonials from "@/components/testimonial";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import { CheckCircle } from "lucide-react";
import CardGrid from "@/components/card-grid";
import PortfolioSection from "@/components/portfolio-section";
import JsonLd from "@/components/JsonLd";
import {
  webpageJsonLd,
  breadcrumbJsonLd,
  serviceJsonLd,
} from "@/lib/schema/jsonld";
import { CLIENT_TESTIMONIALS } from "@/utils/constant";
import Image from "next/image";

type Props = {
  slug: string;
  data: Service;
};

export default function DefaultServicePage({ slug, data }: Props) {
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
          bg={{
            text: data.landing.bg.text,
            type: data.landing.bg.type,
          }}
        />
      </section>

      <section>
        <ContentDivider
          mainText={data?.service_description?.title || ""}
          body={data?.service_description?.body}
        />
      </section>

      <section>
        <WhyChooseUs
          title={data?.service_section?.title}
          services={data?.service_section?.data}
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

      <section className={styles.metric}>
        <div>
          {data?.metrics?.map((item, index) => (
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

      <section className={styles.ourBenefits}>
        <h2 className={styles.portfolioTitle}>The Impact</h2>
        <div className={styles.ourBenefitsWrapper}>
          {(() => {
            const arr = data?.benefit_section?.data || [];
            const evenCount =
              arr.length % 2 === 0 ? arr.length : arr.length - 1;
            const half = evenCount / 2;
            const leftArr = arr.slice(0, half);
            const rightArr = arr.slice(half, evenCount);

            return (
              <>
                <div className={styles.ourBenefitsLeft}>
                  {leftArr.map((item, idx) => (
                    <div key={idx} className={styles.ourBenefitItem}>
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                    </div>
                  ))}
                </div>

                <div className={styles.ourBenefitImg}>
                  <Image
                    src={data?.benefit_section?.img || ""}
                    alt="our benefits"
                    className={styles.ourBenefitsImgWrapper}
                    width={380}
                    height={760}
                    sizes="(max-width: 900px) 70vw, 380px"
                  />
                </div>

                <div className={styles.ourBenefitsRight}>
                  {rightArr.map((item, idx) => (
                    <div key={idx} className={styles.ourBenefitItem}>
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {data?.industry && (
        <section className={styles.industrySection}>
          <ContentDivider
            mainText={data.industry.title}
            body={data.industry.body}
          />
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

      {data.our_approach && (
        <section className={styles.agile}>
          <h2>{data.our_approach.title}</h2>
          <CustomSwiper
            hoverDisabled={true}
            cardRounded={true}
            cards={data.our_approach.cards}
            cardBgColor="#FFF"
            gridBgColor="#FFF"
          />
        </section>
      )}

      <section className={styles.whyChooseShuru}>
        <div className={styles.whyChooseShuruWrapper}>
          <Image
            src={data?.why_choose_us?.img || ""}
            alt="people shaking hands"
            className={styles.whyChooseShuruImg}
            width={640}
            height={480}
            sizes="(max-width: 900px) 90vw, 40vw"
          />
          <div className={styles.whyChooseShuruContent}>
            <h2>{data?.why_choose_us?.title}</h2>
            <p>{data?.why_choose_us?.desc}</p>
            {data?.why_choose_us?.list.map((body, index) => (
              <div key={index} className={styles.whyChooseShuruItem}>
                <CheckCircle color="#154580" size={28} />
                <span>{body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {data.fixed_grid && (
        <section className={styles.fixedGrid}>
          <CardGrid
            cardHeaderTextColor="#154580"
            bgColor="#ffffff"
            gridTitle={data.fixed_grid.title}
            data={data.fixed_grid.cards}
            textCentered={true}
          />
        </section>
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
        <ContentDivider
          mainText={data.join_us.title}
          cta={{
            action: data.join_us.cta.action,
            actionValue: data.join_us.cta.text,
            name: data.join_us.cta.text,
          }}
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
