import { images } from "@/values/images";
import { strings } from "@/values/strings";

export type FooterLink = {
  label: string;
  href: string;
};

const copy = strings.footer;

export const FOOTER_TAGLINE = copy.tagline;

export const FOOTER_LOCATIONS = copy.locations;

export const FOOTER_EMAIL = "hello@shurutech.com";

export const FOOTER_SOCIAL = [
  {
    label: copy.linkedInAriaLabel,
    href: "https://www.linkedin.com/company/shurutech",
    icon: images.menuLinkedin,
  },
  {
    label: copy.emailAriaLabel,
    href: "mailto:hello@shurutech.com",
    icon: images.menuMail,
  },
] as const;

export const FOOTER_BADGES = [
  { label: copy.isoBadge, icon: "shield" },
  { label: copy.socBadge, icon: "badge" },
] as const;

/** Falls back to the white lockup until /logo-white.svg is added. */
export const FOOTER_LOGO_SRC = "/images/shuru-logo-white.png";

export const EXPLORE_LINKS: FooterLink[] = [
  { label: copy.home, href: "/" },
  { label: copy.work, href: "/work" },
  { label: copy.aboutUs, href: "/about-us" },
  { label: copy.contactUs, href: "/contact-us" },
  { label: copy.careers, href: "/careers" },
  { label: copy.insights, href: "/insights" },
];

export const SERVICE_LINKS_A: FooterLink[] = [
  { label: copy.aiAutomation, href: "/services/ai-and-automation" },
  { label: copy.cloudDevops, href: "/services/cloud-and-devops" },
  {
    label: copy.dataAnalytics,
    href: "/services/data-analytics-and-visualisation",
  },
  {
    label: copy.engineeringTeamExtension,
    href: "/services/engineering-team-extension",
  },
  { label: copy.technologyConsulting, href: "/services/tech-consulting" },
  {
    label: copy.hireForwardDeployedEngineers,
    href: "/services/hire-forward-deployed-engineers",
  },
];

export const SERVICE_LINKS_B: FooterLink[] = [
  {
    label: copy.apiDevelopment,
    href: "/services/api-development-integration",
  },
  {
    label: copy.customSoftware,
    href: "/services/custom-software-development",
  },
  { label: copy.dataEngineering, href: "/services/data-engineering" },
  {
    label: copy.productEngineering,
    href: "/services/product-engineering",
  },
  { label: copy.itStaffAugmentation, href: "/services/it-staff-augmentation" },
];

export const SERVICE_LINKS: FooterLink[] = [
  ...SERVICE_LINKS_A,
  ...SERVICE_LINKS_B,
];

export const LEGAL_LINKS: FooterLink[] = [
  { label: copy.privacyPolicy, href: "/terms" },
  { label: copy.termsOfUse, href: "/terms" },
];
