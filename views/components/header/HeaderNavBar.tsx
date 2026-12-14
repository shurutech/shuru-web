"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/views/components/button/ButtonComponent";
import { Container } from "@/views/components/container/Container";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { Image } from "@/views/components/image/ImageComponent";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";
import { images } from "@/values/images";
import { MobileMenu } from "./MobileMenu";
import {
  EMAIL_ADDRESS,
  isNavItemActive,
  isPathActive,
  LINKEDIN_URL,
  LOGO_SRC,
  NAV_ITEMS,
  type NavItem,
} from "./nav";
import { IndustriesMenu } from "./navigation/IndustriesMenu";
import { ServicesMenu } from "./navigation/ServicesMenu";
const linkClass =
  "rounded-none no-underline underline-offset-4 decoration-dotted decoration-teal hover:underline focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function menuId(label: string) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

export default function HeaderNavBar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuWasOpen = useRef(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setMobileOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (menuWasOpen.current && !mobileOpen) {
      menuButtonRef.current?.focus();
    }
    menuWasOpen.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      setMobileOpen(false);
    }

    function onPointer(event: MouseEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b border-header-border bg-white",
        scrolled && "shadow-header"
      )}
    >
      <Container className="flex h-[72px] items-center">
        <Link
          href="/"
          className="shrink-0 rounded-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          aria-label="Shuru home"
        >
          <Image
            src={LOGO_SRC}
            alt=""
            width={120}
            height={24}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav
          aria-label="Main"
          className="ml-6 hidden min-w-0 flex-1 items-center gap-5 xl:ml-10 xl:gap-8 lg:flex"
        >
          {NAV_ITEMS.map((item) =>
            item.children?.length ? (
              <DesktopMenu
                key={item.label}
                item={item}
                pathname={pathname}
                open={openMenu === item.label}
                onOpen={() => setOpenMenu(item.label)}
                onClose={() =>
                  setOpenMenu((current) =>
                    current === item.label ? null : current
                  )
                }
                onToggle={() =>
                  setOpenMenu((current) =>
                    current === item.label ? null : item.label
                  )
                }
              />
            ) : (
              <Text
                key={item.label}
                as={Link}
                href={item.href}
                variant="body-sm"
                weight="semibold"
                color={"navy"}
                uppercase={false}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={cn(
                  linkClass,
                  "whitespace-nowrap",
                  isNavItemActive(item, pathname) && "underline"
                )}
                aria-current={
                  isNavItemActive(item, pathname) ? "page" : undefined
                }
              >
                {item.label}
              </Text>
            )
          )}

          <div className="ml-auto flex shrink-0 items-center gap-3">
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
            <Button href="/contact-us" withArrow variant="primary">
              Contact us
            </Button>
          </div>
        </nav>

        <Button
          ref={menuButtonRef}
          variant="icon"
          size="sm"
          className="ml-auto lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </Button>
      </Container>

      {mobileOpen ? (
        <MobileMenu
          pathname={pathname}
          onNavigate={() => setMobileOpen(false)}
        />
      ) : null}
    </header>
  );
}

function DesktopMenu({
  item,
  pathname,
  open,
  onOpen,
  onClose,
  onToggle,
}: {
  item: NavItem;
  pathname: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}) {
  const id = menuId(item.label);
  const active = isNavItemActive(item, pathname);
  const hovering = useRef(false);
  const openedAt = useRef(0);
  const closeTimer = useRef<number | null>(null);
  const isServices = item.label === "Services";
  const isIndustries = item.label === "Industries";
  const keepOpen = isServices || isIndustries;

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  function cancelClose() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }

  function openFromFocus() {
    openedAt.current = performance.now();
    cancelClose();
    onOpen();
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        hovering.current = true;
        onOpen();
      }}
      onMouseLeave={() => {
        hovering.current = false;
        if (!keepOpen) {
          onClose();
          return;
        }
        closeTimer.current = window.setTimeout(onClose, 150);
      }}
      onFocus={(event) => {
        const target = event.target as HTMLElement;
        if (target.matches(":focus-visible")) openFromFocus();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node))
          onClose();
      }}
    >
      <Text
        as="button"
        id={`nav-trigger-${id}`}
        variant="body-sm"
        size={15}
        weight="semibold"
        color={"navy"}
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
        className={cn(
          "cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 font-body underline-offset-4 decoration-dotted decoration-teal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy",
          active && "underline"
        )}
        aria-expanded={open}
        aria-controls={`nav-panel-${id}`}
        aria-haspopup="true"
        onClick={(event) => {
          const justFocused = performance.now() - openedAt.current < 400;
          if (event.detail > 0 && (justFocused || hovering.current)) {
            onOpen();
            return;
          }
          onToggle();
        }}
      >
        {item.label}
      </Text>
      {isServices ? (
        <ServicesMenu
          id={`nav-panel-${id}`}
          labelledBy={`nav-trigger-${id}`}
          open={open}
          onClose={onClose}
        />
      ) : isIndustries ? (
        <IndustriesMenu
          id={`nav-panel-${id}`}
          labelledBy={`nav-trigger-${id}`}
          open={open}
          onClose={onClose}
        />
      ) : open ? (
        <div
          id={`nav-panel-${id}`}
          aria-labelledby={`nav-trigger-${id}`}
          className="absolute left-0 top-full z-50 mt-3 max-h-[70vh] min-w-[280px] animate-dropdown-in overflow-y-auto border border-header-border bg-white py-2 shadow-card"
        >
          {item.children?.map((child) => {
            const childActive = isPathActive(child.href, pathname);
            return (
              <Text
                key={child.href}
                as={Link}
                href={child.href}
                variant="body-sm"
                weight="medium"
                color={childActive ? "teal" : "navy"}
                uppercase={false}
                className="box-border block whitespace-nowrap px-4 py-2.5 no-underline hover:bg-navy/5 hover:text-teal focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy"
                aria-current={childActive ? "page" : undefined}
                onClick={onClose}
              >
                {child.label}
              </Text>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
