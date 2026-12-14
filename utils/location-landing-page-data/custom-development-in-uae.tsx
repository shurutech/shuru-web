import type { LocationLandingData } from "@/utils/location-landing-page-data/types";
import { INDUSTRY_ICONS } from "../icons-svg";
import {
  Crown,
  Award,
  Puzzle,
  BadgeCheck,
  Target,
  Bot,
  Users,
  Layers,
  LightbulbIcon,
} from "lucide-react";

export const customDevUAE: LocationLandingData = {
  slug: "custom-software-development-company-uae",

  metadata: {
    title: "Custom Software Development Company in UAE",
    description:
      "Hire a Custom software development company in UAE delivering scalable, secure, enterprise-grade solutions tailored for business growth, integration, and digital transformation.",
  },

  landing: {
    title: "Custom Software Development Company in UAE",
    subtitle:
      "We are a leading custom software development company in Dubai, UAE, offering software solutions to support your digital transformation and contribute to your long-term growth strategy. Our expertise in custom software development services enables us to build enterprise-grade applications tailored to your industry, target audience, and business model.",
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  data_points: {
    title: "Unlock Efficiency with Custom Software",
    subtitle:
      "Empowering startups, SMEs, and enterprises across Dubai with intelligent digital solutions.",
    desc: "Every business is different with its goals, challenges, and vision. Off-the-shelf software is built to cater to a generic category and not designed to specifically address your requirements. Custom software development services in Abu Dhabi, UAE gives you the flexibility to build tailored technology solutions aligned to your business needs, market trends, and user preferences. Hire software developers UAE who understand your growth strategy and build a scalable application with a robust architecture that doesn’t need rebuilding from scratch every time you grow.",
    bars: [
      { text: "40% higher user satisfaction", fill_value: "40%" },
      {
        text: "50% reduction in operational inefficiencies",
        fill_value: "50%",
      },
      { text: "30% faster task completion", fill_value: "30%" },
    ],
    img: "/images/ai.jpg",
  },

  service_section: {
    title: "Our Custom Software Development Services",
    data: [
      {
        label: "Custom Software Development Services",
        description:
          "Get our custom software development services in UAE to build high-performance applications that streamline workflows, improve inventory management, enhances use experience, and more. Our software solutions are focused on building 100% customized solutions as you envision.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hat-glasses-icon lucide-hat-glasses"><path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/></svg>`,
      },
      {
        label: "Enterprise Software Development Services",
        description:
          "Leverage our enterprise software development services UAE to build applications, platforms, and systems that are easily scalable, integrable, and accessible across departments, ensuring improved collaboration, data visualization, decision-making, and operational excellence.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box-icon lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
      },
      {
        label: "Software Product Development Services",
        description:
          "Turn your ideas into a viable, market-fit, and revenue-driven product with our software product development services. We offer end-to-end product engineering services in UAE, where we handle everything from product strategy to MVP development, UI/UX designing, deployment, and post-launch support.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
      },
      {
        label: "Custom CRM Development Services",
        description:
          "Manage customer relations more efficiently with our custom CRM development services in UAE. We will help you build advanced CRM software with intelligent features that offer valuable insights into your customer bahaviour enabling you to make better strategies to retain, engage, and convert them.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot-icon lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`,
      },
      {
        label: "Software Consulting Services",
        description:
          "Get strategic guidance from our CTO, COO, and highly acclaimed technology experts. Whether you’re planning a new software initiative or optimizing an existing system, we help you identify the right technologies, architecture, and implementation roadmap.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-circuit-icon lucide-brain-circuit"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/></svg>`,
      },
      {
        label: "ERP Software Development Services",
        description:
          "Manage all operations on a unified ERP platform. Our ERP software development services help you build a multi-functional platform with high-end features to seamlessly track and monitor all business operations, starting from finance, sales, HR, inventory, procurement, and other operations.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hat-glasses-icon lucide-hat-glasses"><path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/></svg>`,
      },
    ],
  },

  our_process: {
    title:
      "Empowering Leading Industries in UAE with Custom Software Built to Perform, Designed to Scale",
    subtitle:
      "Shuru offers a wide array of custom software development for enterprises in UAE across diverse industries. We have in-house engineers with hands-on experience in handling simple to complex projects, building intuitive products that have not only resolved business challenges but also brought tangible results like better user experience, high customer satisfaction, 10x growth, improved productivity, higher revenue, and faster time to market.",
    items: [
      {
        id: "Fintech",
        title: "Fintech",
        body: "We are experienced in building Fintech applications that are up to the standard of the UAE’s financial sector. Our custom Fintech software development solutions enhance transaction security, automate financial workflows, and improve real-time decision-making while maintaining regulatory alignment.",
        bullets: [
          "Digital banking & payment processing systems",
          "AI-powered fraud detection platforms",
          "Risk assessment & compliance management tools",
          "Financial reporting & analytics dashboards",
        ],
        iconSvg: INDUSTRY_ICONS.finance,
      },
      {
        id: "Healthcare",
        title: "Healthcare",
        body: "Shuru is a trusted partner for building agile and resilient healthcare software that automates administrative work, makes EHR easily accessible, simplifies insurance claim processes, streamlines patient follow-ups, enables remote patient monitoring, equips for faster diagnosis, and more.",
        bullets: [
          "Patient management & EMR/EHR systems",
          "Telemedicine & virtual consultation platforms",
          "Appointment scheduling & billing systems",
          "Healthcare data analytics & reporting tools",
        ],
        iconSvg: INDUSTRY_ICONS.healthcare,
      },
      {
        id: "Retail & e-Commerce",
        title: "Retail & e-Commerce",
        body: "Hire the best custom software development company in UAE to build applications that automate and streamline your retail processes. Our team is highly capable in building intelligent software solutions that enhance the user experience, manage inventory, handle vendors, process customer data, offer insights, track sales, and more.",
        bullets: [
          "Custom eCommerce platforms",
          "POS & inventory management systems",
          "Customer loyalty & engagement platforms",
          "Order management & fulfillment systems",
        ],
        iconSvg: INDUSTRY_ICONS.retail,
      },
      {
        id: "Logistics & Supply Chain",
        title: "Logistics & Supply Chain",
        body: "Get our custom software development services in UAE to build logistics and supply chain software tailored to your workflow to improve efficiency with real-time monitoring and automation. We are here to help you reduce human errors, avoid delays, optimize routes, and improve transparency.",
        bullets: [
          "Fleet management & vehicle tracking systems",
          "Warehouse management software",
          "Route optimization & dispatch platforms",
          "Supply chain monitoring dashboards",
        ],
        iconSvg: INDUSTRY_ICONS.logistics,
      },
      {
        id: "On-Demand Apps",
        title: "On-Demand Apps",
        body: "Tap into the booming market of on-demand apps with the most trusted custom software development company in Dubai, UAE. Our on-demand app development services are built with robust backend systems, intuitive mobile interfaces, real-time data synchronization, and secure payment integrations, ensuring smooth operations and exceptional user experiences.",
        bullets: [
          "Ride-hailing & transportation",
          "Food delivery & cloud kitchens",
          "Grocery & eCommerce delivery",
          "Home services (cleaning, maintenance, repair)",
        ],
        iconSvg: INDUSTRY_ICONS.on_demand,
      },
      {
        id: "Real Estate",
        title: "Real Estate",
        body: "Manage properties, projects, and client interactions with our real estate software development services. We create scalable software systems that improve operational control and data-driven decision-making.",
        bullets: [
          "Property management systems",
          "Real estate CRM platforms",
          "Construction project tracking software",
          "Lease & contract management systems",
        ],
        iconSvg: INDUSTRY_ICONS.real_estate,
      },
    ],
  },

  cta_block_1: {
    title:
      "Struggling with Off-the-Shelf Software Limitations?<br>It’s Time To Go Custom!",
    email: "hello@shurutech.com",
  },

  our_benefits: {
    title:
      "6 Ways Our Custom Software Development Helps You Overcome Business Limitations",
    cards: [
      {
        label: "Automate for Efficiency",
        description:
          "We help you automate your business operations from simple to complex workflows to reduce manual work, free up staff for high-priority tasks, improve accuracy, and enhance team productivity.",
        image: "/images/icons/rpa.svg",
      },
      {
        label: "Limitless Scalability",
        description:
          "Our team builds applications using cloud native environment, microservices, and modular components, so your growth strategy is not blocked by technical glitches. You can scale effortlessly, roll out new features, upgrade functionalities, and expand with confidence.",
        image: "/images/icons/code.svg",
      },
      {
        label: "Reduce Costs",
        description:
          "At Shuru, we save businesses from unreasonable pre-built software subscription fees. We go beyond generic tools to build you hyper-customized applications tailored to your needs, challenges, and goals.",
        image: "/images/icons/moneybag.svg",
      },
      {
        label: "Streamline Operations",
        description:
          "Our vision is to help businesses turn their chaos into engineered clarity. By streamlining complex processes with cutting-edge software solutions, we reduce operational costs and boost overall efficiency.",
        image: "/images/icons/feedback.svg",
      },
      {
        label: "Innovate Fearlessly",
        description:
          "Innovation is at the core of our custom software development services in UAE. Our team goes out of the box to come up with creative yet purposeful software solutions that are relevant to your business and give you a competitive advantage.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "Modernize Tech Infrastructure",
        description:
          "We don’t let legacy systems hold back your success and growth. Our custom software development services in Dubai, UAE, also include modernizing and optimizing outdated systems, architecture, features, tech stack, and frameworks with the latest technologies.",
        image: "/images/icons/growth.svg",
      },
    ],
  },

  tech_deployed: {
    title:
      "Technologies We Deploy To Power Custom-Built Software Systems, Apps & Platforms",
    subtitle: "",
    cards: [
      {
        id: 0,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 486.00 503.50 L 361.00 503.50 L 354.00 500.50 L 346.50 493.00 L 343.50 486.00 L 343.50 393.00 L 346.50 386.00 L 354.00 378.50 L 362.50 375.00 L 323.00 335.50 L 311.00 344.50 L 293.00 353.50 L 280.00 357.50 L 263.50 360.00 L 264.00 391.50 L 294.00 391.50 L 301.00 394.50 L 308.50 402.00 L 310.50 406.00 L 311.50 409.00 L 311.50 486.00 L 308.50 493.00 L 301.00 500.50 L 294.00 503.50 L 217.00 503.50 L 214.00 502.50 L 210.00 500.50 L 202.50 493.00 L 199.50 486.00 L 199.50 409.00 L 202.50 402.00 L 210.00 394.50 L 214.00 392.50 L 217.00 391.50 L 247.50 391.00 L 247.50 360.00 L 231.00 357.50 L 218.00 353.50 L 200.00 344.50 L 188.00 335.50 L 133.00 389.50 L 121.50 377.00 L 175.50 323.00 L 166.50 311.00 L 157.50 293.00 L 153.50 280.00 L 151.00 263.50 L 120.00 263.50 L 119.50 294.00 L 118.50 297.00 L 116.50 301.00 L 109.00 308.50 L 102.00 311.50 L 25.00 311.50 L 18.00 308.50 L 10.50 301.00 L 7.50 294.00 L 7.50 217.00 L 10.50 210.00 L 18.00 202.50 L 25.00 199.50 L 102.00 199.50 L 105.00 200.50 L 109.00 202.50 L 116.50 210.00 L 119.50 217.00 L 119.50 247.00 L 151.00 247.50 L 153.50 231.00 L 157.50 218.00 L 163.50 205.00 L 175.50 188.00 L 138.00 150.50 L 128.00 157.50 L 109.00 165.50 L 101.00 166.50 L 100.00 167.50 L 75.00 167.50 L 57.00 162.50 L 47.00 157.50 L 38.00 151.50 L 23.50 137.00 L 18.50 130.00 L 12.50 118.00 L 9.50 109.00 L 8.50 101.00 L 7.50 100.00 L 7.50 75.00 L 12.50 57.00 L 18.50 45.00 L 31.00 29.50 L 45.00 18.50 L 57.00 12.50 L 75.00 7.50 L 100.00 7.50 L 101.00 8.50 L 109.00 9.50 L 118.00 12.50 L 130.00 18.50 L 137.00 23.50 L 151.50 38.00 L 157.50 47.00 L 162.50 57.00 L 167.50 75.00 L 167.50 100.00 L 166.50 101.00 L 165.50 109.00 L 157.50 128.00 L 150.50 138.00 L 188.00 175.50 L 200.00 166.50 L 218.00 157.50 L 231.00 153.50 L 247.50 151.00 L 247.00 119.50 L 217.00 119.50 L 210.00 116.50 L 202.50 109.00 L 200.50 105.00 L 199.50 102.00 L 199.50 25.00 L 202.50 18.00 L 210.00 10.50 L 217.00 7.50 L 294.00 7.50 L 297.00 8.50 L 301.00 10.50 L 308.50 18.00 L 311.50 25.00 L 311.50 102.00 L 308.50 109.00 L 301.00 116.50 L 297.00 118.50 L 294.00 119.50 L 263.50 120.00 L 263.50 151.00 L 280.00 153.50 L 293.00 157.50 L 306.00 163.50 L 323.00 175.50 L 386.50 112.00 L 376.00 108.50 L 369.00 103.50 L 364.50 98.00 L 359.50 87.00 L 359.50 72.00 L 360.50 68.00 L 366.50 58.00 L 374.00 51.50 L 383.50 48.00 L 386.50 36.00 L 392.50 26.00 L 402.00 16.50 L 408.00 12.50 L 422.00 7.50 L 441.00 7.50 L 448.00 9.50 L 461.00 16.50 L 470.50 26.00 L 476.50 36.00 L 479.50 48.00 L 485.00 49.50 L 493.00 54.50 L 499.50 62.00 L 501.50 66.00 L 503.50 72.00 L 503.50 87.00 L 501.50 93.00 L 496.50 101.00 L 487.00 108.50 L 479.00 111.50 L 412.00 111.50 L 335.50 188.00 L 344.50 200.00 L 353.50 218.00 L 357.50 231.00 L 360.00 247.50 L 391.50 247.00 L 391.50 217.00 L 394.50 210.00 L 402.00 202.50 L 406.00 200.50 L 409.00 199.50 L 486.00 199.50 L 493.00 202.50 L 500.50 210.00 L 503.50 217.00 L 503.50 294.00 L 502.50 297.00 L 500.50 301.00 L 493.00 308.50 L 486.00 311.50 L 409.00 311.50 L 402.00 308.50 L 394.50 301.00 L 392.50 297.00 L 391.50 294.00 L 391.00 263.50 L 360.00 263.50 L 357.50 280.00 L 353.50 293.00 L 347.50 306.00 L 335.50 323.00 L 388.00 375.50 L 486.00 375.50 L 493.00 378.50 L 500.50 386.00 L 503.50 393.00 L 503.50 486.00 L 500.50 493.00 L 493.00 500.50 L 486.00 503.50 Z M 143.50 117.00 L 147.50 109.00 L 150.50 98.00 L 150.50 77.00 L 148.50 69.00 L 143.50 57.00 L 136.50 47.00 L 128.00 38.50 L 118.00 31.50 L 109.00 27.50 L 98.00 24.50 L 89.00 24.50 L 87.00 23.50 L 86.00 24.50 L 72.00 25.50 L 57.00 31.50 L 47.00 38.50 L 38.50 47.00 L 31.50 57.00 L 27.50 66.00 L 24.50 77.00 L 24.50 98.00 L 27.50 109.00 L 32.00 117.50 L 33.50 117.00 L 40.50 107.00 L 49.00 99.50 L 62.50 92.00 L 58.50 87.00 L 55.50 79.00 L 55.50 64.00 L 57.50 58.00 L 62.50 50.00 L 70.00 43.50 L 80.00 39.50 L 95.00 39.50 L 105.00 43.50 L 112.50 50.00 L 116.50 56.00 L 119.50 64.00 L 119.50 79.00 L 116.50 87.00 L 112.50 92.00 L 126.00 99.50 L 133.50 106.00 L 141.50 117.00 L 143.50 117.00 Z M 295.50 39.00 L 295.50 32.00 L 293.50 27.00 L 287.00 23.50 L 224.00 23.50 L 219.00 25.50 L 215.50 32.00 L 216.00 39.50 L 295.50 39.00 Z M 471.50 95.00 L 476.00 94.50 L 480.00 92.50 L 484.50 88.00 L 486.50 84.00 L 486.50 75.00 L 484.50 71.00 L 480.00 66.50 L 476.00 64.50 L 467.00 64.50 L 463.00 66.50 L 458.50 71.00 L 456.50 75.00 L 456.00 79.50 L 439.50 79.00 L 439.50 72.00 L 443.50 62.00 L 450.00 54.50 L 461.00 48.50 L 461.50 45.00 L 458.50 39.00 L 451.00 30.50 L 439.00 24.50 L 425.00 24.50 L 421.00 25.50 L 412.00 30.50 L 406.50 36.00 L 401.50 45.00 L 400.50 55.00 L 399.50 56.00 L 399.50 63.00 L 387.00 64.50 L 383.00 66.50 L 378.50 71.00 L 376.50 75.00 L 376.50 84.00 L 378.50 88.00 L 383.00 92.50 L 387.00 94.50 L 391.00 94.50 L 392.00 95.50 L 471.50 95.00 Z M 295.50 71.00 L 295.00 55.50 L 215.50 56.00 L 216.00 71.50 L 295.50 71.00 Z M 92.50 86.00 L 96.00 84.50 L 100.50 80.00 L 102.50 76.00 L 102.50 67.00 L 100.50 63.00 L 96.00 58.50 L 92.00 56.50 L 83.00 56.50 L 79.00 58.50 L 74.50 63.00 L 72.50 67.00 L 72.50 76.00 L 74.50 80.00 L 79.00 84.50 L 83.00 86.50 L 92.50 86.00 Z M 287.50 103.00 L 292.00 101.50 L 294.50 98.00 L 295.50 95.00 L 295.00 87.50 L 215.50 88.00 L 215.50 95.00 L 217.50 100.00 L 224.00 103.50 L 287.50 103.00 Z M 88.50 151.00 L 98.00 150.50 L 109.00 147.50 L 121.00 141.50 L 130.50 134.00 L 130.50 131.00 L 125.50 123.00 L 116.00 113.50 L 110.00 109.50 L 96.00 104.50 L 79.00 104.50 L 75.00 105.50 L 69.00 107.50 L 59.00 113.50 L 47.50 126.00 L 44.50 134.00 L 54.00 141.50 L 69.00 148.50 L 77.00 150.50 L 88.50 151.00 Z M 278.50 199.00 L 274.50 187.00 L 270.50 180.00 L 259.00 168.50 L 252.00 168.50 L 250.00 169.50 L 242.50 177.00 L 237.50 185.00 L 232.50 197.00 L 233.00 199.50 L 278.50 199.00 Z M 214.50 199.00 L 217.50 188.00 L 223.50 176.00 L 223.00 174.50 L 212.00 179.50 L 203.00 185.50 L 188.50 199.00 L 214.50 199.00 Z M 322.50 199.00 L 313.00 189.50 L 304.00 182.50 L 289.00 174.50 L 287.50 175.00 L 293.50 188.00 L 297.00 199.50 L 322.50 199.00 Z M 103.50 231.00 L 103.50 224.00 L 101.50 219.00 L 95.00 215.50 L 32.00 215.50 L 27.00 217.50 L 23.50 224.00 L 24.00 231.50 L 103.50 231.00 Z M 207.50 247.00 L 207.50 234.00 L 208.50 233.00 L 208.50 225.00 L 209.50 224.00 L 210.50 216.00 L 178.00 215.50 L 171.50 230.00 L 168.50 247.00 L 207.50 247.00 Z M 286.50 247.00 L 286.50 236.00 L 285.50 235.00 L 285.50 228.00 L 284.50 227.00 L 284.50 221.00 L 283.00 215.50 L 227.50 216.00 L 226.50 226.00 L 225.50 227.00 L 225.50 235.00 L 224.50 236.00 L 225.00 247.50 L 286.50 247.00 Z M 342.50 247.00 L 339.50 230.00 L 333.00 215.50 L 300.50 216.00 L 301.50 224.00 L 302.50 225.00 L 304.00 247.50 L 342.50 247.00 Z M 487.50 231.00 L 487.50 224.00 L 485.50 219.00 L 479.00 215.50 L 416.00 215.50 L 411.00 217.50 L 407.50 224.00 L 408.00 231.50 L 487.50 231.00 Z M 103.50 263.00 L 103.00 247.50 L 23.50 248.00 L 24.00 263.50 L 103.50 263.00 Z M 487.50 263.00 L 487.00 247.50 L 407.50 248.00 L 408.00 263.50 L 487.50 263.00 Z M 210.50 295.00 L 209.50 287.00 L 208.50 286.00 L 207.00 263.50 L 168.50 264.00 L 171.50 281.00 L 178.00 295.50 L 210.50 295.00 Z M 283.50 295.00 L 285.50 276.00 L 286.50 275.00 L 286.00 263.50 L 224.50 264.00 L 224.50 275.00 L 225.50 276.00 L 225.50 284.00 L 226.50 285.00 L 228.00 295.50 L 283.50 295.00 Z M 333.50 295.00 L 339.50 281.00 L 342.50 264.00 L 304.00 263.50 L 303.50 277.00 L 302.50 278.00 L 302.50 286.00 L 301.50 287.00 L 300.50 295.00 L 333.50 295.00 Z M 95.50 295.00 L 100.00 293.50 L 102.50 290.00 L 103.50 287.00 L 103.00 279.50 L 23.50 280.00 L 23.50 287.00 L 25.50 292.00 L 32.00 295.50 L 95.50 295.00 Z M 479.50 295.00 L 484.00 293.50 L 486.50 290.00 L 487.50 287.00 L 487.00 279.50 L 407.50 280.00 L 407.50 287.00 L 409.50 292.00 L 416.00 295.50 L 479.50 295.00 Z M 223.50 336.00 L 217.50 323.00 L 214.00 311.50 L 188.50 312.00 L 203.00 325.50 L 212.00 331.50 L 222.00 336.50 L 223.50 336.00 Z M 259.50 342.00 L 270.50 331.00 L 274.50 324.00 L 278.50 312.00 L 233.00 311.50 L 232.50 314.00 L 236.50 324.00 L 242.50 334.00 L 252.00 342.50 L 259.50 342.00 Z M 289.50 336.00 L 299.00 331.50 L 308.00 325.50 L 321.50 312.00 L 297.00 311.50 L 291.50 328.00 L 287.50 335.00 L 288.00 336.50 L 289.50 336.00 Z M 122.00 429.50 L 115.00 422.50 L 104.00 415.50 L 91.00 410.50 L 83.00 409.50 L 82.00 408.50 L 61.00 408.50 L 46.00 412.50 L 39.00 415.50 L 28.00 422.50 L 21.00 429.50 L 8.50 417.00 L 22.00 405.50 L 42.00 395.50 L 59.00 391.50 L 84.00 391.50 L 106.00 397.50 L 121.00 405.50 L 130.00 412.50 L 134.50 417.00 L 122.00 429.50 Z M 479.50 487.00 L 484.00 485.50 L 487.50 479.00 L 487.50 400.00 L 484.00 393.50 L 479.00 391.50 L 368.00 391.50 L 361.50 395.00 L 359.50 400.00 L 359.50 479.00 L 363.00 485.50 L 368.00 487.50 L 479.50 487.00 Z M 295.50 423.00 L 295.50 416.00 L 293.50 411.00 L 287.00 407.50 L 224.00 407.50 L 219.00 409.50 L 215.50 416.00 L 216.00 423.50 L 295.50 423.00 Z M 471.00 471.50 L 376.00 471.50 L 375.50 408.00 L 391.50 408.00 L 392.00 455.50 L 407.00 455.50 L 408.00 439.50 L 423.00 439.50 L 423.50 455.00 L 439.00 455.50 L 439.50 424.00 L 455.00 423.50 L 455.50 455.00 L 471.50 456.00 L 471.00 471.50 Z M 100.00 451.50 L 92.00 445.50 L 79.00 440.50 L 64.00 440.50 L 60.00 441.50 L 51.00 445.50 L 43.00 451.50 L 31.50 439.00 L 44.00 429.50 L 57.00 424.50 L 61.00 423.50 L 82.00 423.50 L 99.00 429.50 L 111.50 439.00 L 100.00 451.50 Z M 295.50 455.00 L 295.00 439.50 L 215.50 440.00 L 216.00 455.50 L 295.50 455.00 Z M 78.00 503.50 L 65.00 503.50 L 58.00 500.50 L 50.50 493.00 L 47.50 486.00 L 47.50 473.00 L 50.50 466.00 L 58.00 458.50 L 65.00 455.50 L 78.00 455.50 L 85.00 458.50 L 92.50 466.00 L 95.50 473.00 L 95.50 486.00 L 92.50 493.00 L 85.00 500.50 L 78.00 503.50 Z M 287.50 487.00 L 292.00 485.50 L 294.50 482.00 L 295.50 479.00 L 295.00 471.50 L 215.50 472.00 L 215.50 479.00 L 217.50 484.00 L 224.00 487.50 L 287.50 487.00 Z M 74.50 486.00 L 78.50 482.00 L 78.50 477.00 L 74.00 472.50 L 69.00 472.50 L 64.50 477.00 L 64.50 482.00 L 69.00 486.50 L 74.50 486.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "Artificial Intelligence (AI)",
        subtext:
          "We integrate AI into custom software to automate workflows, enhance decision-making, enable predictive insights, power chatbots, detect anomalies, and create intelligent, adaptive digital experiences.",
      },
      {
        id: 1,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
  <path d="M 225.00 502.50 L 204.00 502.50 L 203.00 501.50 L 199.00 501.50 L 188.00 497.50 L 177.00 490.50 L 167.00 494.50 L 159.00 495.50 L 158.00 496.50 L 140.00 496.50 L 123.00 491.50 L 110.00 483.50 L 99.50 473.00 L 90.50 457.00 L 87.50 446.00 L 87.50 438.00 L 72.00 434.50 L 55.00 425.50 L 42.50 414.00 L 34.50 402.00 L 30.50 393.00 L 27.50 381.00 L 27.50 359.00 L 30.50 347.00 L 36.50 334.00 L 26.00 328.50 L 12.50 316.00 L 4.50 303.00 L -0.50 286.00 L -0.50 268.00 L 3.50 253.00 L 11.50 239.00 L 22.50 228.00 L 17.50 217.00 L 15.50 209.00 L 15.50 203.00 L 14.50 202.00 L 15.50 182.00 L 19.50 169.00 L 27.50 155.00 L 37.00 144.50 L 48.00 136.50 L 61.50 130.00 L 59.50 123.00 L 59.50 103.00 L 60.50 102.00 L 60.50 97.00 L 65.50 83.00 L 71.50 73.00 L 87.00 57.50 L 104.00 48.50 L 116.00 45.50 L 138.00 45.50 L 139.00 46.50 L 147.00 47.50 L 156.50 32.00 L 169.00 20.50 L 179.00 14.50 L 189.00 10.50 L 197.00 9.50 L 198.00 8.50 L 220.00 8.50 L 237.00 13.50 L 253.00 23.50 L 264.50 36.00 L 273.50 53.00 L 274.00 114.50 L 303.00 114.50 L 304.50 113.00 L 310.50 103.00 L 304.50 94.00 L 303.50 90.00 L 303.50 76.00 L 310.50 63.00 L 319.00 56.50 L 329.00 53.50 L 337.00 53.50 L 344.00 55.50 L 351.00 59.50 L 357.50 66.00 L 361.50 74.00 L 362.50 78.00 L 361.50 93.00 L 357.50 101.00 L 348.00 109.50 L 336.00 113.50 L 325.00 112.50 L 315.50 128.00 L 310.00 131.50 L 273.50 132.00 L 274.00 167.50 L 370.00 167.50 L 394.50 139.00 L 394.50 112.00 L 383.00 106.50 L 375.50 97.00 L 373.50 91.00 L 372.50 81.00 L 375.50 70.00 L 382.00 61.50 L 392.00 55.50 L 395.00 54.50 L 410.00 54.50 L 419.00 58.50 L 427.50 67.00 L 430.50 73.00 L 431.50 76.00 L 431.50 91.00 L 427.50 100.00 L 419.00 108.50 L 410.50 112.00 L 410.50 145.00 L 407.50 150.00 L 378.00 183.50 L 274.00 183.50 L 274.00 212.50 L 377.00 212.50 L 411.50 172.00 L 420.00 163.50 L 423.00 162.50 L 454.00 162.50 L 457.50 154.00 L 465.00 146.50 L 476.00 141.50 L 488.00 141.50 L 497.00 144.50 L 506.50 153.00 L 511.50 163.00 L 511.50 179.00 L 507.50 188.00 L 499.00 196.50 L 493.00 199.50 L 489.00 200.50 L 476.00 200.50 L 472.00 199.50 L 466.00 196.50 L 457.50 188.00 L 453.00 179.50 L 428.00 179.50 L 388.50 225.00 L 384.00 228.50 L 273.50 229.00 L 274.00 282.50 L 383.00 282.50 L 393.50 292.00 L 428.00 331.50 L 454.00 331.50 L 457.50 323.00 L 468.00 313.50 L 477.00 310.50 L 488.00 310.50 L 501.00 316.50 L 508.50 325.00 L 511.50 333.00 L 511.50 348.00 L 506.50 358.00 L 497.00 366.50 L 489.00 369.50 L 476.00 369.50 L 466.00 365.50 L 457.50 357.00 L 453.00 348.50 L 422.00 348.50 L 418.00 346.50 L 377.00 299.50 L 274.00 299.50 L 274.00 326.50 L 374.00 326.50 L 378.00 327.50 L 410.50 365.00 L 410.50 399.00 L 419.00 402.50 L 427.50 411.00 L 430.50 417.00 L 432.50 425.00 L 431.50 436.00 L 427.50 445.00 L 420.00 452.50 L 409.00 457.50 L 396.00 457.50 L 392.00 456.50 L 382.00 450.50 L 376.50 444.00 L 372.50 434.00 L 373.50 418.00 L 378.50 409.00 L 383.00 404.50 L 389.00 400.50 L 394.50 399.00 L 394.50 373.00 L 370.00 343.50 L 274.00 343.50 L 273.50 379.00 L 311.00 379.50 L 315.50 383.00 L 325.00 399.50 L 328.00 398.50 L 338.00 398.50 L 347.00 401.50 L 357.50 411.00 L 360.50 416.00 L 362.50 423.00 L 362.50 434.00 L 356.50 447.00 L 346.00 455.50 L 340.00 457.50 L 325.00 457.50 L 322.00 456.50 L 315.00 452.50 L 308.50 446.00 L 303.50 436.00 L 303.50 421.00 L 307.50 412.00 L 310.50 409.00 L 303.50 397.00 L 273.00 396.50 L 272.50 465.00 L 263.50 480.00 L 254.00 489.50 L 239.00 498.50 L 225.00 502.50 Z M 220.50 486.00 L 231.00 483.50 L 239.00 479.50 L 250.50 469.00 L 256.50 459.00 L 256.50 271.00 L 251.00 266.50 L 243.00 263.50 L 233.00 263.50 L 227.00 265.50 L 223.00 268.50 L 216.00 268.50 L 211.50 264.00 L 211.50 257.00 L 214.00 253.50 L 228.00 247.50 L 240.00 246.50 L 241.00 247.50 L 251.00 248.50 L 255.00 250.50 L 256.50 250.00 L 256.50 179.00 L 250.00 173.50 L 239.00 170.50 L 228.00 172.50 L 222.00 176.50 L 215.00 176.50 L 210.50 173.00 L 209.50 167.00 L 213.00 161.50 L 223.00 156.50 L 231.00 154.50 L 244.00 154.50 L 256.50 158.00 L 257.50 57.00 L 248.50 42.00 L 236.00 31.50 L 228.00 27.50 L 218.00 24.50 L 201.00 24.50 L 191.00 27.50 L 180.00 33.50 L 170.50 42.00 L 164.50 51.00 L 165.00 53.50 L 172.00 56.50 L 182.50 66.00 L 189.50 78.00 L 192.50 88.00 L 193.50 102.00 L 192.50 103.00 L 192.50 111.00 L 189.00 116.50 L 182.00 118.50 L 176.50 115.00 L 175.50 113.00 L 176.50 97.00 L 173.50 84.00 L 167.00 74.50 L 162.00 70.50 L 153.00 66.50 L 148.00 66.50 L 145.00 64.50 L 133.00 61.50 L 116.00 62.50 L 105.00 66.50 L 97.00 71.50 L 85.50 83.00 L 79.50 94.00 L 76.50 104.00 L 76.50 122.00 L 80.50 135.00 L 85.00 141.50 L 89.00 144.50 L 95.00 146.50 L 100.00 146.50 L 108.00 143.50 L 114.00 145.50 L 116.50 149.00 L 116.50 156.00 L 112.00 160.50 L 105.00 162.50 L 90.00 162.50 L 78.00 157.50 L 72.50 153.00 L 68.00 146.50 L 54.00 152.50 L 41.50 164.00 L 33.50 178.00 L 30.50 190.00 L 30.50 202.00 L 33.50 214.00 L 37.00 219.50 L 46.00 216.50 L 62.00 216.50 L 69.00 218.50 L 80.00 224.50 L 90.50 235.00 L 91.50 237.00 L 91.50 244.00 L 87.00 248.50 L 80.00 248.50 L 72.00 239.50 L 64.00 234.50 L 56.00 232.50 L 51.00 232.50 L 43.00 234.50 L 31.00 242.50 L 23.50 251.00 L 19.50 258.00 L 16.50 267.00 L 15.50 280.00 L 19.50 295.00 L 26.50 306.00 L 39.00 316.50 L 54.00 321.50 L 58.50 325.00 L 59.50 328.00 L 58.50 334.00 L 50.50 344.00 L 45.50 356.00 L 44.50 365.00 L 43.50 366.00 L 43.50 373.00 L 44.50 374.00 L 45.50 384.00 L 51.50 397.00 L 65.00 411.50 L 78.00 418.50 L 94.00 421.50 L 107.00 417.50 L 121.00 410.50 L 126.50 406.00 L 129.50 402.00 L 131.50 396.00 L 135.00 393.50 L 142.00 393.50 L 145.50 397.00 L 146.50 399.00 L 145.50 407.00 L 142.50 413.00 L 137.00 419.50 L 126.00 427.50 L 113.00 433.50 L 105.00 435.50 L 103.50 437.00 L 103.50 442.00 L 105.50 450.00 L 114.50 465.00 L 128.00 475.50 L 139.00 479.50 L 152.00 480.50 L 153.00 479.50 L 162.00 478.50 L 171.00 474.50 L 177.00 470.50 L 183.50 464.00 L 187.50 457.00 L 188.50 442.00 L 183.50 430.00 L 184.50 426.00 L 188.00 422.50 L 195.00 421.50 L 200.50 426.00 L 202.50 431.00 L 205.50 442.00 L 205.50 453.00 L 201.50 467.00 L 196.50 475.00 L 191.50 480.00 L 204.00 485.50 L 208.00 485.50 L 209.00 486.50 L 220.50 486.00 Z M 405.50 96.00 L 411.00 93.50 L 414.50 89.00 L 415.50 87.00 L 415.50 80.00 L 414.50 77.00 L 409.00 71.50 L 402.00 69.50 L 396.00 71.50 L 390.50 77.00 L 389.50 87.00 L 392.50 92.00 L 397.00 95.50 L 400.00 96.50 L 405.50 96.00 Z M 335.50 96.00 L 340.00 94.50 L 343.50 91.00 L 345.50 87.00 L 345.50 79.00 L 337.00 70.50 L 328.00 70.50 L 321.50 76.00 L 319.50 80.00 L 319.50 86.00 L 322.50 92.00 L 327.00 95.50 L 330.00 96.50 L 335.50 96.00 Z M 483.50 184.00 L 489.00 182.50 L 493.50 178.00 L 495.50 174.00 L 495.50 168.00 L 494.50 165.00 L 489.00 159.50 L 485.00 157.50 L 480.00 157.50 L 475.00 159.50 L 471.50 163.00 L 469.50 167.00 L 469.50 175.00 L 472.50 180.00 L 476.00 182.50 L 481.00 184.50 L 483.50 184.00 Z M 175.00 222.50 L 171.00 222.50 L 167.00 220.50 L 158.00 210.50 L 149.00 206.50 L 143.00 206.50 L 142.00 205.50 L 141.00 206.50 L 133.00 207.50 L 125.00 211.50 L 120.00 210.50 L 115.50 205.00 L 115.50 200.00 L 119.00 195.50 L 125.00 192.50 L 136.00 189.50 L 149.00 189.50 L 160.00 192.50 L 170.00 198.50 L 179.50 209.00 L 180.50 217.00 L 175.00 222.50 Z M 211.00 339.50 L 196.00 339.50 L 192.00 338.50 L 186.00 336.50 L 176.00 330.50 L 168.50 323.00 L 162.50 313.00 L 159.50 302.00 L 159.50 294.00 L 164.00 289.50 L 171.00 289.50 L 175.50 294.00 L 176.50 302.00 L 180.50 311.00 L 188.00 318.50 L 197.00 322.50 L 201.00 322.50 L 202.00 323.50 L 210.00 322.50 L 214.00 324.50 L 216.50 328.00 L 216.50 335.00 L 211.00 339.50 Z M 134.00 347.50 L 126.00 347.50 L 115.00 342.50 L 102.50 331.00 L 98.50 325.00 L 94.50 313.00 L 94.50 296.00 L 98.00 291.50 L 105.00 290.50 L 110.50 295.00 L 111.50 298.00 L 110.50 300.00 L 110.50 308.00 L 112.50 315.00 L 115.50 320.00 L 123.00 327.50 L 129.00 330.50 L 134.00 331.50 L 137.50 335.00 L 138.50 343.00 L 134.00 347.50 Z M 484.50 353.00 L 489.00 351.50 L 493.50 347.00 L 495.50 342.00 L 495.50 338.00 L 493.50 333.00 L 489.00 328.50 L 481.00 326.50 L 474.00 329.50 L 471.50 332.00 L 468.50 341.00 L 470.50 347.00 L 475.00 351.50 L 480.00 353.50 L 484.50 353.00 Z M 333.50 441.00 L 337.00 440.50 L 342.50 437.00 L 345.50 432.00 L 345.50 424.00 L 343.50 420.00 L 340.00 416.50 L 335.00 414.50 L 330.00 414.50 L 326.00 416.50 L 320.50 422.00 L 319.50 431.00 L 321.50 435.00 L 326.00 439.50 L 332.00 441.50 L 333.50 441.00 Z M 403.50 441.00 L 409.00 439.50 L 413.50 435.00 L 415.50 431.00 L 415.50 425.00 L 414.50 422.00 L 409.00 416.50 L 405.00 414.50 L 400.00 414.50 L 395.00 416.50 L 391.50 420.00 L 389.50 424.00 L 389.50 432.00 L 392.50 437.00 L 396.00 439.50 L 402.00 441.50 L 403.50 441.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "Machine Learning (ML)",
        subtext:
          "Our machine learning solutions analyze data patterns, improve system accuracy, enable forecasting, support personalization, optimize processes, and continuously enhance software performance through data-driven learning models.",
      },

      {
        id: 2,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 264.00 511.50 L 247.00 511.50 L 246.00 510.50 L 242.00 510.50 L 233.00 507.50 L 224.00 502.50 L 212.50 492.00 L 207.50 485.00 L 203.50 477.00 L 200.50 466.00 L 200.50 446.00 L 202.50 438.00 L 208.50 426.00 L 222.00 411.50 L 228.00 407.50 L 234.00 404.50 L 239.00 403.50 L 240.50 402.00 L 240.00 313.50 L 190.50 314.00 L 190.50 391.00 L 188.50 395.00 L 184.00 399.50 L 180.00 401.50 L 108.00 401.50 L 102.50 415.00 L 97.50 422.00 L 86.00 432.50 L 77.00 437.50 L 63.00 441.50 L 46.00 441.50 L 28.00 435.50 L 19.00 429.50 L 8.50 418.00 L 2.50 407.00 L -0.50 396.00 L -0.50 376.00 L 4.50 361.00 L 9.50 353.00 L 21.00 341.50 L 27.00 337.50 L 43.00 331.50 L 60.00 330.50 L 61.00 331.50 L 70.00 332.50 L 82.00 337.50 L 88.00 341.50 L 99.50 353.00 L 104.50 361.00 L 108.00 370.50 L 160.50 370.00 L 160.00 313.50 L 101.00 313.50 L 100.00 312.50 L 91.00 312.50 L 90.00 311.50 L 85.00 311.50 L 77.00 309.50 L 63.00 304.50 L 48.00 296.50 L 36.00 287.50 L 24.50 276.00 L 12.50 259.00 L 7.50 249.00 L 2.50 235.00 L 0.50 221.00 L -0.50 220.00 L -0.50 192.00 L 0.50 191.00 L 2.50 177.00 L 7.50 163.00 L 13.50 151.00 L 23.50 137.00 L 38.00 122.50 L 46.00 116.50 L 60.00 108.50 L 77.50 102.00 L 78.50 86.00 L 84.50 66.00 L 91.50 52.00 L 100.50 39.00 L 117.00 22.50 L 130.00 13.50 L 147.00 5.50 L 166.00 0.50 L 171.00 0.50 L 172.00 -0.50 L 196.00 -0.50 L 197.00 0.50 L 203.00 0.50 L 216.00 3.50 L 237.00 12.50 L 248.00 19.50 L 256.00 26.50 L 258.00 26.50 L 260.00 24.50 L 276.00 17.50 L 294.00 12.50 L 311.00 11.50 L 312.00 10.50 L 324.00 10.50 L 325.00 11.50 L 334.00 11.50 L 335.00 12.50 L 340.00 12.50 L 353.00 15.50 L 364.00 19.50 L 380.00 27.50 L 398.00 40.50 L 410.50 53.00 L 417.50 62.00 L 423.50 71.00 L 430.50 85.00 L 435.50 99.00 L 435.50 102.00 L 439.00 104.50 L 444.00 105.50 L 455.00 110.50 L 469.00 119.50 L 487.50 137.00 L 495.50 148.00 L 503.50 163.00 L 510.50 186.00 L 510.50 191.00 L 511.50 192.00 L 511.50 220.00 L 505.50 244.00 L 495.50 264.00 L 486.50 276.00 L 475.00 287.50 L 463.00 296.50 L 446.00 305.50 L 426.00 311.50 L 411.00 312.50 L 410.00 313.50 L 350.50 314.00 L 351.00 370.50 L 403.00 370.50 L 405.50 363.00 L 411.50 353.00 L 423.00 341.50 L 435.00 334.50 L 445.00 331.50 L 450.00 331.50 L 451.00 330.50 L 468.00 331.50 L 478.00 334.50 L 490.00 341.50 L 503.50 356.00 L 506.50 361.00 L 511.50 376.00 L 511.50 396.00 L 510.50 397.00 L 510.50 401.00 L 504.50 415.00 L 499.50 422.00 L 492.00 429.50 L 479.00 437.50 L 465.00 441.50 L 448.00 441.50 L 434.00 437.50 L 420.00 428.50 L 408.50 415.00 L 403.00 401.50 L 331.00 401.50 L 327.00 399.50 L 322.50 395.00 L 320.50 391.00 L 320.50 314.00 L 271.00 313.50 L 270.50 402.00 L 272.00 403.50 L 277.00 404.50 L 283.00 407.50 L 289.00 411.50 L 302.50 426.00 L 306.50 433.00 L 310.50 446.00 L 310.50 466.00 L 307.50 477.00 L 303.50 485.00 L 298.50 492.00 L 291.00 499.50 L 278.00 507.50 L 264.00 511.50 Z M 409.50 282.00 L 426.00 279.50 L 444.00 271.50 L 456.00 262.50 L 468.50 248.00 L 475.50 235.00 L 480.50 217.00 L 480.50 195.00 L 479.50 194.00 L 478.50 186.00 L 470.50 167.00 L 462.50 156.00 L 454.00 147.50 L 437.00 136.50 L 423.00 131.50 L 417.00 130.50 L 411.50 127.00 L 407.50 120.00 L 406.50 111.00 L 402.50 99.00 L 396.50 87.00 L 385.50 72.00 L 373.00 60.50 L 361.00 52.50 L 350.00 47.50 L 337.00 43.50 L 324.00 42.50 L 323.00 41.50 L 312.00 41.50 L 311.00 42.50 L 298.00 43.50 L 280.00 49.50 L 269.00 55.50 L 261.00 61.50 L 251.00 62.50 L 246.00 60.50 L 233.00 47.50 L 223.00 40.50 L 204.00 32.50 L 195.00 31.50 L 194.00 30.50 L 175.00 30.50 L 156.00 35.50 L 137.00 46.50 L 124.50 59.00 L 115.50 73.00 L 110.50 86.00 L 109.50 94.00 L 108.50 95.00 L 108.50 118.00 L 105.50 125.00 L 97.00 130.50 L 88.00 131.50 L 74.00 136.50 L 56.00 148.50 L 48.50 156.00 L 40.50 167.00 L 35.50 177.00 L 31.50 189.00 L 31.50 194.00 L 30.50 195.00 L 30.50 217.00 L 35.50 235.00 L 40.50 245.00 L 49.50 257.00 L 61.00 267.50 L 77.00 276.50 L 89.00 280.50 L 101.00 281.50 L 102.00 282.50 L 409.50 282.00 Z M 59.50 410.00 L 67.00 407.50 L 75.50 399.00 L 78.50 392.00 L 78.50 380.00 L 74.50 372.00 L 68.00 365.50 L 61.00 362.50 L 52.00 361.50 L 41.00 365.50 L 34.50 372.00 L 30.50 380.00 L 30.50 392.00 L 33.50 399.00 L 42.00 407.50 L 49.00 410.50 L 59.50 410.00 Z M 461.50 410.00 L 469.00 407.50 L 477.50 399.00 L 480.50 392.00 L 480.50 380.00 L 476.50 372.00 L 470.00 365.50 L 463.00 362.50 L 454.00 361.50 L 443.00 365.50 L 436.50 372.00 L 432.50 380.00 L 432.50 392.00 L 435.50 399.00 L 444.00 407.50 L 451.00 410.50 L 461.50 410.00 Z M 260.50 480.00 L 268.00 477.50 L 276.50 469.00 L 279.50 462.00 L 279.50 450.00 L 275.50 442.00 L 269.00 435.50 L 262.00 432.50 L 253.00 431.50 L 242.00 435.50 L 235.50 442.00 L 231.50 450.00 L 231.50 462.00 L 234.50 469.00 L 243.00 477.50 L 250.00 480.50 L 260.50 480.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "Cloud Computing",
        subtext:
          "We build cloud-native applications with scalable infrastructure, secure hosting, high availability, flexible deployment, cost optimization, and seamless migration to support growing business demands efficiently.",
      },
      {
        id: 3,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#154580" viewBox="0 0 100 100" version="1.1" xml:space="preserve" stroke="#154580"><g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/><g id="SVGRepo_iconCarrier"> <g id="network"/> <g id="connection"/> <g id="page"/> <g id="support"/> <g id="configuration"/> <g id="cloud_storage"/> <g id="password"/> <g id="search_engine"/> <g id="history"/> <g id="SEO"/> <g id="optimization"/> <g id="backlink"/> <g id="performance"/> <g id="analytics"> <g> <path d="M95.9,22.1c-0.1-0.3-0.4-0.5-0.7-0.5L78.2,19c-0.4-0.1-0.7,0.1-1,0.4c-0.2,0.3-0.3,0.7-0.1,1l2.7,5.5l-22,12.3 c-1.2,0.7-2.6,0.8-4,0.4c-1.3-0.4-2.4-1.3-3.1-2.6l-4.1-8.1c-1.5-3-4.1-5.2-7.3-6.2c-3.2-1-6.5-0.7-9.5,0.8L6.4,34.9 c-1.9,1-2.8,3.2-2.2,5.3c0.4,1.3,1.3,2.4,2.6,3c1.3,0.5,2.7,0.5,3.9-0.2l21.9-12c1.2-0.7,2.6-0.8,3.9-0.4c1.3,0.4,2.4,1.3,3,2.6 l4,8c1.5,3,4.1,5.3,7.4,6.3c1.2,0.4,2.4,0.6,3.7,0.6c2,0,4.1-0.5,5.9-1.5l23.1-12.8l2.1,4.2c0.2,0.3,0.5,0.5,0.9,0.6 c0.3,0,0.7-0.2,0.9-0.5l8.4-14.9C96,22.8,96,22.4,95.9,22.1z M86.7,35.4L85,31.9c-0.1-0.2-0.3-0.4-0.6-0.5 c-0.3-0.1-0.5-0.1-0.8,0.1l-24,13.3c-2.5,1.4-5.3,1.7-8,0.8c-2.7-0.8-4.9-2.7-6.2-5.3l-4-8c-0.9-1.7-2.4-3-4.2-3.6 c-0.7-0.2-1.4-0.3-2.1-0.3c-1.2,0-2.3,0.3-3.4,0.9l-21.9,12c-0.7,0.4-1.5,0.4-2.2,0.1c-0.7-0.3-1.3-0.9-1.5-1.7 c-0.3-1.2,0.2-2.4,1.3-3L31,24.2c2.5-1.3,5.3-1.5,7.9-0.7c2.7,0.9,4.8,2.7,6.1,5.2l4.1,8.1c0.9,1.8,2.4,3,4.3,3.6 c1.9,0.6,3.8,0.4,5.5-0.6l22.8-12.7c0.5-0.3,0.6-0.8,0.4-1.3l-2.3-4.6l13.6,2.1L86.7,35.4z"/> <path d="M17,46H5c-0.6,0-1,0.4-1,1v33c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V47C18,46.4,17.6,46,17,46z M16,79H6V48h10V79z"/> <path d="M61,51H49c-0.6,0-1,0.4-1,1v28c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V52C62,51.4,61.6,51,61,51z M60,79H50V53h10V79z"/> <path d="M39,36H27c-0.6,0-1,0.4-1,1v43c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V37C40,36.4,39.6,36,39,36z M38,79H28V38h10V79z"/> <path d="M83,44H71c-0.6,0-1,0.4-1,1v35c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V45C84,44.4,83.6,44,83,44z M82,79H72V46h10V79z"/> </g> </g> <g id="security"/> <g id="dark_web"/> <g id="video_player"/> <g id="upload_download"/> <g id="incognito_tab"/> <g id="bookmark"/> </g>
</svg>`,
        title: "Data Engineering & Analytics",
        subtext:
          "We design data-driven systems that collect, process, and analyze information in real time, enabling dashboards, reporting, business intelligence, predictive analytics, and strategic decision-making.",
      },
      {
        id: 4,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 486.00 503.50 L 361.00 503.50 L 354.00 500.50 L 346.50 493.00 L 343.50 486.00 L 343.50 393.00 L 346.50 386.00 L 354.00 378.50 L 362.50 375.00 L 323.00 335.50 L 311.00 344.50 L 293.00 353.50 L 280.00 357.50 L 263.50 360.00 L 264.00 391.50 L 294.00 391.50 L 301.00 394.50 L 308.50 402.00 L 310.50 406.00 L 311.50 409.00 L 311.50 486.00 L 308.50 493.00 L 301.00 500.50 L 294.00 503.50 L 217.00 503.50 L 214.00 502.50 L 210.00 500.50 L 202.50 493.00 L 199.50 486.00 L 199.50 409.00 L 202.50 402.00 L 210.00 394.50 L 214.00 392.50 L 217.00 391.50 L 247.50 391.00 L 247.50 360.00 L 231.00 357.50 L 218.00 353.50 L 200.00 344.50 L 188.00 335.50 L 133.00 389.50 L 121.50 377.00 L 175.50 323.00 L 166.50 311.00 L 157.50 293.00 L 153.50 280.00 L 151.00 263.50 L 120.00 263.50 L 119.50 294.00 L 118.50 297.00 L 116.50 301.00 L 109.00 308.50 L 102.00 311.50 L 25.00 311.50 L 18.00 308.50 L 10.50 301.00 L 7.50 294.00 L 7.50 217.00 L 10.50 210.00 L 18.00 202.50 L 25.00 199.50 L 102.00 199.50 L 105.00 200.50 L 109.00 202.50 L 116.50 210.00 L 119.50 217.00 L 119.50 247.00 L 151.00 247.50 L 153.50 231.00 L 157.50 218.00 L 163.50 205.00 L 175.50 188.00 L 138.00 150.50 L 128.00 157.50 L 109.00 165.50 L 101.00 166.50 L 100.00 167.50 L 75.00 167.50 L 57.00 162.50 L 47.00 157.50 L 38.00 151.50 L 23.50 137.00 L 18.50 130.00 L 12.50 118.00 L 9.50 109.00 L 8.50 101.00 L 7.50 100.00 L 7.50 75.00 L 12.50 57.00 L 18.50 45.00 L 31.00 29.50 L 45.00 18.50 L 57.00 12.50 L 75.00 7.50 L 100.00 7.50 L 101.00 8.50 L 109.00 9.50 L 118.00 12.50 L 130.00 18.50 L 137.00 23.50 L 151.50 38.00 L 157.50 47.00 L 162.50 57.00 L 167.50 75.00 L 167.50 100.00 L 166.50 101.00 L 165.50 109.00 L 157.50 128.00 L 150.50 138.00 L 188.00 175.50 L 200.00 166.50 L 218.00 157.50 L 231.00 153.50 L 247.50 151.00 L 247.00 119.50 L 217.00 119.50 L 210.00 116.50 L 202.50 109.00 L 200.50 105.00 L 199.50 102.00 L 199.50 25.00 L 202.50 18.00 L 210.00 10.50 L 217.00 7.50 L 294.00 7.50 L 297.00 8.50 L 301.00 10.50 L 308.50 18.00 L 311.50 25.00 L 311.50 102.00 L 308.50 109.00 L 301.00 116.50 L 297.00 118.50 L 294.00 119.50 L 263.50 120.00 L 263.50 151.00 L 280.00 153.50 L 293.00 157.50 L 306.00 163.50 L 323.00 175.50 L 386.50 112.00 L 376.00 108.50 L 369.00 103.50 L 364.50 98.00 L 359.50 87.00 L 359.50 72.00 L 360.50 68.00 L 366.50 58.00 L 374.00 51.50 L 383.50 48.00 L 386.50 36.00 L 392.50 26.00 L 402.00 16.50 L 408.00 12.50 L 422.00 7.50 L 441.00 7.50 L 448.00 9.50 L 461.00 16.50 L 470.50 26.00 L 476.50 36.00 L 479.50 48.00 L 485.00 49.50 L 493.00 54.50 L 499.50 62.00 L 501.50 66.00 L 503.50 72.00 L 503.50 87.00 L 501.50 93.00 L 496.50 101.00 L 487.00 108.50 L 479.00 111.50 L 412.00 111.50 L 335.50 188.00 L 344.50 200.00 L 353.50 218.00 L 357.50 231.00 L 360.00 247.50 L 391.50 247.00 L 391.50 217.00 L 394.50 210.00 L 402.00 202.50 L 406.00 200.50 L 409.00 199.50 L 486.00 199.50 L 493.00 202.50 L 500.50 210.00 L 503.50 217.00 L 503.50 294.00 L 502.50 297.00 L 500.50 301.00 L 493.00 308.50 L 486.00 311.50 L 409.00 311.50 L 402.00 308.50 L 394.50 301.00 L 392.50 297.00 L 391.50 294.00 L 391.00 263.50 L 360.00 263.50 L 357.50 280.00 L 353.50 293.00 L 347.50 306.00 L 335.50 323.00 L 388.00 375.50 L 486.00 375.50 L 493.00 378.50 L 500.50 386.00 L 503.50 393.00 L 503.50 486.00 L 500.50 493.00 L 493.00 500.50 L 486.00 503.50 Z M 143.50 117.00 L 147.50 109.00 L 150.50 98.00 L 150.50 77.00 L 148.50 69.00 L 143.50 57.00 L 136.50 47.00 L 128.00 38.50 L 118.00 31.50 L 109.00 27.50 L 98.00 24.50 L 89.00 24.50 L 87.00 23.50 L 86.00 24.50 L 72.00 25.50 L 57.00 31.50 L 47.00 38.50 L 38.50 47.00 L 31.50 57.00 L 27.50 66.00 L 24.50 77.00 L 24.50 98.00 L 27.50 109.00 L 32.00 117.50 L 33.50 117.00 L 40.50 107.00 L 49.00 99.50 L 62.50 92.00 L 58.50 87.00 L 55.50 79.00 L 55.50 64.00 L 57.50 58.00 L 62.50 50.00 L 70.00 43.50 L 80.00 39.50 L 95.00 39.50 L 105.00 43.50 L 112.50 50.00 L 116.50 56.00 L 119.50 64.00 L 119.50 79.00 L 116.50 87.00 L 112.50 92.00 L 126.00 99.50 L 133.50 106.00 L 141.50 117.00 L 143.50 117.00 Z M 295.50 39.00 L 295.50 32.00 L 293.50 27.00 L 287.00 23.50 L 224.00 23.50 L 219.00 25.50 L 215.50 32.00 L 216.00 39.50 L 295.50 39.00 Z M 471.50 95.00 L 476.00 94.50 L 480.00 92.50 L 484.50 88.00 L 486.50 84.00 L 486.50 75.00 L 484.50 71.00 L 480.00 66.50 L 476.00 64.50 L 467.00 64.50 L 463.00 66.50 L 458.50 71.00 L 456.50 75.00 L 456.00 79.50 L 439.50 79.00 L 439.50 72.00 L 443.50 62.00 L 450.00 54.50 L 461.00 48.50 L 461.50 45.00 L 458.50 39.00 L 451.00 30.50 L 439.00 24.50 L 425.00 24.50 L 421.00 25.50 L 412.00 30.50 L 406.50 36.00 L 401.50 45.00 L 400.50 55.00 L 399.50 56.00 L 399.50 63.00 L 387.00 64.50 L 383.00 66.50 L 378.50 71.00 L 376.50 75.00 L 376.50 84.00 L 378.50 88.00 L 383.00 92.50 L 387.00 94.50 L 391.00 94.50 L 392.00 95.50 L 471.50 95.00 Z M 295.50 71.00 L 295.00 55.50 L 215.50 56.00 L 216.00 71.50 L 295.50 71.00 Z M 92.50 86.00 L 96.00 84.50 L 100.50 80.00 L 102.50 76.00 L 102.50 67.00 L 100.50 63.00 L 96.00 58.50 L 92.00 56.50 L 83.00 56.50 L 79.00 58.50 L 74.50 63.00 L 72.50 67.00 L 72.50 76.00 L 74.50 80.00 L 79.00 84.50 L 83.00 86.50 L 92.50 86.00 Z M 287.50 103.00 L 292.00 101.50 L 294.50 98.00 L 295.50 95.00 L 295.00 87.50 L 215.50 88.00 L 215.50 95.00 L 217.50 100.00 L 224.00 103.50 L 287.50 103.00 Z M 88.50 151.00 L 98.00 150.50 L 109.00 147.50 L 121.00 141.50 L 130.50 134.00 L 130.50 131.00 L 125.50 123.00 L 116.00 113.50 L 110.00 109.50 L 96.00 104.50 L 79.00 104.50 L 75.00 105.50 L 69.00 107.50 L 59.00 113.50 L 47.50 126.00 L 44.50 134.00 L 54.00 141.50 L 69.00 148.50 L 77.00 150.50 L 88.50 151.00 Z M 278.50 199.00 L 274.50 187.00 L 270.50 180.00 L 259.00 168.50 L 252.00 168.50 L 250.00 169.50 L 242.50 177.00 L 237.50 185.00 L 232.50 197.00 L 233.00 199.50 L 278.50 199.00 Z M 214.50 199.00 L 217.50 188.00 L 223.50 176.00 L 223.00 174.50 L 212.00 179.50 L 203.00 185.50 L 188.50 199.00 L 214.50 199.00 Z M 322.50 199.00 L 313.00 189.50 L 304.00 182.50 L 289.00 174.50 L 287.50 175.00 L 293.50 188.00 L 297.00 199.50 L 322.50 199.00 Z M 103.50 231.00 L 103.50 224.00 L 101.50 219.00 L 95.00 215.50 L 32.00 215.50 L 27.00 217.50 L 23.50 224.00 L 24.00 231.50 L 103.50 231.00 Z M 207.50 247.00 L 207.50 234.00 L 208.50 233.00 L 208.50 225.00 L 209.50 224.00 L 210.50 216.00 L 178.00 215.50 L 171.50 230.00 L 168.50 247.00 L 207.50 247.00 Z M 286.50 247.00 L 286.50 236.00 L 285.50 235.00 L 285.50 228.00 L 284.50 227.00 L 284.50 221.00 L 283.00 215.50 L 227.50 216.00 L 226.50 226.00 L 225.50 227.00 L 225.50 235.00 L 224.50 236.00 L 225.00 247.50 L 286.50 247.00 Z M 342.50 247.00 L 339.50 230.00 L 333.00 215.50 L 300.50 216.00 L 301.50 224.00 L 302.50 225.00 L 304.00 247.50 L 342.50 247.00 Z M 487.50 231.00 L 487.50 224.00 L 485.50 219.00 L 479.00 215.50 L 416.00 215.50 L 411.00 217.50 L 407.50 224.00 L 408.00 231.50 L 487.50 231.00 Z M 103.50 263.00 L 103.00 247.50 L 23.50 248.00 L 24.00 263.50 L 103.50 263.00 Z M 487.50 263.00 L 487.00 247.50 L 407.50 248.00 L 408.00 263.50 L 487.50 263.00 Z M 210.50 295.00 L 209.50 287.00 L 208.50 286.00 L 207.00 263.50 L 168.50 264.00 L 171.50 281.00 L 178.00 295.50 L 210.50 295.00 Z M 283.50 295.00 L 285.50 276.00 L 286.50 275.00 L 286.00 263.50 L 224.50 264.00 L 224.50 275.00 L 225.50 276.00 L 225.50 284.00 L 226.50 285.00 L 228.00 295.50 L 283.50 295.00 Z M 333.50 295.00 L 339.50 281.00 L 342.50 264.00 L 304.00 263.50 L 303.50 277.00 L 302.50 278.00 L 302.50 286.00 L 301.50 287.00 L 300.50 295.00 L 333.50 295.00 Z M 95.50 295.00 L 100.00 293.50 L 102.50 290.00 L 103.50 287.00 L 103.00 279.50 L 23.50 280.00 L 23.50 287.00 L 25.50 292.00 L 32.00 295.50 L 95.50 295.00 Z M 479.50 295.00 L 484.00 293.50 L 486.50 290.00 L 487.50 287.00 L 487.00 279.50 L 407.50 280.00 L 407.50 287.00 L 409.50 292.00 L 416.00 295.50 L 479.50 295.00 Z M 223.50 336.00 L 217.50 323.00 L 214.00 311.50 L 188.50 312.00 L 203.00 325.50 L 212.00 331.50 L 222.00 336.50 L 223.50 336.00 Z M 259.50 342.00 L 270.50 331.00 L 274.50 324.00 L 278.50 312.00 L 233.00 311.50 L 232.50 314.00 L 236.50 324.00 L 242.50 334.00 L 252.00 342.50 L 259.50 342.00 Z M 289.50 336.00 L 299.00 331.50 L 308.00 325.50 L 321.50 312.00 L 297.00 311.50 L 291.50 328.00 L 287.50 335.00 L 288.00 336.50 L 289.50 336.00 Z M 122.00 429.50 L 115.00 422.50 L 104.00 415.50 L 91.00 410.50 L 83.00 409.50 L 82.00 408.50 L 61.00 408.50 L 46.00 412.50 L 39.00 415.50 L 28.00 422.50 L 21.00 429.50 L 8.50 417.00 L 22.00 405.50 L 42.00 395.50 L 59.00 391.50 L 84.00 391.50 L 106.00 397.50 L 121.00 405.50 L 130.00 412.50 L 134.50 417.00 L 122.00 429.50 Z M 479.50 487.00 L 484.00 485.50 L 487.50 479.00 L 487.50 400.00 L 484.00 393.50 L 479.00 391.50 L 368.00 391.50 L 361.50 395.00 L 359.50 400.00 L 359.50 479.00 L 363.00 485.50 L 368.00 487.50 L 479.50 487.00 Z M 295.50 423.00 L 295.50 416.00 L 293.50 411.00 L 287.00 407.50 L 224.00 407.50 L 219.00 409.50 L 215.50 416.00 L 216.00 423.50 L 295.50 423.00 Z M 471.00 471.50 L 376.00 471.50 L 375.50 408.00 L 391.50 408.00 L 392.00 455.50 L 407.00 455.50 L 408.00 439.50 L 423.00 439.50 L 423.50 455.00 L 439.00 455.50 L 439.50 424.00 L 455.00 423.50 L 455.50 455.00 L 471.50 456.00 L 471.00 471.50 Z M 100.00 451.50 L 92.00 445.50 L 79.00 440.50 L 64.00 440.50 L 60.00 441.50 L 51.00 445.50 L 43.00 451.50 L 31.50 439.00 L 44.00 429.50 L 57.00 424.50 L 61.00 423.50 L 82.00 423.50 L 99.00 429.50 L 111.50 439.00 L 100.00 451.50 Z M 295.50 455.00 L 295.00 439.50 L 215.50 440.00 L 216.00 455.50 L 295.50 455.00 Z M 78.00 503.50 L 65.00 503.50 L 58.00 500.50 L 50.50 493.00 L 47.50 486.00 L 47.50 473.00 L 50.50 466.00 L 58.00 458.50 L 65.00 455.50 L 78.00 455.50 L 85.00 458.50 L 92.50 466.00 L 95.50 473.00 L 95.50 486.00 L 92.50 493.00 L 85.00 500.50 L 78.00 503.50 Z M 287.50 487.00 L 292.00 485.50 L 294.50 482.00 L 295.50 479.00 L 295.00 471.50 L 215.50 472.00 L 215.50 479.00 L 217.50 484.00 L 224.00 487.50 L 287.50 487.00 Z M 74.50 486.00 L 78.50 482.00 L 78.50 477.00 L 74.00 472.50 L 69.00 472.50 L 64.50 477.00 L 64.50 482.00 L 69.00 486.50 L 74.50 486.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "Internet of Things (IoT)",
        subtext:
          "Our IoT-enabled platforms connect devices, sensors, and systems to deliver real-time monitoring, automation, asset tracking, remote diagnostics, and intelligent operational control.",
      },
      {
        id: 5,
        iconSvg: `<svg width="64" height="64" viewBox="0 -0.5 134 134" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"/><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/><g id="SVGRepo_iconCarrier"> <path d="M37.8932 42.7875C46.3599 63.134 55.1496 84.2621 64.0699 105.703C70.0064 107.099 71.3132 108.453 72.1428 115.109C72.5363 118.254 72.7541 121.418 72.7952 124.586C72.8648 130.335 70.4541 133 64.7334 132.933C54.9022 132.817 45.0755 132.299 35.2448 132.07C31.3199 131.979 27.3819 132.104 23.461 132.326C20.5324 132.492 18.8666 131.73 18.631 128.873C18.0972 123.441 17.91 117.98 18.0704 112.524C18.2772 107.978 21.19 105.76 25.9944 105.447C27.5184 105.347 29.0536 105.397 30.5835 105.389C32.101 105.382 33.6184 105.389 35.676 105.389C34.5793 101.445 33.6841 97.8031 32.5525 94.2359C28.4951 81.4471 24.3575 68.6834 20.2488 55.9104C20.1176 55.4949 19.9318 55.0932 19.8261 54.6718C19.0845 51.7098 19.0707 48.2292 17.4141 45.9307C15.896 43.8245 12.4994 43.1577 10.1202 41.572C-2.30557 33.2897 -3.09316 13.4151 8.57193 4.05769C15.9767 -1.88282 29.154 -1.23308 37.1882 5.56329C38.8045 6.8652 40.2233 8.39493 41.4 10.1045C41.813 10.8636 42.4488 11.4777 43.2218 11.864C43.9947 12.2504 44.8676 12.3904 45.7226 12.2652C58.575 11.3647 71.4406 10.6309 84.2818 9.59458C92.041 8.96843 92.0266 8.76757 94.7996 15.9879C98.6352 15.5456 102.502 15.1689 106.34 14.5959C107.072 14.4863 107.814 13.7019 108.336 13.0548C110.46 10.4202 112.52 7.73183 114.571 5.03691C117.242 1.52353 119.618 0.851447 123.69 2.62684C125.814 3.49406 127.884 4.48761 129.889 5.60207C132.243 6.98366 133.025 9.1916 132.163 11.1153C131.31 13.0187 129.115 13.9172 126.545 13.2004C125.169 12.8464 123.858 12.2769 122.66 11.513C120.785 10.2476 119.51 10.7011 118.239 12.3557C117.339 13.4559 116.372 14.4991 115.344 15.4793C111.962 18.9047 111.777 22.0873 114.647 25.9807C116.721 28.7937 118.734 31.6503 120.686 34.5505C121.703 36.0601 122.842 36.3915 124.58 35.8251C126.426 35.1549 128.361 34.7662 130.323 34.6719C131.373 34.6621 133.14 35.6295 133.31 36.427C133.539 37.5027 132.893 39.4022 132.003 39.9607C129.114 41.7212 126.094 43.256 122.968 44.5511C120.343 45.6774 118.212 44.3542 116.713 42.2769C114.029 38.5613 111.359 34.8137 109.034 30.8744C107.977 29.0858 106.824 28.4321 104.899 28.4242C102.714 28.4676 100.529 28.336 98.3648 28.0304C96.0499 27.6452 94.9795 28.6868 94.1505 30.6157C92.4138 34.6601 92.272 34.5275 87.7801 34.5603C81.6656 34.6056 75.5505 35.155 69.44 35.0854C62.2393 35.0027 55.0374 34.5787 47.8465 34.1009C45.907 33.9697 44.6482 34.1666 43.4865 35.9472C42.0097 38.2142 40.065 40.1786 37.8932 42.7875ZM39.5458 24.7198C39.3299 14.227 31.6435 6.80772 21.3344 7.14245C13.0298 7.4122 7.13781 13.9684 7.25399 22.8047C7.37541 32.0026 13.9139 38.5712 23.0842 38.2621C33.3021 37.9188 40.3997 30.3591 39.5458 24.7198ZM24.4166 45.7306C24.4156 46.2119 24.4655 46.6919 24.5656 47.1627C26.2668 51.994 28.0501 56.7964 29.7034 61.6435C34.4474 75.5526 39.1179 89.4866 43.9072 103.379C44.2353 104.322 45.235 105.604 46.0442 105.7C48.5856 106.001 51.186 105.81 54.0673 105.81L31.251 44.4612L24.4166 45.7306ZM47.1606 28.9158L88.1411 27.7646C87.8477 26.3358 87.6232 25.2994 87.4237 24.2584C87.1979 23.081 86.9794 21.9016 86.7838 20.7188C86.2062 17.2238 86.2114 17.2212 82.6488 17.2336C71.8455 17.2726 61.0424 17.3118 50.2395 17.3512C48.8724 17.3564 47.5046 17.3512 46.1131 17.3512C46.4531 21.1153 46.7662 24.5656 47.1606 28.9158ZM25.7102 124.025H63.2934V113.661H26.3298C26.1099 117.322 25.9111 120.655 25.7102 124.025Z" fill="#154580"/> <path d="M22.1694 30.0825C18.5379 30.0319 15.4058 28.1135 14.5946 25.4343C13.6337 22.2648 14.9595 18.7344 17.9419 16.5272C23.3121 12.5491 28.8594 13.9641 30.6237 19.7622C32.2691 25.1803 28.1867 30.1665 22.1694 30.0825Z" fill="#154580"/> </g></svg>`,
        title: "Automation & RPA",
        subtext:
          "We deploy automation and robotic process automation solutions to eliminate repetitive tasks, streamline workflows, reduce human error, improve productivity, and accelerate operational efficiency.",
      },
      {
        id: 6,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 264.00 511.50 L 247.00 511.50 L 246.00 510.50 L 242.00 510.50 L 233.00 507.50 L 224.00 502.50 L 212.50 492.00 L 207.50 485.00 L 203.50 477.00 L 200.50 466.00 L 200.50 446.00 L 202.50 438.00 L 208.50 426.00 L 222.00 411.50 L 228.00 407.50 L 234.00 404.50 L 239.00 403.50 L 240.50 402.00 L 240.00 313.50 L 190.50 314.00 L 190.50 391.00 L 188.50 395.00 L 184.00 399.50 L 180.00 401.50 L 108.00 401.50 L 102.50 415.00 L 97.50 422.00 L 86.00 432.50 L 77.00 437.50 L 63.00 441.50 L 46.00 441.50 L 28.00 435.50 L 19.00 429.50 L 8.50 418.00 L 2.50 407.00 L -0.50 396.00 L -0.50 376.00 L 4.50 361.00 L 9.50 353.00 L 21.00 341.50 L 27.00 337.50 L 43.00 331.50 L 60.00 330.50 L 61.00 331.50 L 70.00 332.50 L 82.00 337.50 L 88.00 341.50 L 99.50 353.00 L 104.50 361.00 L 108.00 370.50 L 160.50 370.00 L 160.00 313.50 L 101.00 313.50 L 100.00 312.50 L 91.00 312.50 L 90.00 311.50 L 85.00 311.50 L 77.00 309.50 L 63.00 304.50 L 48.00 296.50 L 36.00 287.50 L 24.50 276.00 L 12.50 259.00 L 7.50 249.00 L 2.50 235.00 L 0.50 221.00 L -0.50 220.00 L -0.50 192.00 L 0.50 191.00 L 2.50 177.00 L 7.50 163.00 L 13.50 151.00 L 23.50 137.00 L 38.00 122.50 L 46.00 116.50 L 60.00 108.50 L 77.50 102.00 L 78.50 86.00 L 84.50 66.00 L 91.50 52.00 L 100.50 39.00 L 117.00 22.50 L 130.00 13.50 L 147.00 5.50 L 166.00 0.50 L 171.00 0.50 L 172.00 -0.50 L 196.00 -0.50 L 197.00 0.50 L 203.00 0.50 L 216.00 3.50 L 237.00 12.50 L 248.00 19.50 L 256.00 26.50 L 258.00 26.50 L 260.00 24.50 L 276.00 17.50 L 294.00 12.50 L 311.00 11.50 L 312.00 10.50 L 324.00 10.50 L 325.00 11.50 L 334.00 11.50 L 335.00 12.50 L 340.00 12.50 L 353.00 15.50 L 364.00 19.50 L 380.00 27.50 L 398.00 40.50 L 410.50 53.00 L 417.50 62.00 L 423.50 71.00 L 430.50 85.00 L 435.50 99.00 L 435.50 102.00 L 439.00 104.50 L 444.00 105.50 L 455.00 110.50 L 469.00 119.50 L 487.50 137.00 L 495.50 148.00 L 503.50 163.00 L 510.50 186.00 L 510.50 191.00 L 511.50 192.00 L 511.50 220.00 L 505.50 244.00 L 495.50 264.00 L 486.50 276.00 L 475.00 287.50 L 463.00 296.50 L 446.00 305.50 L 426.00 311.50 L 411.00 312.50 L 410.00 313.50 L 350.50 314.00 L 351.00 370.50 L 403.00 370.50 L 405.50 363.00 L 411.50 353.00 L 423.00 341.50 L 435.00 334.50 L 445.00 331.50 L 450.00 331.50 L 451.00 330.50 L 468.00 331.50 L 478.00 334.50 L 490.00 341.50 L 503.50 356.00 L 506.50 361.00 L 511.50 376.00 L 511.50 396.00 L 510.50 397.00 L 510.50 401.00 L 504.50 415.00 L 499.50 422.00 L 492.00 429.50 L 479.00 437.50 L 465.00 441.50 L 448.00 441.50 L 434.00 437.50 L 420.00 428.50 L 408.50 415.00 L 403.00 401.50 L 331.00 401.50 L 327.00 399.50 L 322.50 395.00 L 320.50 391.00 L 320.50 314.00 L 271.00 313.50 L 270.50 402.00 L 272.00 403.50 L 277.00 404.50 L 283.00 407.50 L 289.00 411.50 L 302.50 426.00 L 306.50 433.00 L 310.50 446.00 L 310.50 466.00 L 307.50 477.00 L 303.50 485.00 L 298.50 492.00 L 291.00 499.50 L 278.00 507.50 L 264.00 511.50 Z M 409.50 282.00 L 426.00 279.50 L 444.00 271.50 L 456.00 262.50 L 468.50 248.00 L 475.50 235.00 L 480.50 217.00 L 480.50 195.00 L 479.50 194.00 L 478.50 186.00 L 470.50 167.00 L 462.50 156.00 L 454.00 147.50 L 437.00 136.50 L 423.00 131.50 L 417.00 130.50 L 411.50 127.00 L 407.50 120.00 L 406.50 111.00 L 402.50 99.00 L 396.50 87.00 L 385.50 72.00 L 373.00 60.50 L 361.00 52.50 L 350.00 47.50 L 337.00 43.50 L 324.00 42.50 L 323.00 41.50 L 312.00 41.50 L 311.00 42.50 L 298.00 43.50 L 280.00 49.50 L 269.00 55.50 L 261.00 61.50 L 251.00 62.50 L 246.00 60.50 L 233.00 47.50 L 223.00 40.50 L 204.00 32.50 L 195.00 31.50 L 194.00 30.50 L 175.00 30.50 L 156.00 35.50 L 137.00 46.50 L 124.50 59.00 L 115.50 73.00 L 110.50 86.00 L 109.50 94.00 L 108.50 95.00 L 108.50 118.00 L 105.50 125.00 L 97.00 130.50 L 88.00 131.50 L 74.00 136.50 L 56.00 148.50 L 48.50 156.00 L 40.50 167.00 L 35.50 177.00 L 31.50 189.00 L 31.50 194.00 L 30.50 195.00 L 30.50 217.00 L 35.50 235.00 L 40.50 245.00 L 49.50 257.00 L 61.00 267.50 L 77.00 276.50 L 89.00 280.50 L 101.00 281.50 L 102.00 282.50 L 409.50 282.00 Z M 59.50 410.00 L 67.00 407.50 L 75.50 399.00 L 78.50 392.00 L 78.50 380.00 L 74.50 372.00 L 68.00 365.50 L 61.00 362.50 L 52.00 361.50 L 41.00 365.50 L 34.50 372.00 L 30.50 380.00 L 30.50 392.00 L 33.50 399.00 L 42.00 407.50 L 49.00 410.50 L 59.50 410.00 Z M 461.50 410.00 L 469.00 407.50 L 477.50 399.00 L 480.50 392.00 L 480.50 380.00 L 476.50 372.00 L 470.00 365.50 L 463.00 362.50 L 454.00 361.50 L 443.00 365.50 L 436.50 372.00 L 432.50 380.00 L 432.50 392.00 L 435.50 399.00 L 444.00 407.50 L 451.00 410.50 L 461.50 410.00 Z M 260.50 480.00 L 268.00 477.50 L 276.50 469.00 L 279.50 462.00 L 279.50 450.00 L 275.50 442.00 L 269.00 435.50 L 262.00 432.50 L 253.00 431.50 L 242.00 435.50 L 235.50 442.00 L 231.50 450.00 L 231.50 462.00 L 234.50 469.00 L 243.00 477.50 L 250.00 480.50 L 260.50 480.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "API & System Integration",
        subtext:
          "We develop secure APIs and integration frameworks that connect CRM, ERP, payment systems, cloud platforms, and third-party services into unified, synchronized digital ecosystems.",
      },
      {
        id: 7,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none"><g id="SVGRepo_bgCarrier" stroke-width="0"/><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/><g id="SVGRepo_iconCarrier"> <path d="M7 9.5L12 12M7 9.5V14.5L12 17M7 9.5L12 7L17 9.5M12 12L17 9.5M12 12V17M17 9.5V14.5L12 17M8 4H6C4.89543 4 4 4.89543 4 6V8M8 20H6C4.89543 20 4 19.1046 4 18V16M16 4H18C19.1046 4 20 4.89543 20 6V8M16 20H18C19.1046 20 20 19.1046 20 18V16" stroke="#154580" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </g></svg>`,
        title: "Cybersecurity & Compliance",
        subtext:
          "We embed security into every solution through encrypted data handling, secure coding practices, identity management, access control, and compliance-aligned architecture, protecting critical business assets.",
      },
      {
        id: 8,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#154580" viewBox="0 0 100 100" version="1.1" xml:space="preserve" stroke="#154580"><g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/><g id="SVGRepo_iconCarrier"> <g id="network"/> <g id="connection"/> <g id="page"/> <g id="support"/> <g id="configuration"/> <g id="cloud_storage"/> <g id="password"/> <g id="search_engine"/> <g id="history"/> <g id="SEO"/> <g id="optimization"/> <g id="backlink"/> <g id="performance"/> <g id="analytics"> <g> <path d="M95.9,22.1c-0.1-0.3-0.4-0.5-0.7-0.5L78.2,19c-0.4-0.1-0.7,0.1-1,0.4c-0.2,0.3-0.3,0.7-0.1,1l2.7,5.5l-22,12.3 c-1.2,0.7-2.6,0.8-4,0.4c-1.3-0.4-2.4-1.3-3.1-2.6l-4.1-8.1c-1.5-3-4.1-5.2-7.3-6.2c-3.2-1-6.5-0.7-9.5,0.8L6.4,34.9 c-1.9,1-2.8,3.2-2.2,5.3c0.4,1.3,1.3,2.4,2.6,3c1.3,0.5,2.7,0.5,3.9-0.2l21.9-12c1.2-0.7,2.6-0.8,3.9-0.4c1.3,0.4,2.4,1.3,3,2.6 l4,8c1.5,3,4.1,5.3,7.4,6.3c1.2,0.4,2.4,0.6,3.7,0.6c2,0,4.1-0.5,5.9-1.5l23.1-12.8l2.1,4.2c0.2,0.3,0.5,0.5,0.9,0.6 c0.3,0,0.7-0.2,0.9-0.5l8.4-14.9C96,22.8,96,22.4,95.9,22.1z M86.7,35.4L85,31.9c-0.1-0.2-0.3-0.4-0.6-0.5 c-0.3-0.1-0.5-0.1-0.8,0.1l-24,13.3c-2.5,1.4-5.3,1.7-8,0.8c-2.7-0.8-4.9-2.7-6.2-5.3l-4-8c-0.9-1.7-2.4-3-4.2-3.6 c-0.7-0.2-1.4-0.3-2.1-0.3c-1.2,0-2.3,0.3-3.4,0.9l-21.9,12c-0.7,0.4-1.5,0.4-2.2,0.1c-0.7-0.3-1.3-0.9-1.5-1.7 c-0.3-1.2,0.2-2.4,1.3-3L31,24.2c2.5-1.3,5.3-1.5,7.9-0.7c2.7,0.9,4.8,2.7,6.1,5.2l4.1,8.1c0.9,1.8,2.4,3,4.3,3.6 c1.9,0.6,3.8,0.4,5.5-0.6l22.8-12.7c0.5-0.3,0.6-0.8,0.4-1.3l-2.3-4.6l13.6,2.1L86.7,35.4z"/> <path d="M17,46H5c-0.6,0-1,0.4-1,1v33c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V47C18,46.4,17.6,46,17,46z M16,79H6V48h10V79z"/> <path d="M61,51H49c-0.6,0-1,0.4-1,1v28c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V52C62,51.4,61.6,51,61,51z M60,79H50V53h10V79z"/> <path d="M39,36H27c-0.6,0-1,0.4-1,1v43c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V37C40,36.4,39.6,36,39,36z M38,79H28V38h10V79z"/> <path d="M83,44H71c-0.6,0-1,0.4-1,1v35c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V45C84,44.4,83.6,44,83,44z M82,79H72V46h10V79z"/> </g> </g> <g id="security"/> <g id="dark_web"/> <g id="video_player"/> <g id="upload_download"/> <g id="incognito_tab"/> <g id="bookmark"/> </g>
</svg>`,
        title: "DevOps & Continuous Delivery",
        subtext:
          "We implement DevOps practices, including CI/CD pipelines, containerization, infrastructure automation, monitoring, and continuous deployment to accelerate releases and ensure stable software performance.",
      },
      {
        id: 9,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 264.00 511.50 L 247.00 511.50 L 246.00 510.50 L 242.00 510.50 L 233.00 507.50 L 224.00 502.50 L 212.50 492.00 L 207.50 485.00 L 203.50 477.00 L 200.50 466.00 L 200.50 446.00 L 202.50 438.00 L 208.50 426.00 L 222.00 411.50 L 228.00 407.50 L 234.00 404.50 L 239.00 403.50 L 240.50 402.00 L 240.00 313.50 L 190.50 314.00 L 190.50 391.00 L 188.50 395.00 L 184.00 399.50 L 180.00 401.50 L 108.00 401.50 L 102.50 415.00 L 97.50 422.00 L 86.00 432.50 L 77.00 437.50 L 63.00 441.50 L 46.00 441.50 L 28.00 435.50 L 19.00 429.50 L 8.50 418.00 L 2.50 407.00 L -0.50 396.00 L -0.50 376.00 L 4.50 361.00 L 9.50 353.00 L 21.00 341.50 L 27.00 337.50 L 43.00 331.50 L 60.00 330.50 L 61.00 331.50 L 70.00 332.50 L 82.00 337.50 L 88.00 341.50 L 99.50 353.00 L 104.50 361.00 L 108.00 370.50 L 160.50 370.00 L 160.00 313.50 L 101.00 313.50 L 100.00 312.50 L 91.00 312.50 L 90.00 311.50 L 85.00 311.50 L 77.00 309.50 L 63.00 304.50 L 48.00 296.50 L 36.00 287.50 L 24.50 276.00 L 12.50 259.00 L 7.50 249.00 L 2.50 235.00 L 0.50 221.00 L -0.50 220.00 L -0.50 192.00 L 0.50 191.00 L 2.50 177.00 L 7.50 163.00 L 13.50 151.00 L 23.50 137.00 L 38.00 122.50 L 46.00 116.50 L 60.00 108.50 L 77.50 102.00 L 78.50 86.00 L 84.50 66.00 L 91.50 52.00 L 100.50 39.00 L 117.00 22.50 L 130.00 13.50 L 147.00 5.50 L 166.00 0.50 L 171.00 0.50 L 172.00 -0.50 L 196.00 -0.50 L 197.00 0.50 L 203.00 0.50 L 216.00 3.50 L 237.00 12.50 L 248.00 19.50 L 256.00 26.50 L 258.00 26.50 L 260.00 24.50 L 276.00 17.50 L 294.00 12.50 L 311.00 11.50 L 312.00 10.50 L 324.00 10.50 L 325.00 11.50 L 334.00 11.50 L 335.00 12.50 L 340.00 12.50 L 353.00 15.50 L 364.00 19.50 L 380.00 27.50 L 398.00 40.50 L 410.50 53.00 L 417.50 62.00 L 423.50 71.00 L 430.50 85.00 L 435.50 99.00 L 435.50 102.00 L 439.00 104.50 L 444.00 105.50 L 455.00 110.50 L 469.00 119.50 L 487.50 137.00 L 495.50 148.00 L 503.50 163.00 L 510.50 186.00 L 510.50 191.00 L 511.50 192.00 L 511.50 220.00 L 505.50 244.00 L 495.50 264.00 L 486.50 276.00 L 475.00 287.50 L 463.00 296.50 L 446.00 305.50 L 426.00 311.50 L 411.00 312.50 L 410.00 313.50 L 350.50 314.00 L 351.00 370.50 L 403.00 370.50 L 405.50 363.00 L 411.50 353.00 L 423.00 341.50 L 435.00 334.50 L 445.00 331.50 L 450.00 331.50 L 451.00 330.50 L 468.00 331.50 L 478.00 334.50 L 490.00 341.50 L 503.50 356.00 L 506.50 361.00 L 511.50 376.00 L 511.50 396.00 L 510.50 397.00 L 510.50 401.00 L 504.50 415.00 L 499.50 422.00 L 492.00 429.50 L 479.00 437.50 L 465.00 441.50 L 448.00 441.50 L 434.00 437.50 L 420.00 428.50 L 408.50 415.00 L 403.00 401.50 L 331.00 401.50 L 327.00 399.50 L 322.50 395.00 L 320.50 391.00 L 320.50 314.00 L 271.00 313.50 L 270.50 402.00 L 272.00 403.50 L 277.00 404.50 L 283.00 407.50 L 289.00 411.50 L 302.50 426.00 L 306.50 433.00 L 310.50 446.00 L 310.50 466.00 L 307.50 477.00 L 303.50 485.00 L 298.50 492.00 L 291.00 499.50 L 278.00 507.50 L 264.00 511.50 Z M 409.50 282.00 L 426.00 279.50 L 444.00 271.50 L 456.00 262.50 L 468.50 248.00 L 475.50 235.00 L 480.50 217.00 L 480.50 195.00 L 479.50 194.00 L 478.50 186.00 L 470.50 167.00 L 462.50 156.00 L 454.00 147.50 L 437.00 136.50 L 423.00 131.50 L 417.00 130.50 L 411.50 127.00 L 407.50 120.00 L 406.50 111.00 L 402.50 99.00 L 396.50 87.00 L 385.50 72.00 L 373.00 60.50 L 361.00 52.50 L 350.00 47.50 L 337.00 43.50 L 324.00 42.50 L 323.00 41.50 L 312.00 41.50 L 311.00 42.50 L 298.00 43.50 L 280.00 49.50 L 269.00 55.50 L 261.00 61.50 L 251.00 62.50 L 246.00 60.50 L 233.00 47.50 L 223.00 40.50 L 204.00 32.50 L 195.00 31.50 L 194.00 30.50 L 175.00 30.50 L 156.00 35.50 L 137.00 46.50 L 124.50 59.00 L 115.50 73.00 L 110.50 86.00 L 109.50 94.00 L 108.50 95.00 L 108.50 118.00 L 105.50 125.00 L 97.00 130.50 L 88.00 131.50 L 74.00 136.50 L 56.00 148.50 L 48.50 156.00 L 40.50 167.00 L 35.50 177.00 L 31.50 189.00 L 31.50 194.00 L 30.50 195.00 L 30.50 217.00 L 35.50 235.00 L 40.50 245.00 L 49.50 257.00 L 61.00 267.50 L 77.00 276.50 L 89.00 280.50 L 101.00 281.50 L 102.00 282.50 L 409.50 282.00 Z M 59.50 410.00 L 67.00 407.50 L 75.50 399.00 L 78.50 392.00 L 78.50 380.00 L 74.50 372.00 L 68.00 365.50 L 61.00 362.50 L 52.00 361.50 L 41.00 365.50 L 34.50 372.00 L 30.50 380.00 L 30.50 392.00 L 33.50 399.00 L 42.00 407.50 L 49.00 410.50 L 59.50 410.00 Z M 461.50 410.00 L 469.00 407.50 L 477.50 399.00 L 480.50 392.00 L 480.50 380.00 L 476.50 372.00 L 470.00 365.50 L 463.00 362.50 L 454.00 361.50 L 443.00 365.50 L 436.50 372.00 L 432.50 380.00 L 432.50 392.00 L 435.50 399.00 L 444.00 407.50 L 451.00 410.50 L 461.50 410.00 Z M 260.50 480.00 L 268.00 477.50 L 276.50 469.00 L 279.50 462.00 L 279.50 450.00 L 275.50 442.00 L 269.00 435.50 L 262.00 432.50 L 253.00 431.50 L 242.00 435.50 L 235.50 442.00 L 231.50 450.00 L 231.50 462.00 L 234.50 469.00 L 243.00 477.50 L 250.00 480.50 L 260.50 480.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "Scalable Architecture & Microservices",
        subtext:
          "We design modular, microservices-based architectures enabling flexibility, fault isolation, independent deployments, seamless integrations, performance optimization, and scalable systems that grow with business expansion.",
      },
    ],
  },

  engagement_models: {
    title:
      "Navigate Custom Software Development Challenges in UAE’s Fast-Moving Market",
    cards: [
      {
        label: "Regulatory & Compliance Complexity",
        description:
          "The UAE enforces evolving data protection and sector-specific regulations. We design software architectures that incorporate security, access control, and compliance-ready frameworks from the ground up.",
        iconSvg: "/images/placeholders/compliance.webp",
      },
      {
        label: "Rapid Market Growth & Scalability",
        description:
          "Businesses must scale quickly to meet increasing demand. We build cloud-native, microservices-based systems that support growing user bases and transaction volumes without compromising performance.",
        iconSvg: "/images/placeholders/market-growth.webp",
      },
      {
        label: "Integration Across Multiple Systems",
        description:
          "Organizations often rely on CRM, ERP, payment gateways, and third-party tools. We ensure seamless API integration and data synchronization to eliminate silos and improve operational efficiency.",
        iconSvg: "/images/placeholders/integrations.webp",
      },
      {
        label: "Cybersecurity & Data Protection Risks",
        description:
          "Security is critical in a digitally advanced market. We implement encrypted data handling, secure coding standards, and proactive monitoring to safeguard your systems.",
        iconSvg: "/images/placeholders/cybersecurity.webp",
      },
      {
        label: "Time-to-Market Pressure",
        description:
          "In competitive industries, speed matters. Our agile development methodology ensures faster releases, iterative improvements, and transparent collaboration.",
        iconSvg: "/images/placeholders/ttm.webp",
      },
    ],
  },

  ways_of_engagement: {
    title: "Ways of Engagement",
    cards: [
      {
        header: "Hire Developers",
        body: "Hire software developers in UAE qualified, skilled, and vetted for their technical expertise and business acumen, who integrate into your teams swiftly",
        icon: Users,
      },
      {
        header: "Dedicated Development Teams",
        body: "Get your dedicated custom software development team that acts like your own to build an app, software, or scale your tech product.",
        icon: Layers,
      },
      {
        header: "Consulting CTO & CPO",
        body: "Turn your ideas into viable and market-fit digital products with expert guidance from our technical specialists, founders, and CTO.",
        icon: LightbulbIcon,
      },
    ],
  },

  cta_block_2: {
    title:
      "Can Your Software Handle 3x Growth while Improving Productivity & Accuracy?<br>If Not! Then let’s talk how it can.",
    email: "hello@shurutech.com",
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "What is custom software development?",
        a: "Custom software development is the process of designing, developing, and deploying software solutions tailored to a specific business’s requirements, workflows, and objectives. Unlike off-the-shelf software, custom solutions are built to align precisely with operational needs, scalability goals, and integration requirements.",
      },
      {
        q: "Why choose custom software development in UAE?",
        a: "Businesses in the UAE operate in a fast-growing, compliance-driven environment. Custom software development ensures scalability, data security, regulatory alignment, and seamless integration with existing systems, helping organizations stay competitive in Dubai, Abu Dhabi, and across the Emirates.",
      },
      {
        q: "How much does custom software development cost in UAE?",
        a: "The cost of custom software development in UAE depends on project complexity, features, integrations, technology stack, and development timeline. Small projects may start from moderate budgets, while enterprise systems require larger investments. A detailed consultation helps provide accurate cost estimation.",
      },
      {
        q: "How long does it take to develop custom software?",
        a: "Development timelines vary based on scope and complexity. A minimum viable product (MVP) may take 2–4 months, while enterprise-grade systems can take 6–12 months or more. Agile development ensures phased releases and faster time-to-market.",
      },
      {
        q: "What industries benefit from custom software development in UAE?",
        a: "Industries including finance, healthcare, logistics, retail, real estate, government, and manufacturing benefit significantly from custom software solutions that streamline operations, improve data management, and enhance scalability.",
      },
      {
        q: "What is the difference between custom software and off-the-shelf software?",
        a: "Off-the-shelf software is designed for general use and may not fully match specific business needs. Custom software is built specifically for your organization, offering better flexibility, integration capability, performance optimization, and long-term scalability.",
      },
      {
        q: "Do you provide software integration services?",
        a: "Yes. Custom software can be integrated with ERP systems, CRM platforms, payment gateways, cloud infrastructure, and third-party APIs to create a unified, synchronized digital ecosystem.",
      },
      {
        q: "Do you offer post-launch support and maintenance?",
        a: "Yes. Ongoing maintenance includes performance monitoring, security updates, feature enhancements, bug fixes, and system optimization to ensure long-term reliability and scalability.",
      },
      {
        q: "What is enterprise software development?",
        a: "Enterprise software development focuses on building large-scale systems that manage complex business operations across departments, including finance, HR, logistics, and data management, with high security and scalability standards.",
      },
      {
        q: "Can startups benefit from custom software development?",
        a: "Absolutely. Startups can develop MVPs, scalable SaaS platforms, and innovative digital products tailored to market demands, allowing faster validation and growth.",
      },
      {
        q: "Can custom software integrate with legacy systems?",
        a: "Yes. Custom software can be designed to integrate with legacy platforms through API development, middleware solutions, and structured data migration processes.",
      },
      {
        q: "What are the benefits of custom CRM development?",
        a: "Custom CRM systems help businesses manage leads, automate sales processes, track customer interactions, generate reports, and improve customer retention through personalized engagement strategies.",
      },
      {
        q: "How do UAE data protection laws impact custom software development?",
        a: "Custom software in the UAE must align with data protection regulations, including secure data storage, access controls, and audit mechanisms. Systems should be designed with encryption, role-based permissions, and structured data governance to reduce compliance risks and improve regulatory readiness.",
      },
      {
        q: "How can custom software reduce operational costs for UAE enterprises?",
        a: "Custom software reduces dependency on multiple SaaS tools, eliminates manual workflows, automates repetitive tasks, and improves system integrations, often reducing operational inefficiencies by 20–40% over time.",
      },
      {
        q: "What are the risks of using off-the-shelf software in UAE’s competitive market?",
        a: "Off-the-shelf solutions often limit scalability, restrict integrations, and create dependency on external vendors. They may also lack the flexibility required for regulatory alignment and rapid business growth.",
      },
      {
        q: "What is the typical ROI of custom software development?",
        a: "While ROI varies by industry, businesses often experience measurable returns through efficiency gains, reduced manual processes, improved customer engagement, and scalable revenue growth within 12–24 months.",
      },
    ],
  },
  whyUs: {
    heading: "Why Choose Shuru as Your Custom Software Development Company?",
    items: [
      {
        title: "Top 1% Tech Talent",
        blurb:
          "Hire top tech talent who have unmatched technical expertise and years of experience in building reliable applications for startups, enterprises, and SMBs.",
        icon: <Award />,
      },
      {
        title: "High Ownership",
        blurb:
          "Partner with a software development company Dubai who take full accountability of your project from day one so you get a sustainable and growth-ready product.",
        icon: <Target />,
      },
      {
        title: "Rigorous Team Curation",
        blurb:
          "Join hands with Shuru, where teams are not made on guesswork or availability. They are handpicked by our leaders, matching your skill requirements and working style.",
        icon: <BadgeCheck />,
      },
      {
        title: "Experimental Mindset",
        blurb:
          "Innovation is at the heart of our custom software development services in UAE, where we build applications that give you a competitive edge and make you a pioneer in your industry.",
        icon: <Puzzle />,
      },
      {
        title: "Quick Development",
        blurb:
          "Hire a custom software development company in UAE where the development roadmap is clear, and the timeline is met, ensuring faster product development so you don’t miss the market gap.",
        icon: <Crown />,
      },
      {
        title: "Flexible Hiring Models",
        blurb:
          "Engage at your own convenience and budget by choosing from our range of flexible engagement models.",
        icon: <Bot />,
      },
    ],
  },
};
