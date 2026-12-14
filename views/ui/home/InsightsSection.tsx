"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/views/components/button/ButtonComponent";
import { Container } from "@/views/components/container/Container";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { useInsights } from "@/app/query/insights";
import type { InterfaceInsightFeed } from "@/models/InsightFeed";

const rise =
  "translate-y-4 opacity-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

const cardHover =
  "-m-4 rounded-lg bg-transparent p-4 focus-visible:bg-insights-focus focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-insights-teal motion-reduce:transition-none";

const titleHover =
  "underline decoration-dotted decoration-2 underline-offset-[6px] decoration-transparent transition-[text-decoration-color] duration-200 ease-out group-hover:underline group-hover:decoration-dotted group-hover:decoration-2 group-hover:underline-offset-[6px] group-hover:decoration-insights-teal group-focus-visible:underline group-focus-visible:decoration-dotted group-focus-visible:decoration-2 group-focus-visible:underline-offset-[6px] group-focus-visible:decoration-insights-teal motion-reduce:transition-none";

const viewAllClass =
  "box-border h-auto min-w-0 border-2 border-solid border-insights-navy bg-white px-5 py-[14px] text-[14px] font-semibold uppercase tracking-[0.14em] text-insights-navy hover:border-insights-navy hover:bg-insights-navy hover:text-white focus-visible:outline-insights-navy";

function categoryToPath(category?: string | null) {
  if (!category) return "blog";
  return category === "Case Study" ? "case-study" : category.toLowerCase();
}

const isExternalUrl = (u?: string | null) => !!u && /^https?:\/\//i.test(u);

function insightLink(post: InterfaceInsightFeed) {
  const internalHref = `/insights/${categoryToPath(post.category)}/${post.slug || "untitled"}`;
  const href = isExternalUrl(post.redirect_url)
    ? (post.redirect_url as string)
    : internalHref;
  const newTab = isExternalUrl(href);
  return {
    href,
    target: newTab ? "_blank" : undefined,
    rel: newTab ? "noopener noreferrer" : undefined,
  };
}

type InsightsSectionProps = {
  heading?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
};

function InsightMedia({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden bg-insights-thumb", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-full w-full origin-center bg-insights-thumb transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      )}
    </div>
  );
}

export function InsightsSection({
  heading = "Insights",
  viewAllHref = "/insights",
  viewAllLabel = "View all insights",
}: InsightsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { items } = useInsights({ page: 1, pageSize: 6 });
  const feed = useMemo(() => {
    const arr = (items ?? []).slice();
    arr.sort((a, b) => {
      const ad = a.date ? new Date(a.date).getTime() : 0;
      const bd = b.date ? new Date(b.date).getTime() : 0;
      return bd - ad; // newest first
    });
    return arr.slice(0, 6);
  }, [items]);
  const featured = feed[0];
  const list = feed.slice(1, 4);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const viewAll = (
    <Button
      href={viewAllHref}
      variant="outline"
      uppercase={false}
      className={viewAllClass}
    >
      {viewAllLabel}
    </Button>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="insights-heading"
      className="bg-white"
    >
      <Container className="max-w-[1200px] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-[120px]">
        <div
          className={cn(
            "flex items-baseline justify-between gap-6",
            rise,
            visible && "translate-y-0 opacity-100"
          )}
        >
          <Text
            as="h2"
            id="insights-heading"
            variant="display"
            balance={false}
            className="text-[40px] leading-[1.05] tracking-[-0.03em] text-insights-navy sm:text-[56px] md:text-[56px] lg:text-[56px] lg:leading-[1.05] lg:tracking-[-0.03em]"
          >
            {heading}
          </Text>
          <div className="hidden shrink-0 sm:block">{viewAll}</div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-12 lg:grid-cols-2">
          {featured ? (
            <Link
              {...insightLink(featured)}
              className={cn(
                "group flex min-w-0 flex-col text-inherit no-underline lg:h-full lg:min-h-0",
                rise,
                cardHover,
                "transition-[opacity,transform,background-color] duration-[500ms,500ms,200ms] ease-out",
                visible && "translate-y-0 opacity-100"
              )}
              style={{
                transitionDelay: visible ? "80ms, 80ms, 0ms" : "0ms",
              }}
            >
              <InsightMedia
                src={featured?.thumbnail}
                alt={featured?.title}
                className="relative aspect-[16/9] w-full lg:aspect-auto lg:min-h-0 lg:flex-1"
              />
              <Text
                as="p"
                variant="eyebrow"
                className="mb-0 mt-5 text-[12px] tracking-[0.14em] text-insights-teal md:text-[12px] lg:text-[12px]"
              >
                By {featured?.author}
              </Text>
              <Text
                as="h3"
                variant="h3"
                className={cn(
                  "mt-3 font-heading text-[28px] font-bold not-italic leading-[33.6px] tracking-[-0.56px] text-insights-navy md:text-[28px] md:leading-[33.6px] md:tracking-[-0.56px] lg:text-[28px] lg:leading-[33.6px] lg:tracking-[-0.56px]",
                  titleHover
                )}
              >
                {featured.title}
              </Text>
              <Text
                as="p"
                variant="body-sm"
                className="mt-4 text-[14px] text-insights-muted md:text-[14px] lg:text-[14px]"
              >
                {featured?.category}
              </Text>
            </Link>
          ) : null}

          <ul className="m-0 flex list-none flex-col p-0">
            {list.map((post, index) => (
              <li
                key={post.id}
                className={cn(rise, visible && "translate-y-0 opacity-100")}
                style={{
                  transitionDelay: visible ? `${160 + index * 80}ms` : "0ms",
                }}
              >
                {index > 0 ? (
                  <div
                    aria-hidden="true"
                    className="my-6 ml-[128px] border-x-0 border-b-0 border-t border-solid border-border-grey sm:ml-[224px]"
                  />
                ) : null}
                <Link
                  {...insightLink(post)}
                  className={cn(
                    "group grid grid-cols-[112px_minmax(0,1fr)] items-start justify-items-start gap-4 text-left text-inherit no-underline transition-colors duration-200 ease-out sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6",
                    cardHover
                  )}
                >
                  <InsightMedia
                    src={post?.thumbnail}
                    alt={post?.title}
                    className="relative h-[84px] w-[112px] self-start sm:h-[112px] sm:w-[200px]"
                  />
                  <div className="min-w-0 self-start text-left">
                    <Text
                      as="p"
                      variant="eyebrow"
                      align="left"
                      className="text-left text-[12px] tracking-[0.14em] text-insights-teal md:text-[12px] lg:text-[12px]"
                    >
                      By {post?.author}
                    </Text>
                    <Text
                      as="h3"
                      variant="h4"
                      align="left"
                      balance={false}
                      className={cn(
                        "mt-2 text-left font-heading text-[19px] font-bold not-italic leading-[24.7px] tracking-[-0.19px] text-insights-navy md:text-[19px] md:leading-[24.7px] md:tracking-[-0.19px] lg:text-[19px] lg:leading-[24.7px] lg:tracking-[-0.19px]",
                        titleHover
                      )}
                    >
                      {post?.title}
                    </Text>
                    <Text
                      as="p"
                      variant="body-sm"
                      align="left"
                      className="mt-2 text-left text-[14px] text-insights-muted md:text-[14px] lg:text-[14px]"
                    >
                      {post?.category}
                    </Text>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={cn(
            "mt-10 sm:hidden",
            rise,
            visible && "translate-y-0 opacity-100"
          )}
          style={{ transitionDelay: visible ? "400ms" : "0ms" }}
        >
          <Button
            href={viewAllHref}
            variant="outline"
            uppercase={false}
            fullWidth
            className={viewAllClass}
          >
            {viewAllLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default InsightsSection;
