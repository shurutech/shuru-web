"use client";

import Image from "next/image";
import styles from "./OurVows.module.css";

type Vow = {
  title: string;
  body: string;
  imgSrc: string;
};

export interface OurVowsProps {
  title?: string;
  items?: Vow[];
}

const DEFAULT_ITEMS: Vow[] = [
  {
    title: "Founders-Led Expertise",
    body:
      "Our company is led by three cofounders, each an expert in their domain-technology, product, and business. " +
      "Being a part of tech teams in reputed brands, like Flipkart, Microsoft, Snapdeal, GoJek, and GoPay, our founders " +
      "have delivered futuristic technologies that have shaped the success of these companies. With hands-on expertise " +
      "across technology, product, and business, we build client teams and innovative tech products the same way we would " +
      "build our own: high-caliber, cross-functional, and outcome-focused.",
    imgSrc: "/images/vows-1.png",
  },
  {
    title: "Rigorous Team Curation Process",
    body:
      "When a new project comes in, we don’t assign people based on availability. We start by refining the job description " +
      "in detail, bringing in collective insights from past work and domain knowledge. Our founders and senior leaders are " +
      "directly involved in shaping every team, ensuring a precise fit. Every team we assemble is carefully curated because " +
      "we treat every engagement like it’s our own product.",
    imgSrc: "/images/team-15.jpeg",
  },
  {
    title: "Deep Accountability",
    body:
      "Our commitment doesn’t stop at kickoff. Founders stay involved throughout the engagement, tracking progress, " +
      "checking in with clients, and ensuring each team member is delivering at their best. Feedback isn’t a quarterly " +
      "formality; it’s a continuous loop we act on. Because when our clients are on the line, accountability isn’t optional. " +
      "It’s built into every layer of what we do and how we do.",
    imgSrc: "/images/vows-3.jpg",
  },
];

export default function OurVows({
  title = "Our Wows",
  items = DEFAULT_ITEMS,
}: OurVowsProps) {
  return (
    <section className={styles.root} aria-labelledby="our-vows-title">
      <div className={styles.container}>
        <h2 id="our-vows-title" className={styles.sectionTitle}>
          {title}
        </h2>

        <div className={styles.stack}>
          {items.map((item) => (
            <article className={styles.row} key={item.title}>
              <div className={styles.media}>
                <Image
                  src={item.imgSrc}
                  alt=""
                  className={styles.image}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 60vw, 55vw"
                />
              </div>

              <div className={styles.content}>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.body}>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
