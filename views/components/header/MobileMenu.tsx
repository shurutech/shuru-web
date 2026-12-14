"use client";

import Link from "next/link";
import { useState } from "react";
import { CaseStudyCard } from "./navigation/CaseStudyCard";
import { INDUSTRIES, caseStudyFor } from "./navigation/industriesMenu.config";
import { MenuItem } from "./navigation/MenuItem";
import { SERVICE_MENU_GROUPS } from "./navigation/servicesMenu.config";
import { Button } from "@/views/components/button/ButtonComponent";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { images } from "@/values/images";
import { Container } from "@/views/components/container/Container";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import {
  EMAIL_ADDRESS,
  isNavItemActive,
  isPathActive,
  LINKEDIN_URL,
  NAV_ITEMS,
} from "./nav";
const itemClass =
  "box-border flex w-full items-center justify-between border-0 bg-transparent px-0 py-4 text-left font-body no-underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-white";

type MobileMenuProps = {
  pathname: string;
  onNavigate: () => void;
};

export function MobileMenu({ pathname, onNavigate }: MobileMenuProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <nav
      id="mobile-navigation"
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex animate-menu-in flex-col overflow-y-auto border-t border-header-border bg-white lg:hidden"
    >
      <Container className="flex min-h-full flex-1 flex-col">
        <ul className="m-0 list-none p-0">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item, pathname);
            const panelId = `mobile-panel-${item.label.toLowerCase().replace(/\s+/g, "-")}`;
            const open = openSection === item.label;

            if (item.children?.length) {
              return (
                <li key={item.label} className="border-b border-header-border">
                  <Text
                    as="button"
                    variant="body-sm"
                    size={15}
                    weight="semibold"
                    color={active ? "teal" : "navy"}
                    uppercase={false}
                    rightIcon={
                      <SvgIcon
                        src={images.chevronDownDotted}
                        className={cn(
                          "h-[9px] w-[9px] transition-transform duration-200",
                          open && "rotate-180"
                        )}
                      />
                    }
                    className={itemClass}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenSection(open ? null : item.label)}
                  >
                    {item.label}
                  </Text>
                  {open ? (
                    <div id={panelId} className="flex flex-col gap-4 pb-4">
                      {item.label === "Services" ? (
                        SERVICE_MENU_GROUPS.map((group) => (
                          <div key={group.id}>
                            <Text
                              as="p"
                              variant="eyebrow"
                              weight="semibold"
                              color="slate"
                              uppercase
                              className="mb-3 font-body text-[11px] font-semibold leading-[11px] tracking-[1.32px] md:text-[11px] md:leading-[11px] lg:text-[11px] lg:leading-[11px]"
                            >
                              {group.title}
                            </Text>
                            <div className="flex flex-col gap-3">
                              {group.items.map((service) => (
                                <MenuItem
                                  key={service.href}
                                  item={service}
                                  onSelect={onNavigate}
                                />
                              ))}
                            </div>
                          </div>
                        ))
                      ) : item.label === "Industries" ? (
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-col gap-3">
                            {INDUSTRIES.map((industry) => (
                              <MenuItem
                                key={industry.href}
                                item={industry}
                                onSelect={onNavigate}
                              />
                            ))}
                          </div>
                          <CaseStudyCard
                            {...caseStudyFor(INDUSTRIES[0])}
                            onNavigate={onNavigate}
                            className="min-h-[320px]"
                          />
                        </div>
                      ) : (
                        item.children.map((child) => (
                          <Text
                            key={child.href}
                            as={Link}
                            href={child.href}
                            variant="body-sm"
                            weight="medium"
                            color={
                              isPathActive(child.href, pathname) ? "teal" : "navy"
                            }
                            uppercase={false}
                            className="box-border rounded-none py-2.5 pl-3 no-underline hover:text-teal focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                            aria-current={
                              isPathActive(child.href, pathname)
                                ? "page"
                                : undefined
                            }
                            onClick={onNavigate}
                          >
                            {child.label}
                          </Text>
                        ))
                      )}
                    </div>
                  ) : null}
                </li>
              );
            }

            return (
              <li key={item.label} className="border-b border-header-border">
                <Text
                  as={Link}
                  href={item.href}
                  variant="body-sm"
                  weight="semibold"
                  color={active ? "teal" : "navy"}
                  uppercase={false}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={itemClass}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  {item.label}
                </Text>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex flex-col gap-6 py-6">
          <div className="flex items-center gap-3">
            <Button
              variant="icon"
              size="sm"
              href={LINKEDIN_URL}
              aria-label="Shuru on LinkedIn"
            >
              <SvgIcon src={images.menuLinkedin} />
            </Button>
            <Button
              variant="icon"
              size="sm"
              href={`mailto:${EMAIL_ADDRESS}`}
              aria-label="Email Shuru"
            >
              <SvgIcon src={images.menuMail} />
            </Button>
          </div>
          <Button
            href="/contact-us"
            withArrow
            fullWidth
            className="h-auto px-[18px] py-[14px] tracking-[0.08em]"
            onClick={onNavigate}
          >
            Contact us
          </Button>
        </div>
      </Container>
    </nav>
  );
}
