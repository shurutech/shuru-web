/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import styles from "./index.module.css";
import { ExternalLink, MapPin } from "lucide-react";

export type CardProps = {
  iconComponent?: React.ElementType;
  imgUrl?: string;
  subtitle: string;
  title: string;
  variant?: "default" | "compact" | "dark" | "testimonial" | "jobs";
  align?: "left" | "center" | "right";
  cardBgWhite?: boolean;
  // Testimonial specific props
  rating?: number;
  authorName?: string;
  authorRole?: string;
  quote?: string;

  // job related
  jobId?: string;
  experience?: string;
} & (
  | { route: string; btnText: string } // both required
  | { route?: never; btnText?: never }
); // or neither

const Card: React.FC<CardProps> = ({
  iconComponent: IconComponent,
  imgUrl,
  route,
  subtitle,
  title,
  btnText,
  variant = "default",
  cardBgWhite,
  align = "left",
  rating,
  authorName,
  authorRole,
  quote,
  experience,
  jobId,
}) => {
  // Testimonial variant render
  if (variant === "testimonial") {
    return (
      <div
        className={`${styles.card} ${styles.testimonial}`}
        style={{ textAlign: align }}
      >
        <div className={styles.testimonialContent}>
          {/* Author Role/Title */}
          {authorRole && <p className={styles.testimonialRole}>{authorRole}</p>}

          {/* Author Name */}
          <h3 className={styles.testimonialName}>{authorName || title}</h3>

          {/* Quote/Testimonial Text */}
          <p className={styles.testimonialText}>{quote || subtitle}</p>

          {/* Rating and Review Count */}
          <div className={styles.testimonialFooter}>
            {rating && (
              <div className={styles.ratingSection}>
                <div className={styles.rating}>
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`${styles.star} ${
                        i < rating ? styles.starFilled : styles.starEmpty
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "jobs") {
    return (
      <div
        className={`${styles.card} ${styles.jobs}`}
        style={{ textAlign: align }}
      >
        <div className={`${styles.testimonialContent}`}>
          <a
            href={`https://jobs.shurutech.com/jobs/careers/${jobId}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.jobCardLink}
          >
            <section className={styles.jobCard}>
              <div className={styles.jobCardContent}>
                <div className={styles.jobLocation}>
                  {subtitle && (
                    <>
                      <MapPin size={16} aria-hidden="true" />
                      <span>{subtitle}</span>
                    </>
                  )}
                </div>
                <h3 className={styles.jobTitle}>{title}</h3>
                {experience && (
                  <div className={styles.jobCardFooter}>
                    <span className={styles.jobExperience}>{experience}</span>
                  </div>
                )}
              </div>
              <ExternalLink
                size={28}
                strokeWidth={1.25}
                className={styles.externalLink}
              />
            </section>
          </a>
        </div>
      </div>
    );
  }

  // Default card variants render
  return (
    <div
      className={`${styles.card} ${styles[variant] || ""} ${cardBgWhite ? styles.cardBgWhite : ""}`}
      style={{ textAlign: align }}
    >
      <div className={styles.cardContent} style={{ alignItems: align }}>
        {IconComponent ? (
          <IconComponent />
        ) : imgUrl ? (
          <div className={styles.imgWrapper}>
            <img src={imgUrl} alt={title} className={styles.cardImage} />
          </div>
        ) : null}
        <h3 className={styles.companyName}>{title}</h3>
        {subtitle && <p className={styles.companyDesc}>{subtitle}</p>}
        {btnText && route && variant !== "dark" && (
          <Link href={route} className={styles.readMore}>
            {btnText}
          </Link>
        )}
      </div>
    </div>
  );
};

export default Card;
