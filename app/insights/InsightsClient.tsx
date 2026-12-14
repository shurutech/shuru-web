/* eslint-disable @next/next/no-img-element */
"use client";
import { Suspense, useMemo, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Footer from "@/components/footer";
import Pagination from "@/components/pagination";
import styles from "@/app/insights/page.module.css";

import { useInsights } from "@/app/query/insights";
import type { Category } from "@/app/types/insights";
import LandingSection from "@/components/landing";

const CATEGORIES: Category[] = ["Blog", "Case Study", "Event", "Video"];

const TYPE_FILTER: Record<Category, "blog" | "case_study" | "event" | "video"> =
  {
    Blog: "blog",
    "Case Study": "case_study",
    Event: "event",
    Video: "video",
  };

function getEventStatus(startISO?: string | null, endISO?: string | null) {
  if (!startISO) return "unknown" as const;

  const start = new Date(startISO);
  const end = endISO ? new Date(endISO) : start;

  const startMs = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate(),
    0,
    0,
    0,
    0
  ).getTime();

  const endMs = new Date(
    end.getFullYear(),
    end.getMonth(),
    end.getDate(),
    23,
    59,
    59,
    999
  ).getTime();

  const now = Date.now();

  if (now < startMs) return "upcoming" as const;
  if (now > endMs) return "past" as const;
  return "ongoing" as const;
}

function InsightsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read state from URL
  const activeCategory =
    (searchParams.get("category") as Category | "All") || "All";
  const q = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);

  // Refs and state for sliding pill indicator
  const pillsRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});

  const pageSize = 8;

  const typeFilter =
    activeCategory === "All" ? undefined : TYPE_FILTER[activeCategory];

  const { items, pagination, isLoading, isFetching } = useInsights({
    page,
    pageSize,
    title: q || undefined,
    type: typeFilter,
  });

  const pageCount = pagination?.pageCount ?? 1;

  // client filter (until backend search is wired)
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return (items || []).filter((i) => {
      const inCat =
        activeCategory === "All" ? true : i.category === activeCategory;
      const inText =
        !query ||
        i.title.toLowerCase().includes(query) ||
        i.tags?.some((t) => t.toLowerCase().includes(query));
      return inCat && inText;
    });
  }, [items, activeCategory, q]);

  // Update sliding indicator position when category changes
  useEffect(() => {
    if (!pillsRef.current) return;

    const activePill = pillsRef.current.querySelector(
      `.${styles.pillActive}`
    ) as HTMLElement;

    if (activePill) {
      const pillsContainer = pillsRef.current;
      const containerRect = pillsContainer.getBoundingClientRect();
      const pillRect = activePill.getBoundingClientRect();

      setIndicatorStyle({
        width: `${pillRect.width}px`,
        height: `${pillRect.height}px`,
        left: `${pillRect.left - containerRect.left}px`,
        top: `${pillRect.top - containerRect.top}px`,
      });
    }
  }, [activeCategory]);

  // Update URL when filters change
  const updateURL = (updates: {
    category?: string;
    q?: string;
    page?: number;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (updates.category !== undefined) {
      if (updates.category === "All") {
        params.delete("category");
      } else {
        params.set("category", updates.category);
      }
      // Reset to page 1 when category changes
      params.delete("page");
    }

    if (updates.q !== undefined) {
      if (updates.q === "") {
        params.delete("q");
      } else {
        params.set("q", updates.q);
      }
      // Reset to page 1 when search changes
      params.delete("page");
    }

    if (updates.page !== undefined) {
      if (updates.page === 1) {
        params.delete("page");
      } else {
        params.set("page", updates.page.toString());
      }
    }

    const newURL = params.toString() ? `?${params.toString()}` : "/insights";
    router.push(newURL, { scroll: false });
  };

  const handlePageChange = (next: number) => {
    if (next >= 1 && next <= pageCount && next !== page) {
      updateURL({ page: next });
      setTimeout(() => {
        const el = document.getElementById("insights-grid-top");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 0);
    }
  };

  return (
    <div className={styles.main}>
      {/* HERO */}
      <LandingSection
        heading="Our Insights"
        body="Thoughts, research, and stories shaping the future of technology and business."
        bg={{
          type: "img",
          text: "/images/about-us-bg.jpg",
        }}
      />
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.pills} ref={pillsRef}>
          {/* Sliding indicator */}
          <div className={styles.pillIndicator} style={indicatorStyle} />

          <button
            type="button"
            className={`${styles.pill} ${
              activeCategory === "All" ? styles.pillActive : ""
            }`}
            onClick={() => updateURL({ category: "All" })}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`${styles.pill} ${
                activeCategory === c ? styles.pillActive : ""
              }`}
              onClick={() => updateURL({ category: c })}
            >
              {c}
            </button>
          ))}
        </div>

        <div className={styles.searchWrap}>
          <label className={styles.srOnly} htmlFor="insights-search">
            Search
          </label>
          <input
            id="insights-search"
            type="text"
            placeholder="Search …"
            value={q}
            onChange={(e) => updateURL({ q: e.target.value })}
            className={styles.searchInput}
          />
          {q && (
            <button
              type="button"
              className={`${styles.searchClearBtn} ${styles.visible}`}
              onClick={() => updateURL({ q: "" })}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
          <svg
            className={styles.searchIcon}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm11 17-4.35-4.35"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* GRID */}
      <section className={styles.container}>
        <div id="insights-grid-top" />

        {/* Thin progress bar when refetching but keeping previous data */}
        {isFetching && !isLoading && (
          <div
            className={styles.loadingBar}
            role="status"
            aria-label="Loading"
          />
        )}

        {isLoading ? (
          // INITIAL LOAD → full skeleton grid
          <>
            <div className={styles.skeletonLabel}>Loading insights...</div>
            <div className={styles.insightsGrid}>
              {Array.from({ length: pageSize }).map((_, idx) => (
                <SkeletonCard key={`skel-${idx}`} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className={styles.insightsGrid}>
              {results.map((i) => {
                // Support multiple authors - use first author for initials/display
                const primaryAuthor = i.authors?.[0] || {
                  name: i.author || "Shuru",
                  title: i.authorTitle || null,
                  avatarUrl: i.authorAvatarUrl || null,
                };
                const initials = (primaryAuthor.name || "S")
                  .split(/\s+/)
                  .map((s) => s[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase();

                const showAuthor = !(
                  i.category === "Video" || i.category === "Event"
                );

                const MetaBadge = () => {
                  if (i.category === "Video") {
                    return (
                      <span
                        className={`${styles.metaBadge} ${styles.metaBadgeVideo}`}
                      >
                        ▶ Watch Video
                      </span>
                    );
                  }
                  if (i.category === "Event") {
                    const status = getEventStatus(
                      i.eventStart || i.date,
                      i.eventEnd || undefined
                    );

                    return (
                      <span
                        className={`${styles.metaBadge} ${styles.metaBadgeEvent}`}
                      >
                        {status === "ongoing"
                          ? "🟢 Ongoing Event"
                          : status === "upcoming"
                            ? "⏳ Upcoming Event"
                            : "⌛ Past Event"}
                      </span>
                    );
                  }
                  return null;
                };

                const isExternalUrl = (u?: string | null) =>
                  !!u && /^https?:\/\//i.test(u);

                // Build clean slug-based URL
                const categoryPath =
                  i.category === "Case Study"
                    ? "case-study"
                    : i.category.toLowerCase();
                const cleanHref = `/insights/${categoryPath}/${i.slug || "untitled"}`;

                const hrefToUse = i.redirect_url ? i.redirect_url : cleanHref;
                const shouldOpenNewTab = isExternalUrl(hrefToUse);

                return (
                  <a
                    key={i.id}
                    href={hrefToUse}
                    target={shouldOpenNewTab ? "_blank" : undefined}
                    rel={shouldOpenNewTab ? "noopener noreferrer" : undefined}
                    className={`${styles.insightsCard} ${styles.insightsCardStacked}`}
                    aria-label={i.title}
                    style={{ textDecoration: "none" }}
                    data-type={i.category}
                  >
                    <div className={styles.insightsImageWrapper}>
                      <img
                        src={i.thumbnail}
                        alt={i.title}
                        className={styles.insightsImage}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className={`${styles.chip} ${styles.chipOnMedia}`}>
                        {i.category}
                      </span>
                    </div>

                    <div className={styles.insightsContent}>
                      <div className={styles.metaRowSplit}>
                        {showAuthor ? (
                          <div className={styles.authorStack}>
                            {/* Display multiple authors if available, otherwise fallback to single author */}
                            {i.authors && i.authors.length > 0 ? (
                              <>
                                {/* Show avatars for up to 3 authors */}
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                  }}
                                >
                                  {i.authors.slice(0, 3).map((author, idx) => (
                                    <div
                                      key={idx}
                                      style={{
                                        marginLeft: idx > 0 ? "-8px" : "0",
                                        position: "relative" as const,
                                        zIndex: 3 - idx,
                                      }}
                                    >
                                      {author.avatarUrl ? (
                                        <img
                                          src={author.avatarUrl}
                                          alt={`${author.name} avatar`}
                                          className={styles.avatarImg}
                                          loading="lazy"
                                          decoding="async"
                                          style={{
                                            border: "2px solid white",
                                            borderRadius: "50%",
                                          }}
                                        />
                                      ) : (
                                        <span
                                          className={styles.avatar}
                                          aria-hidden="true"
                                          style={{
                                            border: "2px solid white",
                                            fontSize: "0.75rem",
                                          }}
                                        >
                                          {(author.name || "S")
                                            .split(/\s+/)
                                            .map((s) => s[0])
                                            .slice(0, 2)
                                            .join("")
                                            .toUpperCase()}
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                                <div className={styles.byline}>
                                  <div className={styles.bylineName}>
                                    {i.authors.length === 1
                                      ? i.authors[0].title
                                        ? `${i.authors[0].name} (${i.authors[0].title})`
                                        : i.authors[0].name
                                      : i.authors.length === 2
                                        ? i.authors
                                            .map((author) =>
                                              author.title
                                                ? `${author.name} (${author.title})`
                                                : author.name
                                            )
                                            .join(" & ")
                                        : `${i.authors[0].name}${i.authors[0].title ? ` (${i.authors[0].title})` : ""} & ${i.authors.length - 1} more`}
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                {/* Fallback to single author display */}
                                {primaryAuthor.avatarUrl ? (
                                  <img
                                    src={primaryAuthor.avatarUrl}
                                    alt={`${primaryAuthor.name} avatar`}
                                    className={styles.avatarImg}
                                    loading="lazy"
                                    decoding="async"
                                  />
                                ) : (
                                  <span
                                    className={styles.avatar}
                                    aria-hidden="true"
                                  >
                                    {initials}
                                  </span>
                                )}
                                <div className={styles.byline}>
                                  <div className={styles.bylineName}>
                                    {primaryAuthor.title
                                      ? `${primaryAuthor.name} (${primaryAuthor.title})`
                                      : primaryAuthor.name}
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        ) : (
                          <div className={styles.metaRowSlot}>
                            <MetaBadge />
                          </div>
                        )}
                        {i.formattedInsightPublishDate && (
                          <time className={styles.date}>
                            {i.formattedInsightPublishDate}
                          </time>
                        )}
                      </div>

                      <h3 className={`${styles.insightsPostTitle}`}>
                        {i.title}
                      </h3>

                      <div className={styles.readMore}>
                        {i.category === "Video"
                          ? "Watch now"
                          : i.category === "Event"
                            ? "Learn more"
                            : "Read more"}{" "}
                        <span aria-hidden="true">→</span>
                      </div>
                    </div>
                  </a>
                );
              })}

              {results.length === 0 && (
                <div className={styles.emptyState}>
                  <div className={styles.emptyStateText}>No Results Found</div>
                  <div className={styles.emptyStateSubtext}>
                    Try adjusting your search or filters to find what
                    you&apos;re looking for.
                  </div>
                  <div className={styles.emptyStateActions}>
                    {q && (
                      <button
                        type="button"
                        className={styles.emptyStateBtn}
                        onClick={() => updateURL({ q: "" })}
                      >
                        Clear Search
                      </button>
                    )}
                    {activeCategory !== "All" && (
                      <button
                        type="button"
                        className={styles.emptyStateBtn}
                        onClick={() => updateURL({ category: "All" })}
                      >
                        View All Categories
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {pageCount > 1 && (
              <div style={{ marginTop: "3rem" }}>
                <Pagination
                  currentPage={page}
                  maxVisiblePages={5}
                  onPageChange={handlePageChange}
                  totalPages={pageCount}
                />
              </div>
            )}
          </>
        )}
      </section>

      <Footer />
    </div>
  );
}

function InsightsLoading() {
  return (
    <div className={styles.main}>
      <LandingSection
        heading="Our Insights"
        body="Thoughts, research, and stories shaping the future of technology and business."
        bg={{
          type: "img",
          text: "/images/about-us-bg.jpg",
        }}
      />
      <div className={styles.toolbar}>
        <div className={styles.pills}>
          <button
            type="button"
            className={`${styles.pill} ${styles.pillActive}`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={styles.pill}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <section className={styles.container}>
        <div className={styles.skeletonLabel}>Loading insights...</div>
        <div className={styles.insightsGrid}>
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={`skel-${idx}`} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

function SkeletonCard() {
  return (
    <div
      className={`${styles.insightsCard} ${styles.insightsCardStacked} ${styles.skelCard}`}
    >
      <div className={`${styles.insightsImageWrapper} ${styles.skelBlock}`} />

      <div className={styles.insightsContent}>
        <div className={styles.metaRowSplit}>
          <div className={styles.authorStack}>
            <span
              className={`${styles.avatar} ${styles.skelBlock}`}
              aria-hidden="true"
            />
            <div className={`${styles.skelLine} ${styles.skelW120}`} />
          </div>
          <div className={`${styles.skelLine} ${styles.skelW80}`} />
        </div>

        <div className={`${styles.skelLine} ${styles.skelTitle}`} />
        <div className={`${styles.skelLine} ${styles.skelW70}`} />

        <div className={styles.readMore} aria-hidden>
          <span className={`${styles.skelLine} ${styles.skelW100}`} />
          <span aria-hidden="true"> </span>
        </div>
      </div>
    </div>
  );
}

// export default function Insights() {
//   return (
//     <Suspense fallback={<InsightsLoading />}>
//       <InsightsContent />
//     </Suspense>
//   );
// }

export default function InsightsClient() {
  return (
    <Suspense fallback={<InsightsLoading />}>
      <InsightsContent />
    </Suspense>
  );
}
