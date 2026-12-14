import { TechStack } from "../types";

export type CTA = {
  route?: string;
  text: string;
  action?: "email" | "route";
};

export type Bg = {
  type: "img" | "video" | "color";
  text: string;
};

export type Landing = {
  title: string; // can include <br />
  subtitle: string;
  cta: { route: string; text: string };
  bg: Bg;
};

export type InfoBlock = {
  title: string;
  subtitle?: string;
  body: string;
  bgType?: "dark" | "light";
};

export type IconCard = {
  label: string;
  description: string;
  iconSvg?: string;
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
  image: string;
};

export type Industry = {
  slug: string;

  metadata: {
    title: string;
    description: string;
  };

  landing: Landing;

  // C2
  intro: InfoBlock;

  // C3
  offerings: {
    title: string;
    description?: string;
    data: IconCard[];
  };

  // C4
  cta_block_1: {
    title: string;
    email: string;
  };

  // C5
  data_points?: DataPoints;

  // C6
  ai_solutions: {
    title: string;
    subtitle: string;
    cards: IconCard[];
  };

  // C7
  cta_block_2: {
    title: string;
    email: string;
  };

  // C8
  tech_used?: {
    title: string;
    cards: IconCard[];
  };

  who_we_serve?: {
    title: string;
    subtitle?: string;
    cards: IndustryCard[];
  };

  who_we_work_with?: {
    title: string;
    subtitle?: string;
    cards: IndustryCard[];
  };

  tech_stack?: TechStack;

  // C9
  engagement_models: {
    title: string;
    subtitle: string;
    cards: IconCard[];
  };

  // C10
  why_choose_us: {
    title: string;
    desc: string;
    img: string;
    list: string[];
  };

  // C11
  faqs: {
    title: string;
    subtitle?: string;
    items: { q: string; a: string }[];
  };

  // optional
  metrics?: Metric[];
  insights_title?: string; // shown above your BlogSection
};
