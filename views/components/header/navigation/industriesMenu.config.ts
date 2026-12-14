import { images } from "@/values/images";

/**
 * Case study shown on the right of the industries menu.
 * `placeholder` marks stand-in content until this comes from the CMS.
 * Omit `caseStudy` on an industry to use the generic fallback card.
 */
export type IndustryCaseStudy = {
  title: string;
  image: string;
  href: string;
  logo?: string;
  logoAlt?: string;
  placeholder?: boolean;
};

export type Industry = {
  slug: string;
  label: string;
  icon: string;
  href: string;
  caseStudy?: IndustryCaseStudy;
};

export type IndustryCard = IndustryCaseStudy & {
  industry: string;
};

const FALLBACK_IMAGE = "/images/hero-main.jpeg";

function placeholder(
  title: string,
  image: string,
  slug: string,
  logo?: string,
  logoAlt?: string
): IndustryCaseStudy {
  return {
    title,
    image,
    logo,
    logoAlt,
    href: `/case-studies?industry=${slug}`,
    placeholder: true,
  };
}

/** Column order: left column top to bottom, then the right column. */
export const INDUSTRIES: Industry[] = [
  {
    slug: "fintech",
    label: "Fintech",
    icon: images.menuFintech,
    href: "/industries/fintech-bfsi",
    caseStudy: {
      title: "How we scaled Paper.id's fintech platform for growth.",
      image: "/images/paper.png",
      logo: "/images/client-logos/Paper-logo.svg",
      logoAlt: "Paper.id",
      href: "/insights/case-study/how-shuru-scaled-paperids-fintech-platform",
    },
  },
  {
    slug: "supply-chain-logistics",
    label: "Supply Chain & Logistics",
    icon: images.menuSupplyChainLogistics,
    href: "/industries/logistics-supply-chain",
    caseStudy: placeholder(
      "Explore our work in Supply Chain & Logistics",
      "/images/gfp.png",
      "supply-chain-logistics"
    ),
  },
  {
    slug: "real-estate",
    label: "Real Estate",
    icon: images.menuRealEstate,
    href: "/industries/real-estate",
    caseStudy: placeholder(
      "Explore our work in Real Estate",
      "/images/equiti.png",
      "real-estate"
    ),
  },
  {
    slug: "agritech",
    label: "Agritech",
    icon: images.menuAgritech,
    href: "/industries/agritech",
    caseStudy: placeholder(
      "Explore our work in Agritech",
      "/images/edu-farmers.jpg",
      "agritech",
      "/images/client-logos/Agriaku.webp",
      "Agriaku"
    ),
  },
  {
    slug: "healthcare",
    label: "Healthcare",
    icon: images.menuHealthcare,
    href: "/industries/healthcare",
    caseStudy: placeholder(
      "Explore our work in Healthcare",
      "/images/halodoc.png",
      "healthcare",
      "/images/client-logos/Halodoc.webp",
      "Halodoc"
    ),
  },
  {
    slug: "on-demand",
    label: "On-Demand",
    icon: images.menuOnDemand,
    href: "/industries/on-demand-apps",
    caseStudy: placeholder(
      "Explore our work in On-Demand",
      "/images/gojek.png",
      "on-demand",
      "/images/client-logos/Gojek-logo.png",
      "Gojek"
    ),
  },
  {
    slug: "retail-ecommerce",
    label: "Retail & E-commerce",
    icon: images.menuRetailEcommerce,
    href: "/industries/retail-ecommerce",
    caseStudy: placeholder(
      "Explore our work in Retail & E-commerce",
      "/images/happyskin.png",
      "retail-ecommerce"
    ),
  },
];

export const INDUSTRY_MENU_ITEMS = INDUSTRIES.map(({ label, href }) => ({
  label,
  href,
}));

export function caseStudyFor(industry: Industry): IndustryCard {
  if (industry.caseStudy) {
    return { ...industry.caseStudy, industry: industry.label };
  }

  return {
    title: `Explore our work in ${industry.label}`,
    image: FALLBACK_IMAGE,
    href: `/case-studies?industry=${industry.slug}`,
    industry: industry.label,
    placeholder: true,
  };
}

export function industryImages(): string[] {
  return INDUSTRIES.flatMap((industry) => {
    const card = caseStudyFor(industry);
    return [card.image, card.logo].filter((src): src is string => Boolean(src));
  });
}
