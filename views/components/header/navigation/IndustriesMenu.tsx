"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { CaseStudyCard } from "./CaseStudyCard";
import { MenuItem } from "./MenuItem";
import {
  INDUSTRIES,
  caseStudyFor,
  industryImages,
  type Industry,
} from "./industriesMenu.config";

type IndustriesMenuProps = {
  id: string;
  labelledBy: string;
  open: boolean;
  onClose: () => void;
};

const HEADING_CLASS =
  "mb-4 font-body text-[11px] font-semibold leading-[11px] tracking-[1.32px] md:text-[11px] md:leading-[11px] lg:text-[11px] lg:leading-[11px]";

export function IndustriesMenu({
  id,
  labelledBy,
  open,
  onClose,
}: IndustriesMenuProps) {
  const [selectedSlug, setSelectedSlug] = useState(INDUSTRIES[0].slug);
  const [prevOpen, setPrevOpen] = useState(open);
  const [shown, setShown] = useState<Industry>(INDUSTRIES[0]);
  const [visible, setVisible] = useState(true);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setSelectedSlug(INDUSTRIES[0].slug);
      setShown(INDUSTRIES[0]);
      setVisible(true);
    }
  }

  const selected =
    INDUSTRIES.find((industry) => industry.slug === selectedSlug) ??
    INDUSTRIES[0];

  useEffect(() => {
    if (!open) return;
    for (const src of industryImages()) {
      const image = new window.Image();
      image.src = src;
    }
  }, [open]);

  useEffect(() => {
    if (selected.slug === shown.slug) return;
    setVisible(false);
    const timer = window.setTimeout(() => {
      setShown(selected);
      setVisible(true);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [selected, shown.slug]);

  useEffect(() => {
    if (open) return;
    const panel = document.getElementById(id);
    const trigger = document.getElementById(labelledBy);
    if (panel && trigger && panel.contains(document.activeElement)) {
      trigger.focus();
    }
  }, [open, id, labelledBy]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = [
      ...document
        .getElementById(id)!
        .querySelectorAll<HTMLAnchorElement>('[role="menuitem"]'),
    ];
    const current = items.indexOf(document.activeElement as HTMLAnchorElement);

    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      document.getElementById(labelledBy)?.focus();
      return;
    }

    const nextKey = event.key === "ArrowDown" || event.key === "ArrowRight";
    const prevKey = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!nextKey && !prevKey && event.key !== "Home" && event.key !== "End") {
      return;
    }

    event.preventDefault();
    if (items.length === 0) return;

    if (event.key === "Home" || (current === -1 && nextKey)) {
      items[0].focus();
      return;
    }
    if (event.key === "End" || (current === -1 && prevKey)) {
      items[items.length - 1].focus();
      return;
    }

    const next = nextKey
      ? items[(current + 1) % items.length]
      : items[(current - 1 + items.length) % items.length];
    next.focus();
  }

  const card = caseStudyFor(shown);

  return (
    <div
      id={id}
      role="menu"
      aria-labelledby={labelledBy}
      inert={!open}
      aria-hidden={!open}
      onKeyDown={onKeyDown}
      className={cn(
        "absolute left-0 top-full z-50 w-[min(820px,calc(100vw-2rem))] pt-3",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div
        className={cn(
          "relative box-border h-[322px] border border-solid border-menu-border bg-white px-7 pt-7 shadow-menu",
          "origin-top transition duration-150 ease-out",
          open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        )}
      >
        <div className="flex items-stretch gap-8">
          <section
            role="group"
            aria-labelledby={`${id}-heading`}
            className="w-[477px] max-w-[calc(100%-280px)] shrink-0"
          >
            <Text
              as="p"
              id={`${id}-heading`}
              variant="eyebrow"
              weight="semibold"
              color="slate"
              uppercase
              className={HEADING_CLASS}
            >
              Industries
            </Text>
            <div className="grid grid-flow-col grid-rows-4 gap-x-8 gap-y-4">
              {INDUSTRIES.map((industry) => (
                <MenuItem
                  key={industry.href}
                  item={industry}
                  menuItem
                  active={industry.slug === selected.slug}
                  onActivate={() => setSelectedSlug(industry.slug)}
                  onSelect={onClose}
                />
              ))}
            </div>
          </section>
          <div className="absolute left-[537px] top-[21px] h-[280px] w-[260px] rotate-0 bg-brand-navy opacity-100">
            <div
              aria-live="polite"
              className={cn(
                "h-full transition-opacity duration-150",
                visible ? "opacity-100" : "opacity-0"
              )}
            >
              <CaseStudyCard
                title={card.title}
                image={card.image}
                href={card.href}
                industry={card.industry}
                logo={card.logo}
                logoAlt={card.logoAlt}
                className="h-full min-h-0"
                onNavigate={onClose}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
