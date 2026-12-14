/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useMemo, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./index.css";

import { useInsights } from "@/app/query/insights"; // ← your hook

function categoryToPath(category?: string | null) {
  if (!category) return "blog";
  return category === "Case Study" ? "case-study" : category.toLowerCase();
}

const isExternalUrl = (u?: string | null) => !!u && /^https?:\/\//i.test(u);

export default function BlogSection() {
  const dotsRef = useRef<HTMLDivElement>(null);

  // get latest 6 (client-sorted fallback in case API doesn't sort)
  const { items, isLoading } = useInsights({ page: 1, pageSize: 6 });
  const feed = useMemo(() => {
    const arr = (items ?? []).slice();
    arr.sort((a, b) => {
      const ad = a.date ? new Date(a.date).getTime() : 0;
      const bd = b.date ? new Date(b.date).getTime() : 0;
      return bd - ad; // newest first
    });
    return arr.slice(0, 6);
  }, [items]);

  // skeleton slides count matches desktop layout (3 per view)
  const skeletonCount = 6;

  return (
    <section className="insights-wrap">
      <div className="insights-container">
        <header className="insights-head">
          <div className="insights-header-content">
            <div>
              <h2 className="insights-title">Our Insights</h2>
            </div>
            <div className="insights-pagination-wrapper">
              <div className="insights-dots" ref={dotsRef} />
            </div>
          </div>
        </header>

        <div className="insights-carousel">
          <Swiper
            slidesPerView={3}
            spaceBetween={24}
            loop
            onBeforeInit={(swiper) => {
              // @ts-expect-error (swiper types)
              swiper.params.pagination.el = dotsRef.current;
            }}
            pagination={{
              clickable: true,
              bulletClass: "insights-dot",
              bulletActiveClass: "is-active",
            }}
            autoplay={{
              delay: 3500,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }}
            speed={800}
            modules={[Autoplay, Pagination]}
            className="insights-track"
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 16 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            slidesOffsetBefore={12}
            slidesOffsetAfter={12}
          >
            {isLoading
              ? Array.from({ length: skeletonCount }).map((_, idx) => (
                  <SwiperSlide key={`skel-${idx}`} className="insights-slide">
                    <article className="insights-card skel-card" aria-hidden>
                      <div className="insights-image-wrapper skel-block" />
                      <div className="insights-content">
                        <div className="insights-category-badge skel-line skel-w80" />
                        <h3 className="insights-post-title skel-line skel-title" />
                        <div className="insights-meta">
                          <span className="insights-author skel-line skel-w120" />
                          <span className="insights-author-title skel-line skel-w100" />
                          <span className="insights-date skel-line skel-w80" />
                        </div>
                      </div>
                    </article>
                  </SwiperSlide>
                ))
              : feed.map((post) => {
                  const internalHref = `/insights/${categoryToPath(post.category)}/${post.slug || "untitled"}`;

                  const preferredHref = isExternalUrl(post.redirect_url)
                    ? (post.redirect_url as string)
                    : internalHref;

                  const newTab = isExternalUrl(preferredHref);

                  return (
                    <SwiperSlide
                      key={post.slug || post.title}
                      className="insights-slide"
                    >
                      <a
                        href={preferredHref}
                        target={newTab ? "_blank" : undefined}
                        rel={newTab ? "noopener noreferrer" : undefined}
                        className="insights-card"
                        aria-label={post.title}
                      >
                        <div className="insights-image-wrapper">
                          <img
                            src={post.thumbnail}
                            alt={post.title}
                            className="insights-image"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        <div className="insights-content">
                          <div className="insights-category-badge">
                            {post.category}
                          </div>

                          <h3 className="insights-post-title">{post.title}</h3>

                          <div className="insights-meta">
                            <div className="insights-author-info">
                              <span className="insights-author">
                                By{" "}
                                {post.authors &&
                                Array.isArray(post.authors) &&
                                post.authors.length > 0
                                  ? post.authors.length === 1
                                    ? post.authors[0].name
                                    : post.authors.length === 2
                                      ? `${post.authors[0].name} & ${post.authors[1].name}`
                                      : `${post.authors[0].name} & ${post.authors.length - 1} more`
                                  : "Shuru"}
                              </span>
                            </div>
                            {(post.formattedInsightPublishDate ||
                              post.formattedDate) && (
                              <time
                                className="insights-date"
                                dateTime={post.date || undefined}
                              >
                                {post.formattedInsightPublishDate ||
                                  post.formattedDate}
                              </time>
                            )}
                          </div>
                        </div>
                      </a>
                    </SwiperSlide>
                  );
                })}
          </Swiper>

          <div className="insights-cta">
            <Link href="/insights" className="btn-ghost">
              View all insights →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
