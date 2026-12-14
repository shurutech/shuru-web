"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { MenuItem } from "./MenuItem";
import { SERVICE_MENU_GROUPS } from "./servicesMenu.config";

type ServicesMenuProps = {
  id: string;
  labelledBy: string;
  open: boolean;
  onClose: () => void;
};

export function ServicesMenu({
  id,
  labelledBy,
  open,
  onClose,
}: ServicesMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) return;
    const panel = panelRef.current;
    const trigger = document.getElementById(labelledBy);
    if (panel && trigger && panel.contains(document.activeElement)) {
      trigger.focus();
    }
  }, [open, labelledBy]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = [
      ...panelRef.current!.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]'),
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

    if (event.key === "Home") {
      items[0].focus();
      return;
    }
    if (event.key === "End") {
      items[items.length - 1].focus();
      return;
    }

    const index = current === -1 ? 0 : current;
    const next = nextKey
      ? items[(index + 1) % items.length]
      : items[(index - 1 + items.length) % items.length];
    next.focus();
  }

  return (
    <div
      ref={panelRef}
      id={id}
      role="menu"
      aria-labelledby={labelledBy}
      inert={!open}
      aria-hidden={!open}
      onKeyDown={onKeyDown}
      className={cn(
        "absolute left-0 top-full z-50 w-[min(840px,calc(100vw-2rem))] pt-3",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div
        className={cn(
          "border border-solid border-menu-border bg-white px-7 pb-5 pt-7 shadow-menu",
          "origin-top transition duration-150 ease-out",
          open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        )}
      >
        <div className="flex items-stretch gap-8">
          {SERVICE_MENU_GROUPS.map((group, index) => (
            <div key={group.id} className="contents">
              {index > 0 ? (
                <div
                  aria-hidden="true"
                  className="w-px self-stretch bg-menu-border"
                />
              ) : null}
              <section
                role="group"
                aria-labelledby={`${id}-${group.id}-heading`}
                className={cn(group.layout === "stack" ? "w-[250px] shrink-0" : "min-w-0 flex-1")}
              >
                <Text
                  as="p"
                  id={`${id}-${group.id}-heading`}
                  variant="eyebrow"
                  weight="semibold"
                  color="slate"
                  uppercase
                  className="mb-4 font-body text-[11px] font-semibold leading-[11px] tracking-[1.32px] md:text-[11px] md:leading-[11px] lg:text-[11px] lg:leading-[11px]"
                >
                  {group.title}
                </Text>
                <div
                  className={cn(
                    group.layout === "grid"
                      ? "grid grid-flow-col grid-rows-4 gap-x-8 gap-y-4"
                      : "flex flex-col gap-y-4"
                  )}
                >
                  {group.items.map((item) => (
                    <MenuItem
                      key={item.href}
                      item={item}
                      menuItem
                      onSelect={onClose}
                    />
                  ))}
                </div>
              </section>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
