import { BadgeCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/views/components/container/Container";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { Text } from "@/views/components/text/TextComponent";
import { strings } from "@/values/strings";
import { cn } from "@/views/lib/cn";
import {
  EXPLORE_LINKS,
  FOOTER_BADGES,
  FOOTER_LOCATIONS,
  FOOTER_LOGO_SRC,
  FOOTER_SOCIAL,
  FOOTER_TAGLINE,
  LEGAL_LINKS,
  SERVICE_LINKS,
  SERVICE_LINKS_A,
  SERVICE_LINKS_B,
  type FooterLink,
} from "./footer.config";

const headingClass =
  "mb-4 text-[11px] leading-[11px] tracking-[0.15em] text-footer-muted md:text-[11px] lg:text-[11px]";

function FooterHeading({ children }: { children: string }) {
  return (
    <Text as="h2" variant="eyebrow" className={headingClass}>
      {children}
    </Text>
  );
}

const linkClass =
  "group no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow";

const listClass = "m-0 flex list-none flex-col gap-4 p-0";

function FooterLinks({
  links,
  className,
}: {
  links: FooterLink[];
  className?: string;
}) {
  return (
    <ul className={cn(listClass, className)}>
      {links.map((link) => (
        <li key={link.href + link.label}>
          <Link href={link.href} className={linkClass}>
            <Text
              as="span"
              variant="body"
              size={15}
              weight="regular"
              className="font-normal not-italic leading-[18px] tracking-[0] text-white/90 transition-colors duration-200 group-hover:text-brand-yellow"
            >
              {link.label}
            </Text>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-x-0 border-b-0 border-t border-solid border-white/15 bg-footer-bg font-body text-white">
      <Container className="pb-8 pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:grid-cols-[35%_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          <div className="md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex rounded-none no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
              aria-label={strings.footer.homeAriaLabel}
            >
              <Image
                src={FOOTER_LOGO_SRC}
                alt={strings.footer.logoAlt}
                width={148}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <Text
              variant="body"
              size={15}
              className="mt-5 max-w-[260px] text-footer-muted"
            >
              {FOOTER_TAGLINE}
            </Text>
            <Text
              variant="caption"
              size={13}
              className="mt-3 block text-footer-muted"
            >
              {FOOTER_LOCATIONS}
            </Text>
            <div className="mt-6 flex items-center gap-4">
              {FOOTER_SOCIAL.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="text-footer-muted no-underline transition-colors duration-200 hover:text-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
                  >
                    <SvgIcon src={item.icon} />
                  </a>
                );
              })}
            </div>
            <ul className="m-0 mt-6 flex list-none flex-wrap gap-6 p-0">
              {FOOTER_BADGES.map((badge) => {
                const Icon = badge.icon === "shield" ? ShieldCheck : BadgeCheck;
                return (
                  <li key={badge.label} className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-solid border-white/40 text-footer-muted">
                      <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
                    </span>
                    <Text
                      as="span"
                      variant="caption"
                      size={13}
                      weight="semibold"
                      color="white"
                      className="leading-none"
                    >
                      {badge.label}
                    </Text>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label={strings.footer.explore}>
            <FooterHeading>{strings.footer.explore}</FooterHeading>
            <FooterLinks links={EXPLORE_LINKS} />
          </nav>

          <nav
            aria-label={strings.footer.services}
            className="md:col-span-2 lg:col-span-2"
          >
            <div className="md:hidden">
              <FooterHeading>{strings.footer.services}</FooterHeading>
              <FooterLinks links={SERVICE_LINKS} />
            </div>
            <div className="hidden md:grid md:grid-cols-2 md:gap-8">
              <div>
                <FooterHeading>{strings.footer.services}</FooterHeading>
                <FooterLinks links={SERVICE_LINKS_A} />
              </div>
              <div className="pt-[27px]">
                <FooterLinks links={SERVICE_LINKS_B} />
              </div>
            </div>
          </nav>
        </div>

        <div className="mt-16 border-x-0 border-b-0 border-t border-solid border-white/10 pt-6">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <Text
              variant="caption"
              size={13}
              weight="regular"
              className="block font-normal not-italic leading-[15.6px] tracking-[0] text-footer-copy"
            >
              {strings.footer.copyrightLead} {year}.{" "}
              {strings.footer.allRightsReserved}
            </Text>
            <nav aria-label={strings.footer.legal} className="flex gap-6">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-body text-[13px] text-footer-muted no-underline transition-colors duration-200 hover:text-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-yellow"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}
