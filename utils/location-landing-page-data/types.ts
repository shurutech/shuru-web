import { ServiceSection } from "../types";

export type CTA = {
  route?: string;
  text: string;
  action?: "email" | "route";
};

export type Card = {
  id: number;
  image?: string;
  title: string;
  subtext: string;
  iconSvg?: string;
};

export type OurApproach = {
  title: string;
  subtitle: string;
  cards: Card[];
};

export type Bg = {
  type: "img" | "video" | "color";
  text: string;
};

export type Landing = {
  title: string; // can include <br />
  subtitle: string;
  bg: Bg;
};

export type IconCard = {
  label: string;
  description: string;
  iconSvg?: string;
};

export type WayOfEngagementCard = {
  header: string;
  body: string;
  btnRoute?: string;
  icon?: React.ElementType;
  iconSvg?: string;
};

export type WaysOfEngagement = {
  title: string;
  cards: WayOfEngagementCard[];
};

export type Metric = {
  number: number;
  postfix: string;
  title: string;
};

export type Bar = {
  text: string;
  fill_value: string; // "70%"
};

export type DataPoints = {
  title: string;
  subtitle?: string;
  desc: string;
  bars: Bar[];
  img?: string;
};

export type ImageCard = {
  id: number;
  title: string;
  image: string;
  subtext?: string;
};

export type IndustryCard = {
  label: string;
  description?: string;
  image?: string;
};

export type LocationLandingData = {
  slug: string;

  metadata: {
    title: string;
    description: string;
  };

  landing: Landing;

  service_section: {
    title: string;
    data: ServiceSection[];
  };

  cta_block_1: {
    title: string;
    email: string;
  };

  data_points?: DataPoints;

  cta_block_2: {
    title: string;
    email: string;
  };

  our_benefits?: {
    title: string;
    cards: IndustryCard[];
  };

  who_we_work_with?: {
    title: string;
    subtitle?: string;
    cards: IndustryCard[];
  };

  engagement_models: {
    title: string;
    cards: IconCard[];
  };

  ways_of_engagement: WaysOfEngagement;

  faqs: {
    title: string;
    subtitle?: string;
    items: { q: string; a: string }[];
  };

  whyUs: {
    heading: string;
    items: Item[];
  };

  metrics?: Metric[];
  our_process: { title: string; subtitle: string; items: SwiperItem[] };
  tech_deployed?: OurApproach;
};

// Dynamic swiper item type for landing/testing components
export type SwiperItem = {
  id: string | number;
  title: string;
  body?: string;
  iconSvg?: string;
  image?: string;
  bullets?: string[];
};

type Item = {
  title: string;
  blurb: string;
  icon: React.ReactNode;
};
