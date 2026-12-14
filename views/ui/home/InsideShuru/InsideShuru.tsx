"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { Container } from "@/views/components/container/Container";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { images } from "@/values/images";
import {
  INSIDE_SHURU_HEADING,
  insideShuruNav,
  type InsideShuruPanelId,
} from "./data";
import { HowWeWorkPanel } from "./HowWeWorkPanel";
import { JoinUsPanel } from "./JoinUsPanel";
import { PanelHeader } from "./PanelHeader";
import { WhoWeArePanel } from "./WhoWeArePanel";

/** A panel is active once its top crosses this fraction of the viewport height. */
const ACTIVE_LINE = 0.4;
/** Share of a panel's height over which it fades out as the next one fades in. */
const HANDOFF = 0.2;
/** How far the incoming panel rises while it fades in. */
const ENTER_OFFSET_PX = 24;

const PANELS: Record<
  InsideShuruPanelId,
  ComponentType<{ revealed: boolean }>
> = {
  "who-we-are": WhoWeArePanel,
  "how-we-work": HowWeWorkPanel,
  "join-us": JoinUsPanel,
};

const SECTION_ID = "inside-shuru";
const panelDomId = (id: InsideShuruPanelId) => `${SECTION_ID}-${id}`;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function InsideShuru() {
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    insideShuruNav.map(() => false)
  );

  // Staggered children: reveal each panel once, as it comes into view.
  useEffect(() => {
    const nodes = panelRefs.current.filter(
      (node): node is HTMLElement => node !== null
    );

    if (prefersReducedMotion()) {
      setRevealed(insideShuruNav.map(() => true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          setRevealed((prev) =>
            prev[index] ? prev : prev.map((value, i) => value || i === index)
          );
          observer.unobserve(entry.target);
        }
      },
      // Fires once a panel's top passes 60% of the viewport, a little before it turns active.
      { rootMargin: "0px 0px -40% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Active panel and the scroll-scrubbed crossfade between panels.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const nodes = panelRefs.current;
      const line = window.innerHeight * ACTIVE_LINE;

      let next = 0;
      nodes.forEach((node, index) => {
        if (node && node.getBoundingClientRect().top <= line) next = index;
      });
      setActive((prev) => (prev === next ? prev : next));

      const scrub = desktop.matches && !reduced.matches;
      nodes.forEach((node, index) => {
        if (!node) return;
        if (!scrub) {
          node.style.opacity = "";
          node.style.transform = "";
          return;
        }

        const rect = node.getBoundingClientRect();

        // Leaving: fade 1 → 0 over the last 20% of the panel as it passes the line.
        let exit = 0;
        if (index < nodes.length - 1) {
          const span = rect.height * HANDOFF;
          exit = clamp01((line - (rect.bottom - span)) / span);
        }

        // Entering: fade 0 → 1 and rise over the same stretch of scroll.
        let enter = 1;
        if (index > 0) {
          const prevHeight = nodes[index - 1]?.offsetHeight ?? rect.height;
          const span = prevHeight * HANDOFF;
          enter = clamp01((line + span - rect.top) / span);
        }

        node.style.opacity = String(Math.min(enter, 1 - exit));
        node.style.transform = `translate3d(0, ${(1 - enter) * ENTER_OFFSET_PX}px, 0)`;
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktop.addEventListener("change", schedule);
    reduced.addEventListener("change", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  const goTo = (index: number) => {
    panelRefs.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id={SECTION_ID}
      aria-labelledby={`${SECTION_ID}-heading`}
      className="bg-white"
    >
      <Container className="max-w-[1200px] py-16 sm:py-20 lg:py-[120px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[35fr_65fr] lg:gap-16">
          {/* Left column: pinned below the 72px header for the whole section. */}
          <div className="lg:sticky lg:top-[112px] lg:self-start">
            <Text
              as="h2"
              id={`${SECTION_ID}-heading`}
              variant="display"
              balance={false}
              className="text-[40px] leading-[1.05] sm:text-[56px] md:text-[56px] lg:text-[56px] lg:leading-[1.05]"
            >
              {INSIDE_SHURU_HEADING}
            </Text>

            <nav
              aria-label={INSIDE_SHURU_HEADING}
              className="mt-10 hidden lg:block"
            >
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {insideShuruNav.map((item, index) => {
                  const isActive = index === active;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => goTo(index)}
                        aria-current={isActive ? "true" : undefined}
                        aria-controls={panelDomId(item.id)}
                        className="flex w-full cursor-pointer items-center gap-4 border-0 bg-transparent py-3 pr-2 text-left font-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                      >
                        <Text as="span" variant="index" className="w-6">
                          {item.number}
                        </Text>
                        <Text
                          as="span"
                          variant="h5"
                          size={22}
                          weight={isActive ? "bold" : "semibold"}
                          balance={false}
                          className={cn(
                            "leading-[1.2] transition-colors duration-[250ms] ease-out motion-reduce:transition-none",
                            isActive
                              ? "text-navy"
                              : "text-navy/40 hover:text-navy/70"
                          )}
                        >
                          {item.label}
                        </Text>
                        <SvgIcon
                          src={images.rightArrowDotted}
                          className={cn(
                            "ml-auto h-4 w-4 text-teal transition-[opacity,transform] duration-[250ms] ease-out motion-reduce:transform-none motion-reduce:transition-none",
                            isActive
                              ? "translate-x-0 opacity-100"
                              : "-translate-x-2 opacity-0"
                          )}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Right column: panels in normal flow, scrolling past the pinned column. */}
          <div className="flex min-w-0 flex-col gap-20 lg:gap-0">
            {insideShuruNav.map((item, index) => {
              const Panel = PANELS[item.id];
              const headingId = `${panelDomId(item.id)}-heading`;
              return (
                <article
                  key={item.id}
                  id={panelDomId(item.id)}
                  data-index={index}
                  aria-labelledby={headingId}
                  ref={(node) => {
                    panelRefs.current[index] = node;
                  }}
                  className="scroll-mt-[88px] will-change-[opacity,transform] lg:scroll-mt-[112px] lg:pb-[120px] lg:last:pb-0"
                >
                  <PanelHeader item={item} headingId={headingId} />
                  <Panel revealed={revealed[index] ?? false} />
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default InsideShuru;
