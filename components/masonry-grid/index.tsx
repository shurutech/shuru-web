/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Card from "../cards";
import styles from "./index.module.css";

type Props = {
  data: Array<{
    imgUrl: string;
    title: string;
    subtitle: string;
    route: string;
  }>;
  viewAll?: string;
  bgColor?: string;
  textColor?: string;
};

export default function Masonry({
  data,
  viewAll,
  bgColor = "#f4f6fb",
  textColor = "#291f3b",
}: Props) {
  const isExternalUrl = (u?: string) => !!u && /^https?:\/\//i.test(u);
  return (
    <section
      className={styles.portfolioSection}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className={styles.container}>
        {/* Mobile Cards */}
        <div className={styles.mobileGrid}>
          {data.map((item, index) => (
            <Card
              key={index}
              imgUrl={item.imgUrl}
              route={item.route}
              subtitle={item.subtitle}
              title={item.title}
              variant="default"
              btnText="Learn More"
              cardBgWhite={
                bgColor === "#FFF" ||
                bgColor === "#FFFFFF" ||
                bgColor === "#fff" ||
                bgColor === "#ffffff"
              }
            />
          ))}
        </div>

        {/* Desktop Masonry */}
        <div className={styles.masonryGrid}>
          {data.map((item, index) => {
            let isWide, isTall;
            if (index % 4 === 1 || index % 6 === 5) {
              isWide = true;
            }
            if (index % 6 === 0) {
              isTall = true;
            }

            const cardInner = (
              <div className={styles.imageContainer}>
                <img
                  src={item.imgUrl}
                  alt={item.title}
                  className={styles.cardImg}
                />
                <div className={styles.overlay}>
                  <div className={styles.overlayContent}>
                    <h3 className={styles.projectTitle}>
                      {item.title}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M7 17l9.2-9.2M17 17V7H7" />
                      </svg>
                    </h3>
                    <div className={styles.category}>{item.subtitle}</div>
                  </div>
                </div>
              </div>
            );

            const hasRoute = Boolean(item.route);
            return (
              <div
                key={`masonry-${index}`}
                className={`${styles.masonryCard} ${
                  isWide ? styles.wide : isTall ? styles.tall : styles.regular
                }`}
              >
                {hasRoute ? (
                  isExternalUrl(item.route) ? (
                    <a
                      href={item.route}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardLink}
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={item.route} className={styles.cardLink}>
                      {cardInner}
                    </Link>
                  )
                ) : (
                  <div className={styles.cardLink} aria-disabled="true">
                    {cardInner}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {viewAll && (
          <div className={styles.viewAllSection}>
            <Link href={viewAll} className={styles.viewAllLink}>
              View All Projects →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
