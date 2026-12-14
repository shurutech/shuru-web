import { INDUSTRY_MENU_ITEMS } from "./navigation/industriesMenu.config";
import { SERVICE_MENU_ITEMS } from "./navigation/servicesMenu.config";
import { images } from "@/values/images";

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
  external?: boolean;
};

/** Swap for /logo.svg when that file is added to /public. */
export const LOGO_SRC = images.shurutechLogoBlack;

export const LINKEDIN_URL = "https://www.linkedin.com/company/shurutech";
export const EMAIL_ADDRESS = "hello@shurutech.com";

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: SERVICE_MENU_ITEMS.map((item) => ({
      label: item.label,
      href: item.href,
    })),
  },
  {
    label: "Industries",
    href: "/industries",
    children: INDUSTRY_MENU_ITEMS,
  },
  { label: "About Us", href: "/about-us" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Shuru Labs", href: "https://shurutech.ai", external: true },
];

export function isNavItemActive(item: NavItem, pathname: string) {
  if (item.children?.some((child) => isPathActive(child.href, pathname))) {
    return true;
  }
  if (item.external) return false;
  return isPathActive(item.href, pathname);
}

export function isPathActive(href: string, pathname: string) {
  if (!href || href === "#" || href.startsWith("http")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
