export type Service = {
  metadata: {
    title: string;
    description: string;
  };
  landing: Landing;
  service_description?: ServiceDescription;
  service_section: {
    title: string;
    description?: string;
    data: ServiceSection[];
  };
  data_points?: DataPoints;
  solutions?: {
    title: string;
    subtitle: string;
    cards: IconCard[];
  };
  metrics?: Metric[];
  our_portfolio?: {
    title: string;
    subtitle?: string;
    data?: OurPortfolio[]; // Optional - now fetched from Strapi via PortfolioSection component
  };
  portfolio?: {
    title: string;
    subtitle?: string;
    cards: IconCard[];
  };
  benefit_section?: BenefitSection;
  industry?: Industry;
  tech_stack?: TechStack;
  whyUs?: {
    heading: string;
    subtitle?: string;
    items: Item[];
  };
  our_approach?: OurApproach;
  why_choose_us?: WhyChooseUs;
  faqs: {
    title: string;
    subtitle?: string;
    items: { q: string; a: string }[];
  };
  fixed_grid?: FixedGrid;
  testimonials?: Testimonial[];
  join_us: JoinUs;
  cta?: JoinUs;
  business_benefits?: {
    title: string;
    subtitle?: string;
    cards: IndustryCard[];
  };
  ways_of_engagement?: WaysOfEngagement;
  target_audience?: {
    title: string;
    subtitle?: string;
    cards: IndustryCard[];
  };
  industries?: { title: string; subtitle: string; items: SwiperItem[] };
  security_compliance?: {
    title: string;
    subtitle: string;
    categories: SecurityComplianceCategory[];
  };
};

export type WaysOfEngagement = {
  title: string;
  cards: WayOfEngagementCard[];
};

export type WayOfEngagementCard = {
  header: string;
  body: string;
  btnRoute?: string;
  icon?: React.ElementType;
  iconSvg?: string;
};

export type SecurityComplianceCategory = {
  label: string;
  description: string;
  items: string[];
};

type Item = {
  title: string;
  blurb: string;
  icon: React.ReactNode;
};

export type SwiperItem = {
  id: string | number;
  title: string;
  body?: string;
  iconSvg?: string | React.ReactNode;
  image?: string;
  bullets?: string[];
};

export type Landing = {
  title: string;
  subtitle: string;
  cta: Cta;
  bg: Bg;
};

export type IndustryCard = {
  label: string;
  description?: string;
  image: string;
};

export type IconCard = {
  label: string;
  description: string;
  image?: string;
  iconSvg?: string;
};

export type Cta = {
  route: string;
  text: string;
};

export type Bg = {
  type: "img" | "color";
  text: string;
};

export type ServiceDescription = {
  title: string;
  body: string;
  subtitle: string;
  bgType: string;
};

export type ServiceSection = {
  label: string;
  description: string;
  iconSvg?: string;
  iconSvgPath?: string;
};

export type DataPoints = {
  title: string;
  subtitle: string;
  desc: string;
  bars: Bar[];
  img: string;
};

export type Bar = {
  text: string;
  fill_value: string;
};

export type Metric = {
  number: number;
  postfix: string;
  title: string;
};

export type OurPortfolio = {
  imgUrl: string;
  route: string;
  subtitle: string;
  title: string;
};

export type BenefitSection = {
  img: string;
  data: Daum[];
};

export type Daum = {
  subtitle: string;
  title: string;
};

export type Industry = {
  title: string;
  subtitle: string;
  body: string;
  cards: Card[];
};

export type Card = {
  id: number;
  image?: string;
  title: string;
  subtext: string;
  iconSvg?: string;
};

export type TechStack = {
  grid_title: string;
  stack_data: StackDaum[];
};

export type StackDaum = {
  name: string;
  data: Daum2[];
};

export type Daum2 = {
  iconSvg: string;
  title: string;
};

export type OurApproach = {
  title: string;
  subtitle: string;
  cards: Card[];
};

export type Card2 = {
  iconSvg?: string;
  header: string;
  body: string;
};

export type WhyChooseUs = {
  title: string;
  desc: string;
  img: string;
  list: string[];
};

export type FixedGrid = {
  title: string;
  subtitle: string;
  cards: {
    header: string;
    body: string;
    iconSvg?: string;
  }[];
};

export type Testimonial = {
  desc: string;
  name: string;
  designation: string;
  company_name: string;
};

export type JoinUs = {
  title: string;
  cta: Cta2;
};

export type Cta2 = {
  action: string;
  text: string;
};

// ---------------------------------------------------------------------------------
// COUNTRY CODE TYPE
// ---------------------------------------------------------------------------------

export type countryData = {
  success: number;
  data: Array<{
    name: string;
    code: string;
    callingCode: string;
  }>;
};
