"use client";

import styles from "./AboutOverview.module.css";
import Counter from "@/components/counter";

type Stat = {
  initial: number;
  final: number;
  suffix?: string;
  title: string;
};

const STATS: Stat[] = [
  { initial: 0, final: 200, suffix: "+", title: "AI Native Engineers" },
  { initial: 0, final: 4, title: "Global Locations" },
  { initial: 0, final: 30, suffix: "+", title: "Tech Stacks" },
];

export default function AboutOverview() {
  return (
    <section className={styles.root}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.topGrid}>
            <div className={styles.left}>
              <h2 id="about-overview-title" className={styles.title}>
                A Leading AI & Product
                <br /> Engineering Company
              </h2>

              <ul className={styles.stats} role="list">
                {STATS.map((s, i) => (
                  <li className={styles.stat} key={s.title}>
                    <Counter
                      initial={s.initial}
                      final={s.final}
                      suffix={s.suffix}
                      title={s.title}
                    />
                    {i < STATS.length - 1 && (
                      <span className={styles.sep} aria-hidden />
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.right}>
              <p className={styles.copy}>
                Shuru is an AI, Tech, and Product Engineering company that helps
                businesses of all sizes achieve their product goals through
                end-to- end product development and strategic consulting
                services. From modernizing legacy platforms to enabling AI
                automation and launching new product innovations, we solve
                high-stakes problems with speed, care, and precision.
              </p>
              <p className={styles.copy}>
                At Shuru, every service is built on trust, deep ownership, and a
                relentless drive to deliver. We’re not just an IT service
                provider, we are the team you can count on when quality,
                credibility, and scalability matter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
