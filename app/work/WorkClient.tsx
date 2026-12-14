"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Footer from "@/components/footer";
import styles from "./page.module.css";
import Clients from "@/components/Clients";
import Card from "@/components/cards";
import ContentDivider from "@/components/content-divider";
import LandingSection from "@/components/landing";
import Pagination from "@/components/pagination";
import { useInsights } from "@/app/query/insights";

function WorkContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageFromUrl = parseInt(searchParams.get("page") || "1", 10);
  const [currentPage, setCurrentPage] = useState(pageFromUrl);

  // Fetch priority items (1-6) - always needed for page 1
  const { items: priorityItems, isLoading: priorityLoading } = useInsights({
    page: 1,
    pageSize: 6,
    type: "case_study",
    priority: 6,
    priorityFilterType: "lte",
    fetchOnlyReady: false,
  });

  // Sort priority items by priority number
  const sortedPriorityItems = useMemo(() => {
    return [...priorityItems].sort((a, b) => {
      const priorityA = a.priority ?? 999;
      const priorityB = b.priority ?? 999;
      return priorityA - priorityB;
    });
  }, [priorityItems]);

  // Fetch non-priority items (exclude priority 1-6)
  // Page 1: Fetch 12 items (3 for page 1 + 9 for page 2)
  // Page 2+: Fetch 9 items for current page
  const othersPageSize = currentPage === 1 ? 12 : 9;
  const othersPage = currentPage === 1 ? 1 : currentPage - 1; // Offset by 1 because page 1 already fetched 12

  const {
    items: fetchedOtherItems,
    pagination,
    isLoading: othersLoading,
  } = useInsights({
    page: othersPage,
    pageSize: othersPageSize,
    type: "case_study",
    excludePrioritiesUpTo: 6,
    fetchOnlyReady: false,
  });

  // Sort other items: isReady=true first, then isReady=false
  const otherItems = useMemo(() => {
    return [...fetchedOtherItems].sort((a, b) => {
      // isReady=true comes first (true > false when converted to number)
      const aReady = a.isReady ? 1 : 0;
      const bReady = b.isReady ? 1 : 0;
      return bReady - aReady;
    });
  }, [fetchedOtherItems]);

  const isLoading = priorityLoading || othersLoading;

  // Build paginated data
  const { paginatedItems, totalPages } = useMemo(() => {
    const pageSize = 9;

    if (currentPage === 1) {
      // Page 1: 6 priority items + 3 others = 9 total
      const page1Items = [
        ...sortedPriorityItems.slice(0, 6),
        ...otherItems.slice(0, 3),
      ];

      // Calculate total pages
      // Total non-priority items from pagination meta
      const totalOtherItems = pagination?.total || 0;
      const remainingOthers = Math.max(0, totalOtherItems - 3); // -3 because we show 3 on page 1
      const totalPgs = 1 + Math.ceil(remainingOthers / pageSize);

      return { paginatedItems: page1Items, totalPages: totalPgs };
    } else if (currentPage === 2) {
      // Page 2: Show items 4-12 from the initial 12 fetched on page 1
      // These are already in otherItems[3-11]
      const page2Items = otherItems.slice(3, 12);

      const totalOtherItems = pagination?.total || 0;
      const remainingOthers = Math.max(0, totalOtherItems - 3);
      const totalPgs = 1 + Math.ceil(remainingOthers / pageSize);

      return { paginatedItems: page2Items, totalPages: totalPgs };
    } else {
      // Page 3+: Show 9 items from fresh fetch
      const totalOtherItems = pagination?.total || 0;
      const remainingOthers = Math.max(0, totalOtherItems - 3);
      const totalPgs = 1 + Math.ceil(remainingOthers / pageSize);

      return { paginatedItems: otherItems, totalPages: totalPgs };
    }
  }, [currentPage, sortedPriorityItems, otherItems, pagination]);

  // Map to card format
  const portfolioData = useMemo(() => {
    return paginatedItems.map((insight) => {
      // Use clientName as title, fallback to insight.title
      const title = insight.clientName || insight.title;

      // Use clientDescription as subtitle
      const subtitle = insight.clientDescription || "";

      // Determine if card should have a route based on isReady flag
      const isReady = insight.isReady === true;
      const redirectUrl = insight.redirect_url || "";
      const route =
        redirectUrl ||
        (isReady && insight.slug ? `/insights/case-study/${insight.slug}` : "");
      const hasRoute = Boolean(route);

      return {
        imgUrl: insight.thumbnail || "/images/about-us-bg.jpg",
        route,
        subtitle,
        title,
        isReady: hasRoute,
      };
    });
  }, [paginatedItems]);

  // Sync URL with currentPage
  useEffect(() => {
    const newPage = currentPage === 1 ? "/work" : `/work?page=${currentPage}`;
    router.push(newPage, { scroll: false });
  }, [currentPage, router]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      setCurrentPage(page);
      setTimeout(() => {
        const el = document.getElementById("gridHeading");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 0);
    }
  };
  return (
    <div className={styles.main}>
      <LandingSection
        heading="Our Portfolio"
        body="Explore how our solutions have helped companies build, innovate and transform to become pioneers in their domain."
        bg={{
          type: "img",
          text: "/images/about-us-bg.jpg",
        }}
      />
      <div className={styles.gridContainer}>
        <div className={styles.gridHeading} id="gridHeading">
          A Glimpse Into the Work We Have Delivered
        </div>
        {isLoading ? (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            Loading portfolio...
          </div>
        ) : (
          <>
            <div className={styles.grid}>
              {portfolioData.map((item, index: number) =>
                item.isReady ? (
                  <Card
                    key={index}
                    imgUrl={item.imgUrl}
                    route={item.route}
                    subtitle={item.subtitle}
                    title={item.title}
                    variant="default"
                    btnText="Case Study"
                    cardBgWhite={true}
                  />
                ) : (
                  <Card
                    key={index}
                    imgUrl={item.imgUrl}
                    subtitle={item.subtitle}
                    title={item.title}
                    variant="default"
                    cardBgWhite={true}
                  />
                )
              )}
            </div>
            {totalPages > 1 && (
              <div
                style={{
                  marginTop: "3rem",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  maxVisiblePages={5}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </div>
      <ContentDivider
        bgColor="#32244bff"
        mainText="Ready to build smarter and scale faster? <br />Let's talk"
        cta={{
          action: "email",
          actionValue: "hello@shurutech.com",
          name: "hello@shurutech.com",
        }}
      />
      <Clients />
      <Footer />
    </div>
  );
}

export default function WorkClient() {
  return (
    <Suspense
      fallback={
        <div className={styles.main}>
          <LandingSection
            heading="Our Portfolio"
            body="Explore how our solutions have helped companies build, innovate and transform to become pioneers in their domain."
            bg={{
              type: "img",
              text: "/images/about-us-bg.jpg",
            }}
          />
          <div className={styles.gridContainer}>
            <div className={styles.gridHeading} id="gridHeading">
              A Glimpse Into the Work We Have Delivered
            </div>
            <div style={{ textAlign: "center", padding: "3rem" }}>
              Loading portfolio...
            </div>
          </div>
          <Clients />
          <Footer />
        </div>
      }
    >
      <WorkContent />
    </Suspense>
  );
}
