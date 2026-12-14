"use client";

import React from "react";
import styles from "./index.module.css";

export type SwiperItem = {
  id: string | number;
  title: string;
  subtitle?: string;
  body?: string;
  iconSvg?: string | React.ReactNode; // inline SVG or path
  image?: string; // optional image URL
  bullets?: string[];
  cta?: { text: string; route?: string };
};

export default function DynamicSwiper({
  items,
  interval = 5000,
  sectionTitle,
  sectionSubtitle,
}: {
  items?: SwiperItem[];
  interval?: number;
  sectionTitle?: string;
  sectionSubtitle?: string;
}) {
  const [index, setIndex] = React.useState(0);
  const count = items?.length || 0;
  React.useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(t);
  }, [count, interval]);

  if (!items || items.length === 0) return null;

  const current = items[index];

  return (
    <div className={styles.wrap} data-active={index}>
      {/* mobile-only compact index (rendered always but hidden on desktop via CSS) */}
      <div className={styles.mobileIndex}>
        {items.map((it, i) => (
          <button
            key={String(it.id)}
            type="button"
            aria-label={`Go to step ${i + 1}`}
            className={`${styles.mobileIndexItem} ${i === index ? styles.mobileIndexItemActive : ""}`}
            onClick={() => setIndex(i)}
          >
            <span className={styles.mobileIndexLabel}>{i + 1}</span>
          </button>
        ))}
      </div>
      <div className={styles.leftPanel}>
        <ul className={styles.leftList}>
          {items.map((it, i) => (
            <li
              key={String(it.id)}
              className={`${styles.leftItem} ${i === index ? styles.activeItem : ""}`}
              onClick={() => setIndex(i)}
            >
              <div className={styles.leftNumber}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className={styles.leftLabel}>{it.title}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.rightCard}>
        <div className={styles.sectionHeader}>
          {sectionTitle ? (
            <h2 className={styles.sectionTitle}>{sectionTitle}</h2>
          ) : null}
          {sectionSubtitle ? (
            <p className={styles.sectionSubtitle}>{sectionSubtitle}</p>
          ) : null}
        </div>
        <div className={styles.cardInner}>
          <div className={styles.cardHeader}>
            <h3
              className={styles.cardTitle}
              dangerouslySetInnerHTML={{ __html: current.title }}
            />
            {current.iconSvg ? (
              <div
                className={styles.cardIcon}
                dangerouslySetInnerHTML={{ __html: String(current.iconSvg) }}
              />
            ) : current.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={current.image}
                alt={current.title}
                className={styles.cardImage}
              />
            ) : null}
          </div>

          {current.body && <p className={styles.cardBody}>{current.body}</p>}

          {current.bullets && current.bullets.length > 0 && (
            <ul className={styles.cardBullets}>
              {current.bullets.map((b, idx) => (
                <li key={idx} className={styles.cardBulletItem}>
                  {b}
                </li>
              ))}
            </ul>
          )}

          {/* bullets rendered from data */}
          {/* CTA intentionally removed to match screenshot */}
        </div>
      </div>
    </div>
  );
}
