import { images } from "@/values/images";

export type ServiceMenuItem = {
  label: string;
  href: string;
  icon: string;
};

export type ServiceMenuGroup = {
  id: string;
  title: string;
  /** Grid fills the left column first, then the right column. */
  layout: "grid" | "stack";
  items: ServiceMenuItem[];
};

export const ENGINEERING_SERVICES: ServiceMenuItem[] = [
  {
    label: "AI & Automation services",
    href: "/services/ai-and-automation",
    icon: images.menuAiAutomation,
  },
  {
    label: "Cloud & DevOps",
    href: "/services/cloud-and-devops",
    icon: images.menuCloudDevops,
  },
  {
    label: "Data Analytics & Visualization",
    href: "/services/data-analytics-and-visualisation",
    icon: images.menuDataAnalyticsVisualization,
  },
  {
    label: "Product Engineering Services",
    href: "/services/product-engineering",
    icon: images.menuProductEngineeringServices,
  },
  {
    label: "API Development & Integration",
    href: "/services/api-development-integration",
    icon: images.menuApiDevelopmentIntegration,
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
    icon: images.menuCustomSoftwareDevelopment,
  },
  {
    label: "Data Engineering",
    href: "/services/data-engineering",
    icon: images.menuDataEngineering,
  },
  {
    label: "Technology Consulting",
    href: "/services/tech-consulting",
    icon: images.menuTechnologyConsulting,
  },
];

export const TEAM_SERVICES: ServiceMenuItem[] = [
  {
    label: "Engineering Team Extension",
    href: "/services/engineering-team-extension",
    icon: images.menuEngineeringTeamExtension,
  },
  {
    label: "IT Staff Augmentation",
    href: "/services/it-staff-augmentation",
    icon: images.menuItStaffAugmentation,
  },
  {
    label: "Hire Forward Deployed Engineers",
    href: "/services/hire-forward-deployed-engineers",
    icon: images.menuHireForwardDeployedEngineers,
  },
];

export const SERVICE_MENU_GROUPS: ServiceMenuGroup[] = [
  {
    id: "engineering",
    title: "Engineering Services",
    layout: "grid",
    items: ENGINEERING_SERVICES,
  },
  {
    id: "team",
    title: "Team Services",
    layout: "stack",
    items: TEAM_SERVICES,
  },
];

export const SERVICE_MENU_ITEMS: ServiceMenuItem[] = SERVICE_MENU_GROUPS.flatMap(
  (group) => group.items
);
