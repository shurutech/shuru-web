import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  FlaskConical,
  Globe,
  Shield,
  ShieldCheck,
  User,
} from "lucide-react";
import { images } from "@/values/images";

export type InsideShuruPanelId = "who-we-are" | "how-we-work" | "join-us";

export type InsideShuruNavItem = {
  id: InsideShuruPanelId;
  number: string;
  label: string;
};

export type Leader = {
  name: string;
  role: string;
  photo: string;
  /** Profile URL. The LinkedIn icon is hidden while this is empty. */
  linkedin?: string;
  size: "large" | "small";
};

export type WorkPrinciple = {
  icon: LucideIcon;
  title: string;
  lead: string;
  detail: string;
};

export type Perk = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const INSIDE_SHURU_HEADING = "Inside Shuru";

export const insideShuruNav: InsideShuruNavItem[] = [
  { id: "who-we-are", number: "01", label: "Who we are" },
  { id: "how-we-work", number: "02", label: "How we work" },
  { id: "join-us", number: "03", label: "Join us" },
];

// TODO: add each leader's LinkedIn profile URL.
export const leaders: Leader[] = [
  {
    name: "Diwakar Kaushik",
    role: "CEO & Co-founder",
    photo: images.diwakar,
    size: "large",
  },
  {
    name: "Akashdeep Singh",
    role: "CTO & Co-founder",
    photo: images.akashdeep,
    size: "large",
  },
  {
    name: "Prabhakar Kaushik",
    role: "SVP, Growth & Marketing",
    photo: images.prabhakar,
    size: "small",
  },
  {
    name: "Mehakdeep Singh",
    role: "SVP & Head of AI",
    photo: images.mehakdeep,
    size: "small",
  },
  {
    name: "Aram Bhusal",
    role: "SVP, Technology",
    photo: images.aram,
    size: "small",
  },
];

export const whoWeAreCta = { label: "More about us", href: "/about-us" };

export const howWeWorkHeading =
  "Self-managed teams that own outcomes, not just tasks.";

export const workPrinciples: WorkPrinciple[] = [
  {
    icon: ShieldCheck,
    title: "High ownership",
    lead: "We take full responsibility for the outcomes we deliver.",
    detail:
      "Leaders stay involved at every stage and treat each engagement like their own product.",
  },
  {
    icon: BarChart3,
    title: "First principles",
    lead: "We solve problems by breaking them down to their core.",
    detail:
      "We pick people for mindset, communication and first-principles thinking, not just skills.",
  },
  {
    icon: User,
    title: "Design thinking",
    lead: "We put people at the heart of every solution.",
    detail: "We explore with empathy and prototype fast before we commit.",
  },
  {
    icon: FlaskConical,
    title: "Experimental mindset",
    lead: "We experiment quickly, learn fast and adapt.",
    detail:
      "AI is built into how we deliver, from automating operations to generative experiences.",
  },
];

export const howWeWorkCta = { label: "Life at Shuru", href: "/careers" };

// TODO: add a team photo to values/images.ts and set it here.
export const teamPhoto: { src: string | null; alt: string } = {
  src: null,
  alt: "The Shuru team",
};

export const joinUsQuote = {
  text: "The leadership team, including the CXOs, is approachable and genuinely cares about every team member.",
  attribution: "Product Engineer",
};

export const perks: Perk[] = [
  {
    icon: Globe,
    title: "Fully remote",
    text: "Five working days, from wherever you are.",
  },
  {
    icon: Shield,
    title: "Insurance",
    text: "Cover for you, for peace of mind.",
  },
  {
    icon: BookOpen,
    title: "Learn and grow",
    text: "Time and room to pick up new tech.",
  },
];

export const joinUsHighlight =
  "Work-life balance, continuous learning and an inclusive culture.";

export const joinUsCta = { label: "See open roles", href: "/careers" };
