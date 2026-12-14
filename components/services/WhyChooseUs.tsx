"use client";

import Link from "next/link";
import styles from "./WhyChooseUs.module.css";

import {
  Bot,
  Wrench,
  Database,
  Cloud,
  BarChart3,
  Users,
  Plug,
  Code2,
  Lightbulb,
  LucideIcon,
} from "lucide-react";
import React from "react";

export type ServiceItem = {
  label: string;
  description: string;
  iconSvg?: string; // SVG markup as string
  iconSvgPath?: string; // path to SVG file
  icon?: LucideIcon; // fallback for legacy
  href?: string;
};

type WhyChooseUsProps = {
  title?: string;
  subtitle?: string;
  services?: ServiceItem[];
};

const SERVICES: ServiceItem[] = [
  {
    label: "Artificial Intelligence & Automation",
    description:
      "Build AI applications that drive innovation, efficiency, & profitability in your business.",
    icon: Bot,
    href: "/services/ai-and-automation",
  },
  {
    label: "Engineering Team Extension",
    description:
      "Augment or expand your development team with verified and founder-curated talent.",
    icon: Users,
    href: "/services/engineering-team-extension",
  },
  {
    label: "Technology & Product Consulting",
    description:
      "Align business vision with technology execution with our expert IT consulting services.",
    icon: Lightbulb,
    href: "/services/tech-consulting",
  },
  {
    label: "Custom Software Development",
    description:
      "Supercharge your business with custom software development tailored to meet your needs.",
    icon: Code2,
    href: "/services/custom-software-development",
  },
  {
    label: "Product Engineering Services",
    description:
      "Get our product engineering services to build products tailored to business needs.",
    icon: Wrench,
    href: "/services/product-engineering",
  },
  {
    label: "Data Engineering Services",
    description:
      "Transform raw data into actionable insights to optimize your business operations.",
    icon: Database,
    href: "/services/data-engineering",
  },
  {
    label: "Cloud and DevOps Services",
    description:
      "Modernize your legacy system by migrating to a faster and reliable environment.",
    icon: Cloud,
    href: "/services/cloud-and-devops",
  },
  {
    label: "Data Analytics & Visualisation",
    description:
      "Get insights from complex data ecosystems on a dashboard for smarter decisions.",
    icon: BarChart3,
    href: "/services/data-analytics-and-visualisation",
  },
  {
    label: "API Development & Integration",
    description:
      "Enable automation with a scalable architecture and seamless API integration for connected systems.",
    icon: Plug,
    href: "/services/api-development-integration",
  },
];

export default function WhyChooseUs({
  services = SERVICES,
  title = "Our Services",
  subtitle,
}: WhyChooseUsProps) {
  return (
    <section
      className={styles.root}
      style={
        { "--blue": "#1F57D6" } as React.CSSProperties as Record<string, string>
      }
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </header>

        <div className={styles.grid}>
          {services.map((s, i) => {
            const cardStyle = {
              "--delay": `${i * 70}ms`,
            } as React.CSSProperties as Record<string, string>;
            const CardContent = (
              <>
                <div className={styles.fill} aria-hidden />
                <div className={styles.content}>
                  <div className={styles.icon}>
                    {s.iconSvg ? (
                      <span dangerouslySetInnerHTML={{ __html: s.iconSvg }} />
                    ) : s.icon ? (
                      React.createElement(s.icon)
                    ) : s.iconSvgPath ? (
                      <img
                        src={s.iconSvgPath}
                        alt={s.label}
                        width={60}
                        height={60}
                      />
                    ) : null}
                  </div>
                  <div>
                    <h3 className={styles.cardTitle}>
                      {s.href ? (
                        <span className={styles.cardLink}>{s.label}</span>
                      ) : (
                        s.label
                      )}
                    </h3>
                    <p className={styles.desc}>{s.description}</p>
                  </div>
                </div>
              </>
            );
            return s.href ? (
              <Link
                key={s.label}
                href={s.href}
                className={styles.card}
                style={cardStyle}
              >
                {CardContent}
              </Link>
            ) : (
              <article key={s.label} className={styles.card} style={cardStyle}>
                {CardContent}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
