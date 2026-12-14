"use client";

import { useMemo } from "react";
import { useInsights } from "@/app/query/insights";
import Masonry from "@/components/masonry-grid";
import styles from "./index.module.css";

type Props = {
  title?: string;
  subtitle?: string;
  bgColor?: string;
  viewAll?: string;
};

export default function PortfolioSection({
  title,
  subtitle,
  bgColor = "#f4f6fb",
  viewAll,
}: Props) {
  // Fetch case studies with priority <= 12
  const { items: fetchedInsights, isLoading } = useInsights({
    page: 1,
    pageSize: 12,
    type: "case_study",
    priority: 12,
    priorityFilterType: "lte",
    fetchOnlyReady: false,
  });

  // Sort items by priority 1-12
  const portfolioData = useMemo(() => {
    const sortedInsights = [...fetchedInsights].sort((a, b) => {
      const priorityA = a.priority ?? 999;
      const priorityB = b.priority ?? 999;
      return priorityA - priorityB;
    });

    return sortedInsights.map((insight) => {
      // Use clientName as title, fallback to insight.title
      const title = insight.clientName || insight.title;

      // Use clientDescription as subtitle
      const subtitle = insight.clientDescription || "";

      // Use isReady flag to determine if card should have a route
      const isReady = insight.isReady === true;
      const redirectUrl = insight.redirect_url || "";
      const route =
        redirectUrl ||
        (isReady && insight.slug ? `/insights/case-study/${insight.slug}` : "");

      return {
        imgUrl: insight.thumbnail || "/images/about-us-bg.jpg",
        route,
        subtitle,
        title,
      };
    });
  }, [fetchedInsights]);

  if (isLoading) {
    return (
      <section
        className={styles.portfolio}
        style={{
          backgroundColor: bgColor,
          padding: "4rem 0",
          textAlign: "center",
        }}
      >
        <div className={styles.portfolioHeading}>
          <p className={styles.portfolioTitle}>{title}</p>
          <p className={styles.portfolioDesc}>{subtitle}</p>
        </div>
        <div style={{ padding: "2rem", color: "#666" }}>
          Loading portfolio...
        </div>
      </section>
    );
  }

  if (portfolioData.length === 0) {
    return null;
  }

  return (
    <section className={styles.portfolio}>
      <div className={styles.portfolioHeading}>
        <p className={styles.portfolioTitle}>{title}</p>
        <p className={styles.portfolioDesc}>{subtitle}</p>
      </div>
      <Masonry data={portfolioData} viewAll={viewAll} bgColor={bgColor} />
    </section>
  );
}
