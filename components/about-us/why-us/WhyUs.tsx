"use client";

import styles from "./WhyUs.module.css";
import { Crown, Award, Puzzle, BadgeCheck, Target, Bot } from "lucide-react";

type Item = {
  title: string;
  blurb: string;
  icon: React.ReactNode;
};

const ITEMS: Item[] = [
  {
    title: "Founders-Led Expertise",
    blurb:
      "Our founders are hands-on across technology, product strategy, and business, so you get the right solutions that scale, ship fast, and serve real needs.",
    icon: <Crown />,
  },
  {
    title: "Top 1% Developers",
    blurb:
      "Access the top 1% of talented developers and engineers who bring to the table their tech expertise and experience, helping you build stunning applications.",
    icon: <Award />,
  },
  {
    title: "Customised IT Solutions",
    blurb:
      "We leverage emerging technologies to build custom software and applications with zero downtime and high performance.",
    icon: <Puzzle />,
  },
  {
    title: "Rigorous Team Curation",
    blurb:
      "Our selection process filters for not just top technical skill, but mindset, communication, and alignment with first-principles thinking.",
    icon: <BadgeCheck />,
  },
  {
    title: "High Ownership",
    blurb:
      "Our leadership engages across every project stage, solving challenges, adapting to goals, and delivering meaningful outcomes beyond code.",
    icon: <Target />,
  },
  {
    title: "AI-Native Delivery",
    blurb:
      "AI is foundational for us. From automating ops to building generative experiences, Shuru integrates AI natively across solutions.",
    icon: <Bot />,
  },
];

export interface ServicesGridProps {
  heading?: string;
  subtitle?: string | null;
  items?: Item[];
}

export default function ServicesGrid({
  heading = "Shaping Tech. Powering Growth",
  subtitle = null,
  items = ITEMS,
}: ServicesGridProps) {
  return (
    <section className={styles.root} aria-labelledby="services-grid-title">
      <div className={styles.container}>
        <h2 id="services-grid-title" className={styles.title}>
          {heading}
        </h2>
        {subtitle ? <p className={styles.blockSubtitle}>{subtitle}</p> : null}

        <div className={styles.grid}>
          {items.map((item) => (
            <article className={styles.card} key={item.title}>
              <div className={styles.badge}>
                <span className={styles.icon}>{item.icon}</span>
              </div>

              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.blurb}>{item.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
