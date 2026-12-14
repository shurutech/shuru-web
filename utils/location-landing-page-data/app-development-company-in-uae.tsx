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

export const appDevUAE: LocationLandingData = {
  slug: "app-development-company-uae",

  metadata: {
    title: "App Development Company in UAE",
    description:
      "Partner with a trusted app development company in UAE to build powerful mobile apps for iOS, Android, and cross-platform solutions.",
  },

  landing: {
    title: "App Development Company in UAE",
    subtitle:
      "We are a leading app development company in UAE supporting startups and enterprises in building cutting-edge apps for iOS, Android, and cross-platform. Our team not only builds apps that are visually appealing but also highly functional, driving record downloads, conversions, and ROI.",
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  data_points: {
    title: "Build Smart Apps For Real Business Impact",
    subtitle:
      "Design and develop high-performance iOS, Android & cross-platform apps with the UAE’s trusted experts.",
    desc: "App development in 2026 has made a dramatic transformation from its predecessors. Today, we have apps that sell your products, automate complex business processes, manage daily operations, and integrate intelligent systems to simplify and streamline your business workflows. Apps are powerhouses of brand building, revenue generation, customer loyalty, and business management. Get our app development services in UAE, so you can have one app with high-end features like AI recommendations, personalizations, AI chatbots, virtual assistants, and agentic workflows to bring real business value. Hire Shuru, the trusted app development company in Dubai, UAE, to build next-gen apps that accelerate business growth.",
    bars: [
      { text: "40% increase in user retention", fill_value: "40%" },
      { text: "55% more order value", fill_value: "55%" },
      { text: "60% improved operational efficiency", fill_value: "60%" },
    ],
    img: "/images/ai.jpg",
  },

  service_section: {
    title: "Our App Development Services",
    data: [
      {
        label: "Custom Mobile App Development",
        description:
          "We provide custom mobile app development in UAE for businesses looking to build unique applications tailored to their goals and target audience. Our developers create high-performance apps with scalable architecture, modern design, and advanced functionality to ensure long-term success.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone-icon lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
      },
      {
        label: "iOS App Development",
        description:
          "Our team specializes in iOS app development for iPhone and iPad devices using modern technologies such as Swift and Objective-C. We build secure, reliable, and feature-rich iOS applications that deliver a seamless experience for Apple users.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box-icon lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
      },
      {
        label: "Android App Development",
        description:
          "We offer professional Android app development services in UAE, creating robust applications that run smoothly across a wide range of Android devices. Our developers focus on performance, usability, and scalability to ensure the best user experience.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
      },
      {
        label: "Cross-Platform App Development",
        description:
          "Our cross-platform app development services allow businesses to launch apps on both Android and iOS using a single codebase. Using technologies like Flutter and React Native, we develop cost-effective applications while maintaining high performance and functionality.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor-smartphone-icon lucide-monitor-smartphone"><path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/></svg>`,
      },
      {
        label: "UI/UX Design for Mobile Apps",
        description:
          "Great design is essential for a successful application. Our UI/UX design experts create intuitive, engaging, and visually appealing interfaces that enhance usability and improve user retention.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-ruler-icon lucide-pencil-ruler"><path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>`,
      },
      {
        label: "Enterprise App Development",
        description:
          "We build powerful enterprise mobile applications that help organizations streamline operations, improve productivity, and manage business processes more efficiently. Our solutions are scalable and secure to meet complex enterprise requirements.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building2-icon lucide-building-2"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>`,
      },
      {
        label: "App Testing and Quality Assurance",
        description:
          "Our mobile app testing and quality assurance services ensure that every application performs flawlessly. We conduct rigorous testing to identify and resolve bugs, improve performance, and deliver a stable user experience.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hat-glasses-icon lucide-hat-glasses"><path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/></svg>`,
      },
      {
        label: "App Maintenance and Support",
        description:
          "After launch, we provide ongoing app maintenance and support services to keep your application updated, secure, and optimized. Our team continuously monitors performance, implements updates, and ensures smooth functionality.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cog-icon lucide-cog"><path d="M11 10.27 7 3.34"/><path d="m11 13.73-4 6.93"/><path d="M12 22v-2"/><path d="M12 2v2"/><path d="M14 12h8"/><path d="m17 20.66-1-1.73"/><path d="m17 3.34-1 1.73"/><path d="M2 12h2"/><path d="m20.66 17-1.73-1"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m3.34 7 1.73 1"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8"/></svg>`,
      },
      {
        label: "App Consulting and Strategy",
        description:
          "Our mobile app development consulting services help businesses validate their ideas, define the right technology stack, and plan the development process effectively. We guide you through every stage of your app journey to ensure the best results.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake-icon lucide-handshake"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
      },
    ],
  },

  our_process: {
    title:
      "Delivering Digital Excellence Across Industries with Our App Development Services",
    subtitle:
      "We are a leading mobile app development company in UAE with teams who have hands-on experience in building custom apps across diverse industry use cases. Our app development expertise has enabled reputed brands across key industries in UAE to build a strong brand presence and deliver quality services, winning customer trust and boosting ROI.",
    items: [
      {
        id: "On-Demand App Development",
        title: "On-Demand App Development",
        body: "Hire top app developers in UAE to build service-based on-demand apps that connect users to services instantly. We are professional app developers in Dubai who understand the competitive market of on-demand apps in the region and can build you a robust app for your business success.",
        bullets: [
          "Ride booking apps",
          "Food delivery apps",
          "Marketplace apps",
          "Telemedicine apps",
          "Fleet management apps",
        ],
        iconSvg: INDUSTRY_ICONS.on_demand,
      },
      {
        id: "Fintech App Development",
        title: "Fintech App Development",
        body: "Hire the best app development company in UAE to build secure and scalable Fintech apps for banking and payment companies. We have a long history of building reputable Fintech apps that equip businesses to offer a safe platform for faster, cheaper, risk-free, and smarter transactions.",
        bullets: [
          "Digital Wallet Apps",
          "Mobile Banking Apps",
          "Investment & Trading Apps",
          "Peer-to-Peer Payment Apps",
          "Personal Finance Management Apps",
          "Lending & Loan Apps",
        ],
        iconSvg: INDUSTRY_ICONS.finance,
      },
      {
        id: "Healthcare App Development",
        title: "Healthcare App Development",
        body: "Partner with a credible mobile app development company in UAE to build a healthcare app tailored to your clinical workflows. Our custom app development services enable healthcare organizations to build top-notch apps that bring healthcare services on patient’s fingertips and automate clinical administrative processes to reduce staff workload.",
        bullets: [
          "Telemedicine Apps",
          "Appointment Booking Apps",
          "Health Monitoring Apps",
          "Electronic Health Record (EHR) Apps",
          "Medication Reminder Apps",
          "Mental Health Apps",
        ],
        iconSvg: INDUSTRY_ICONS.healthcare,
      },
      {
        id: "Retail & e-Commerce",
        title: "Retail & e-Commerce",
        body: "Leverage our custom mobile app development services in UAE to build iOS, Android, or cross-platform apps for your retail and e-commerce business. Our team is expert in developing apps that build you a million-dollar business, responsive, scalable, smart feature-equipped, and intelligent automation.",
        bullets: [
          "Online Shopping Apps",
          "Marketplace Apps",
          "Retail Loyalty Apps",
          "Inventory Management Apps",
          "On-Demand Delivery Apps",
          "Customer Experience Apps",
        ],
        iconSvg: INDUSTRY_ICONS.retail,
      },
      {
        id: "Supply Chain & Logistics",
        title: "Supply Chain & Logistics",
        body: "Partner with Shuru, an app development company in UAE that is known for its intelligent logistics and supply chain app development. We build apps that automate, streamline, and simplify your logistics workflows, inventory management, vendor handling, and payments.",
        bullets: [
          "Fleet Management Apps",
          "Shipment Tracking Apps",
          "Warehouse Management Apps",
          "Delivery Management Apps",
          "Logistics Marketplace Apps",
          "Route Optimization Apps",
        ],
        iconSvg: INDUSTRY_ICONS.logistics,
      },
      {
        id: "AgriTech",
        title: "AgriTech",
        body: "Onboard mobile app developers in Dubai to build Agritech apps that support farmers and agriculture entrepreneurs in transforming traditional agriculture into high-revenue businesses. From helping them boost their yield to data-backed decision making, handling climate changes, controlling pests, picking out the best crops, monitoring soil nutrition levels, and more, we merge intelligent technology with agriculture to bring out tangible results for businesses.",
        bullets: [
          "Farm Management Apps",
          "Crop Monitoring Apps",
          "Agriculture Marketplace Apps",
          "Weather Forecast Apps for Farmers",
          "Livestock Management Apps",
          "Agricultural Supply Chain Apps",
        ],
        iconSvg: INDUSTRY_ICONS.agritech,
      },
      {
        id: "Real Estate App Development",
        title: "Real Estate App Development",
        body: "Join hands with the best custom app development company in Dubai, UAE, to build apps tailored to your real estate business needs. We help you turn your business challenges into opportunities for growth with our app development services. Boost customer experience, get valuable insights from data, manage brokers, handle property documentations, and streamline property renting & selling workflows with smart apps.",
        bullets: [
          "Property Listing Apps",
          "Property Management Apps",
          "Virtual Property Tour Apps",
          "Real Estate Marketplace Apps",
          "Property Investment Apps",
          "Real Estate CRM Apps",
        ],
        iconSvg: INDUSTRY_ICONS.real_estate,
      },
    ],
  },

  cta_block_1: {
    title:
      "Are You Ready to Build an App that Builds the Business?<br>Let’s Talk",
    email: "hello@shurutech.com",
  },

  our_benefits: {
    title: "Benefits of Hiring an App Development Company in UAE",
    cards: [
      {
        label: "UAE Market Expertise",
        description:
          "The best app development companies in UAE, like Shuru, have an in-depth understanding of local market trends, user demands, competitors, and business dynamics. These help the team build apps that align with the regional market sentiments and user expectations.",
        image: "/images/icons/badge-check.svg",
      },
      {
        label: "Compliance with UAE Regulations",
        description:
          "Hiring an app development company in UAE gets you experts on your team who have knowledge of local data protection, compliance regulations, and industry-specific laws. This ensures that your application follows the necessary legal and security standards.",
        image: "/images/icons/insurance.svg",
      },
      {
        label: "Multilingual App Development",
        description:
          "Catering to the diverse market in the UAE, where people from across the world have settled, can be difficult. Hiring mobile app developers with experience building multilingual apps can be quite helpful in this scenario.",
        image: "/images/icons/code.svg",
      },
      {
        label: "Expertise in High-Growth UAE Industries",
        description:
          "App development companies in the UAE have extensive experience building solutions for key regional sectors such as real estate, fintech, tourism, logistics, and e-commerce. This industry expertise allows them to develop apps that address real business challenges.",
        image: "/images/icons/customer.svg",
      },
      {
        label: "Support for Government Digital Initiatives",
        description:
          "The UAE government actively promotes digital transformation through initiatives like smart city programs and digital services. Hire a mobile app development company in Dubai, UAE who is well-positioned to build solutions that align with these initiatives.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "Customized Solutions for Your Business",
        description:
          "Shuru offers custom app development services enabling businesses to build applications tailored to their business needs, market trends, industry requirements, and user preferences. This helps create solutions that address your growth and scalability needs.",
        image: "/images/icons/voice.svg",
      },
    ],
  },

  tech_deployed: {
    title: "Technologies We Are Experts At",
    subtitle: "",
    cards: [
      {
        id: 0,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone-icon lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
        title: "Mobile App Development Technologies",
        subtext:
          "We build high-performance mobile applications for iOS and Android using modern frameworks and cross-platform technologies that ensure scalability, speed, and seamless user experience.",
      },
      {
        id: 1,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-laptop-icon lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>`,
        title: "Frontend Technologies",
        subtext:
          "Our frontend technologies help create responsive, interactive interfaces that deliver smooth navigation, engaging design, and consistent performance across devices and platforms.",
      },
      {
        id: 2,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 486.00 503.50 L 361.00 503.50 L 354.00 500.50 L 346.50 493.00 L 343.50 486.00 L 343.50 393.00 L 346.50 386.00 L 354.00 378.50 L 362.50 375.00 L 323.00 335.50 L 311.00 344.50 L 293.00 353.50 L 280.00 357.50 L 263.50 360.00 L 264.00 391.50 L 294.00 391.50 L 301.00 394.50 L 308.50 402.00 L 310.50 406.00 L 311.50 409.00 L 311.50 486.00 L 308.50 493.00 L 301.00 500.50 L 294.00 503.50 L 217.00 503.50 L 214.00 502.50 L 210.00 500.50 L 202.50 493.00 L 199.50 486.00 L 199.50 409.00 L 202.50 402.00 L 210.00 394.50 L 214.00 392.50 L 217.00 391.50 L 247.50 391.00 L 247.50 360.00 L 231.00 357.50 L 218.00 353.50 L 200.00 344.50 L 188.00 335.50 L 133.00 389.50 L 121.50 377.00 L 175.50 323.00 L 166.50 311.00 L 157.50 293.00 L 153.50 280.00 L 151.00 263.50 L 120.00 263.50 L 119.50 294.00 L 118.50 297.00 L 116.50 301.00 L 109.00 308.50 L 102.00 311.50 L 25.00 311.50 L 18.00 308.50 L 10.50 301.00 L 7.50 294.00 L 7.50 217.00 L 10.50 210.00 L 18.00 202.50 L 25.00 199.50 L 102.00 199.50 L 105.00 200.50 L 109.00 202.50 L 116.50 210.00 L 119.50 217.00 L 119.50 247.00 L 151.00 247.50 L 153.50 231.00 L 157.50 218.00 L 163.50 205.00 L 175.50 188.00 L 138.00 150.50 L 128.00 157.50 L 109.00 165.50 L 101.00 166.50 L 100.00 167.50 L 75.00 167.50 L 57.00 162.50 L 47.00 157.50 L 38.00 151.50 L 23.50 137.00 L 18.50 130.00 L 12.50 118.00 L 9.50 109.00 L 8.50 101.00 L 7.50 100.00 L 7.50 75.00 L 12.50 57.00 L 18.50 45.00 L 31.00 29.50 L 45.00 18.50 L 57.00 12.50 L 75.00 7.50 L 100.00 7.50 L 101.00 8.50 L 109.00 9.50 L 118.00 12.50 L 130.00 18.50 L 137.00 23.50 L 151.50 38.00 L 157.50 47.00 L 162.50 57.00 L 167.50 75.00 L 167.50 100.00 L 166.50 101.00 L 165.50 109.00 L 157.50 128.00 L 150.50 138.00 L 188.00 175.50 L 200.00 166.50 L 218.00 157.50 L 231.00 153.50 L 247.50 151.00 L 247.00 119.50 L 217.00 119.50 L 210.00 116.50 L 202.50 109.00 L 200.50 105.00 L 199.50 102.00 L 199.50 25.00 L 202.50 18.00 L 210.00 10.50 L 217.00 7.50 L 294.00 7.50 L 297.00 8.50 L 301.00 10.50 L 308.50 18.00 L 311.50 25.00 L 311.50 102.00 L 308.50 109.00 L 301.00 116.50 L 297.00 118.50 L 294.00 119.50 L 263.50 120.00 L 263.50 151.00 L 280.00 153.50 L 293.00 157.50 L 306.00 163.50 L 323.00 175.50 L 386.50 112.00 L 376.00 108.50 L 369.00 103.50 L 364.50 98.00 L 359.50 87.00 L 359.50 72.00 L 360.50 68.00 L 366.50 58.00 L 374.00 51.50 L 383.50 48.00 L 386.50 36.00 L 392.50 26.00 L 402.00 16.50 L 408.00 12.50 L 422.00 7.50 L 441.00 7.50 L 448.00 9.50 L 461.00 16.50 L 470.50 26.00 L 476.50 36.00 L 479.50 48.00 L 485.00 49.50 L 493.00 54.50 L 499.50 62.00 L 501.50 66.00 L 503.50 72.00 L 503.50 87.00 L 501.50 93.00 L 496.50 101.00 L 487.00 108.50 L 479.00 111.50 L 412.00 111.50 L 335.50 188.00 L 344.50 200.00 L 353.50 218.00 L 357.50 231.00 L 360.00 247.50 L 391.50 247.00 L 391.50 217.00 L 394.50 210.00 L 402.00 202.50 L 406.00 200.50 L 409.00 199.50 L 486.00 199.50 L 493.00 202.50 L 500.50 210.00 L 503.50 217.00 L 503.50 294.00 L 502.50 297.00 L 500.50 301.00 L 493.00 308.50 L 486.00 311.50 L 409.00 311.50 L 402.00 308.50 L 394.50 301.00 L 392.50 297.00 L 391.50 294.00 L 391.00 263.50 L 360.00 263.50 L 357.50 280.00 L 353.50 293.00 L 347.50 306.00 L 335.50 323.00 L 388.00 375.50 L 486.00 375.50 L 493.00 378.50 L 500.50 386.00 L 503.50 393.00 L 503.50 486.00 L 500.50 493.00 L 493.00 500.50 L 486.00 503.50 Z M 143.50 117.00 L 147.50 109.00 L 150.50 98.00 L 150.50 77.00 L 148.50 69.00 L 143.50 57.00 L 136.50 47.00 L 128.00 38.50 L 118.00 31.50 L 109.00 27.50 L 98.00 24.50 L 89.00 24.50 L 87.00 23.50 L 86.00 24.50 L 72.00 25.50 L 57.00 31.50 L 47.00 38.50 L 38.50 47.00 L 31.50 57.00 L 27.50 66.00 L 24.50 77.00 L 24.50 98.00 L 27.50 109.00 L 32.00 117.50 L 33.50 117.00 L 40.50 107.00 L 49.00 99.50 L 62.50 92.00 L 58.50 87.00 L 55.50 79.00 L 55.50 64.00 L 57.50 58.00 L 62.50 50.00 L 70.00 43.50 L 80.00 39.50 L 95.00 39.50 L 105.00 43.50 L 112.50 50.00 L 116.50 56.00 L 119.50 64.00 L 119.50 79.00 L 116.50 87.00 L 112.50 92.00 L 126.00 99.50 L 133.50 106.00 L 141.50 117.00 L 143.50 117.00 Z M 295.50 39.00 L 295.50 32.00 L 293.50 27.00 L 287.00 23.50 L 224.00 23.50 L 219.00 25.50 L 215.50 32.00 L 216.00 39.50 L 295.50 39.00 Z M 471.50 95.00 L 476.00 94.50 L 480.00 92.50 L 484.50 88.00 L 486.50 84.00 L 486.50 75.00 L 484.50 71.00 L 480.00 66.50 L 476.00 64.50 L 467.00 64.50 L 463.00 66.50 L 458.50 71.00 L 456.50 75.00 L 456.00 79.50 L 439.50 79.00 L 439.50 72.00 L 443.50 62.00 L 450.00 54.50 L 461.00 48.50 L 461.50 45.00 L 458.50 39.00 L 451.00 30.50 L 439.00 24.50 L 425.00 24.50 L 421.00 25.50 L 412.00 30.50 L 406.50 36.00 L 401.50 45.00 L 400.50 55.00 L 399.50 56.00 L 399.50 63.00 L 387.00 64.50 L 383.00 66.50 L 378.50 71.00 L 376.50 75.00 L 376.50 84.00 L 378.50 88.00 L 383.00 92.50 L 387.00 94.50 L 391.00 94.50 L 392.00 95.50 L 471.50 95.00 Z M 295.50 71.00 L 295.00 55.50 L 215.50 56.00 L 216.00 71.50 L 295.50 71.00 Z M 92.50 86.00 L 96.00 84.50 L 100.50 80.00 L 102.50 76.00 L 102.50 67.00 L 100.50 63.00 L 96.00 58.50 L 92.00 56.50 L 83.00 56.50 L 79.00 58.50 L 74.50 63.00 L 72.50 67.00 L 72.50 76.00 L 74.50 80.00 L 79.00 84.50 L 83.00 86.50 L 92.50 86.00 Z M 287.50 103.00 L 292.00 101.50 L 294.50 98.00 L 295.50 95.00 L 295.00 87.50 L 215.50 88.00 L 215.50 95.00 L 217.50 100.00 L 224.00 103.50 L 287.50 103.00 Z M 88.50 151.00 L 98.00 150.50 L 109.00 147.50 L 121.00 141.50 L 130.50 134.00 L 130.50 131.00 L 125.50 123.00 L 116.00 113.50 L 110.00 109.50 L 96.00 104.50 L 79.00 104.50 L 75.00 105.50 L 69.00 107.50 L 59.00 113.50 L 47.50 126.00 L 44.50 134.00 L 54.00 141.50 L 69.00 148.50 L 77.00 150.50 L 88.50 151.00 Z M 278.50 199.00 L 274.50 187.00 L 270.50 180.00 L 259.00 168.50 L 252.00 168.50 L 250.00 169.50 L 242.50 177.00 L 237.50 185.00 L 232.50 197.00 L 233.00 199.50 L 278.50 199.00 Z M 214.50 199.00 L 217.50 188.00 L 223.50 176.00 L 223.00 174.50 L 212.00 179.50 L 203.00 185.50 L 188.50 199.00 L 214.50 199.00 Z M 322.50 199.00 L 313.00 189.50 L 304.00 182.50 L 289.00 174.50 L 287.50 175.00 L 293.50 188.00 L 297.00 199.50 L 322.50 199.00 Z M 103.50 231.00 L 103.50 224.00 L 101.50 219.00 L 95.00 215.50 L 32.00 215.50 L 27.00 217.50 L 23.50 224.00 L 24.00 231.50 L 103.50 231.00 Z M 207.50 247.00 L 207.50 234.00 L 208.50 233.00 L 208.50 225.00 L 209.50 224.00 L 210.50 216.00 L 178.00 215.50 L 171.50 230.00 L 168.50 247.00 L 207.50 247.00 Z M 286.50 247.00 L 286.50 236.00 L 285.50 235.00 L 285.50 228.00 L 284.50 227.00 L 284.50 221.00 L 283.00 215.50 L 227.50 216.00 L 226.50 226.00 L 225.50 227.00 L 225.50 235.00 L 224.50 236.00 L 225.00 247.50 L 286.50 247.00 Z M 342.50 247.00 L 339.50 230.00 L 333.00 215.50 L 300.50 216.00 L 301.50 224.00 L 302.50 225.00 L 304.00 247.50 L 342.50 247.00 Z M 487.50 231.00 L 487.50 224.00 L 485.50 219.00 L 479.00 215.50 L 416.00 215.50 L 411.00 217.50 L 407.50 224.00 L 408.00 231.50 L 487.50 231.00 Z M 103.50 263.00 L 103.00 247.50 L 23.50 248.00 L 24.00 263.50 L 103.50 263.00 Z M 487.50 263.00 L 487.00 247.50 L 407.50 248.00 L 408.00 263.50 L 487.50 263.00 Z M 210.50 295.00 L 209.50 287.00 L 208.50 286.00 L 207.00 263.50 L 168.50 264.00 L 171.50 281.00 L 178.00 295.50 L 210.50 295.00 Z M 283.50 295.00 L 285.50 276.00 L 286.50 275.00 L 286.00 263.50 L 224.50 264.00 L 224.50 275.00 L 225.50 276.00 L 225.50 284.00 L 226.50 285.00 L 228.00 295.50 L 283.50 295.00 Z M 333.50 295.00 L 339.50 281.00 L 342.50 264.00 L 304.00 263.50 L 303.50 277.00 L 302.50 278.00 L 302.50 286.00 L 301.50 287.00 L 300.50 295.00 L 333.50 295.00 Z M 95.50 295.00 L 100.00 293.50 L 102.50 290.00 L 103.50 287.00 L 103.00 279.50 L 23.50 280.00 L 23.50 287.00 L 25.50 292.00 L 32.00 295.50 L 95.50 295.00 Z M 479.50 295.00 L 484.00 293.50 L 486.50 290.00 L 487.50 287.00 L 487.00 279.50 L 407.50 280.00 L 407.50 287.00 L 409.50 292.00 L 416.00 295.50 L 479.50 295.00 Z M 223.50 336.00 L 217.50 323.00 L 214.00 311.50 L 188.50 312.00 L 203.00 325.50 L 212.00 331.50 L 222.00 336.50 L 223.50 336.00 Z M 259.50 342.00 L 270.50 331.00 L 274.50 324.00 L 278.50 312.00 L 233.00 311.50 L 232.50 314.00 L 236.50 324.00 L 242.50 334.00 L 252.00 342.50 L 259.50 342.00 Z M 289.50 336.00 L 299.00 331.50 L 308.00 325.50 L 321.50 312.00 L 297.00 311.50 L 291.50 328.00 L 287.50 335.00 L 288.00 336.50 L 289.50 336.00 Z M 122.00 429.50 L 115.00 422.50 L 104.00 415.50 L 91.00 410.50 L 83.00 409.50 L 82.00 408.50 L 61.00 408.50 L 46.00 412.50 L 39.00 415.50 L 28.00 422.50 L 21.00 429.50 L 8.50 417.00 L 22.00 405.50 L 42.00 395.50 L 59.00 391.50 L 84.00 391.50 L 106.00 397.50 L 121.00 405.50 L 130.00 412.50 L 134.50 417.00 L 122.00 429.50 Z M 479.50 487.00 L 484.00 485.50 L 487.50 479.00 L 487.50 400.00 L 484.00 393.50 L 479.00 391.50 L 368.00 391.50 L 361.50 395.00 L 359.50 400.00 L 359.50 479.00 L 363.00 485.50 L 368.00 487.50 L 479.50 487.00 Z M 295.50 423.00 L 295.50 416.00 L 293.50 411.00 L 287.00 407.50 L 224.00 407.50 L 219.00 409.50 L 215.50 416.00 L 216.00 423.50 L 295.50 423.00 Z M 471.00 471.50 L 376.00 471.50 L 375.50 408.00 L 391.50 408.00 L 392.00 455.50 L 407.00 455.50 L 408.00 439.50 L 423.00 439.50 L 423.50 455.00 L 439.00 455.50 L 439.50 424.00 L 455.00 423.50 L 455.50 455.00 L 471.50 456.00 L 471.00 471.50 Z M 100.00 451.50 L 92.00 445.50 L 79.00 440.50 L 64.00 440.50 L 60.00 441.50 L 51.00 445.50 L 43.00 451.50 L 31.50 439.00 L 44.00 429.50 L 57.00 424.50 L 61.00 423.50 L 82.00 423.50 L 99.00 429.50 L 111.50 439.00 L 100.00 451.50 Z M 295.50 455.00 L 295.00 439.50 L 215.50 440.00 L 216.00 455.50 L 295.50 455.00 Z M 78.00 503.50 L 65.00 503.50 L 58.00 500.50 L 50.50 493.00 L 47.50 486.00 L 47.50 473.00 L 50.50 466.00 L 58.00 458.50 L 65.00 455.50 L 78.00 455.50 L 85.00 458.50 L 92.50 466.00 L 95.50 473.00 L 95.50 486.00 L 92.50 493.00 L 85.00 500.50 L 78.00 503.50 Z M 287.50 487.00 L 292.00 485.50 L 294.50 482.00 L 295.50 479.00 L 295.00 471.50 L 215.50 472.00 L 215.50 479.00 L 217.50 484.00 L 224.00 487.50 L 287.50 487.00 Z M 74.50 486.00 L 78.50 482.00 L 78.50 477.00 L 74.00 472.50 L 69.00 472.50 L 64.50 477.00 L 64.50 482.00 L 69.00 486.50 L 74.50 486.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "Backend Technologies",
        subtext:
          "We develop secure and scalable backend systems that handle complex business logic, manage data efficiently, and support reliable communication between applications and servers.",
      },
      {
        id: 3,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database-icon lucide-database"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
        title: "Database Technologies",
        subtext:
          "Our database solutions ensure efficient data storage, quick retrieval, and reliable management of large datasets while maintaining strong security and performance.",
      },
      {
        id: 4,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-
linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-
cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71
10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
        title: "Cloud & DevOps Technologies",
        subtext:
          "Cloud and DevOps technologies enable scalable infrastructure, continuous deployment, reliable system performance, and efficient management of applications across different environments.",
      },
      {
        id: 5,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cable-icon lucide-cable"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`,
        title: "Third-Party API Integrations",
        subtext:
          "We integrate powerful third-party APIs including Google Maps, Stripe, PayPal, Twilio, Firebase, SendGrid, and social media APIs to enhance app functionality.",
      },
      {
        id: 6,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
  <path d="M 225.00 502.50 L 204.00 502.50 L 203.00 501.50 L 199.00 501.50 L 188.00 497.50 L 177.00 490.50 L 167.00 494.50 L 159.00 495.50 L 158.00 496.50 L 140.00 496.50 L 123.00 491.50 L 110.00 483.50 L 99.50 473.00 L 90.50 457.00 L 87.50 446.00 L 87.50 438.00 L 72.00 434.50 L 55.00 425.50 L 42.50 414.00 L 34.50 402.00 L 30.50 393.00 L 27.50 381.00 L 27.50 359.00 L 30.50 347.00 L 36.50 334.00 L 26.00 328.50 L 12.50 316.00 L 4.50 303.00 L -0.50 286.00 L -0.50 268.00 L 3.50 253.00 L 11.50 239.00 L 22.50 228.00 L 17.50 217.00 L 15.50 209.00 L 15.50 203.00 L 14.50 202.00 L 15.50 182.00 L 19.50 169.00 L 27.50 155.00 L 37.00 144.50 L 48.00 136.50 L 61.50 130.00 L 59.50 123.00 L 59.50 103.00 L 60.50 102.00 L 60.50 97.00 L 65.50 83.00 L 71.50 73.00 L 87.00 57.50 L 104.00 48.50 L 116.00 45.50 L 138.00 45.50 L 139.00 46.50 L 147.00 47.50 L 156.50 32.00 L 169.00 20.50 L 179.00 14.50 L 189.00 10.50 L 197.00 9.50 L 198.00 8.50 L 220.00 8.50 L 237.00 13.50 L 253.00 23.50 L 264.50 36.00 L 273.50 53.00 L 274.00 114.50 L 303.00 114.50 L 304.50 113.00 L 310.50 103.00 L 304.50 94.00 L 303.50 90.00 L 303.50 76.00 L 310.50 63.00 L 319.00 56.50 L 329.00 53.50 L 337.00 53.50 L 344.00 55.50 L 351.00 59.50 L 357.50 66.00 L 361.50 74.00 L 362.50 78.00 L 361.50 93.00 L 357.50 101.00 L 348.00 109.50 L 336.00 113.50 L 325.00 112.50 L 315.50 128.00 L 310.00 131.50 L 273.50 132.00 L 274.00 167.50 L 370.00 167.50 L 394.50 139.00 L 394.50 112.00 L 383.00 106.50 L 375.50 97.00 L 373.50 91.00 L 372.50 81.00 L 375.50 70.00 L 382.00 61.50 L 392.00 55.50 L 395.00 54.50 L 410.00 54.50 L 419.00 58.50 L 427.50 67.00 L 430.50 73.00 L 431.50 76.00 L 431.50 91.00 L 427.50 100.00 L 419.00 108.50 L 410.50 112.00 L 410.50 145.00 L 407.50 150.00 L 378.00 183.50 L 274.00 183.50 L 274.00 212.50 L 377.00 212.50 L 411.50 172.00 L 420.00 163.50 L 423.00 162.50 L 454.00 162.50 L 457.50 154.00 L 465.00 146.50 L 476.00 141.50 L 488.00 141.50 L 497.00 144.50 L 506.50 153.00 L 511.50 163.00 L 511.50 179.00 L 507.50 188.00 L 499.00 196.50 L 493.00 199.50 L 489.00 200.50 L 476.00 200.50 L 472.00 199.50 L 466.00 196.50 L 457.50 188.00 L 453.00 179.50 L 428.00 179.50 L 388.50 225.00 L 384.00 228.50 L 273.50 229.00 L 274.00 282.50 L 383.00 282.50 L 393.50 292.00 L 428.00 331.50 L 454.00 331.50 L 457.50 323.00 L 468.00 313.50 L 477.00 310.50 L 488.00 310.50 L 501.00 316.50 L 508.50 325.00 L 511.50 333.00 L 511.50 348.00 L 506.50 358.00 L 497.00 366.50 L 489.00 369.50 L 476.00 369.50 L 466.00 365.50 L 457.50 357.00 L 453.00 348.50 L 422.00 348.50 L 418.00 346.50 L 377.00 299.50 L 274.00 299.50 L 274.00 326.50 L 374.00 326.50 L 378.00 327.50 L 410.50 365.00 L 410.50 399.00 L 419.00 402.50 L 427.50 411.00 L 430.50 417.00 L 432.50 425.00 L 431.50 436.00 L 427.50 445.00 L 420.00 452.50 L 409.00 457.50 L 396.00 457.50 L 392.00 456.50 L 382.00 450.50 L 376.50 444.00 L 372.50 434.00 L 373.50 418.00 L 378.50 409.00 L 383.00 404.50 L 389.00 400.50 L 394.50 399.00 L 394.50 373.00 L 370.00 343.50 L 274.00 343.50 L 273.50 379.00 L 311.00 379.50 L 315.50 383.00 L 325.00 399.50 L 328.00 398.50 L 338.00 398.50 L 347.00 401.50 L 357.50 411.00 L 360.50 416.00 L 362.50 423.00 L 362.50 434.00 L 356.50 447.00 L 346.00 455.50 L 340.00 457.50 L 325.00 457.50 L 322.00 456.50 L 315.00 452.50 L 308.50 446.00 L 303.50 436.00 L 303.50 421.00 L 307.50 412.00 L 310.50 409.00 L 303.50 397.00 L 273.00 396.50 L 272.50 465.00 L 263.50 480.00 L 254.00 489.50 L 239.00 498.50 L 225.00 502.50 Z M 220.50 486.00 L 231.00 483.50 L 239.00 479.50 L 250.50 469.00 L 256.50 459.00 L 256.50 271.00 L 251.00 266.50 L 243.00 263.50 L 233.00 263.50 L 227.00 265.50 L 223.00 268.50 L 216.00 268.50 L 211.50 264.00 L 211.50 257.00 L 214.00 253.50 L 228.00 247.50 L 240.00 246.50 L 241.00 247.50 L 251.00 248.50 L 255.00 250.50 L 256.50 250.00 L 256.50 179.00 L 250.00 173.50 L 239.00 170.50 L 228.00 172.50 L 222.00 176.50 L 215.00 176.50 L 210.50 173.00 L 209.50 167.00 L 213.00 161.50 L 223.00 156.50 L 231.00 154.50 L 244.00 154.50 L 256.50 158.00 L 257.50 57.00 L 248.50 42.00 L 236.00 31.50 L 228.00 27.50 L 218.00 24.50 L 201.00 24.50 L 191.00 27.50 L 180.00 33.50 L 170.50 42.00 L 164.50 51.00 L 165.00 53.50 L 172.00 56.50 L 182.50 66.00 L 189.50 78.00 L 192.50 88.00 L 193.50 102.00 L 192.50 103.00 L 192.50 111.00 L 189.00 116.50 L 182.00 118.50 L 176.50 115.00 L 175.50 113.00 L 176.50 97.00 L 173.50 84.00 L 167.00 74.50 L 162.00 70.50 L 153.00 66.50 L 148.00 66.50 L 145.00 64.50 L 133.00 61.50 L 116.00 62.50 L 105.00 66.50 L 97.00 71.50 L 85.50 83.00 L 79.50 94.00 L 76.50 104.00 L 76.50 122.00 L 80.50 135.00 L 85.00 141.50 L 89.00 144.50 L 95.00 146.50 L 100.00 146.50 L 108.00 143.50 L 114.00 145.50 L 116.50 149.00 L 116.50 156.00 L 112.00 160.50 L 105.00 162.50 L 90.00 162.50 L 78.00 157.50 L 72.50 153.00 L 68.00 146.50 L 54.00 152.50 L 41.50 164.00 L 33.50 178.00 L 30.50 190.00 L 30.50 202.00 L 33.50 214.00 L 37.00 219.50 L 46.00 216.50 L 62.00 216.50 L 69.00 218.50 L 80.00 224.50 L 90.50 235.00 L 91.50 237.00 L 91.50 244.00 L 87.00 248.50 L 80.00 248.50 L 72.00 239.50 L 64.00 234.50 L 56.00 232.50 L 51.00 232.50 L 43.00 234.50 L 31.00 242.50 L 23.50 251.00 L 19.50 258.00 L 16.50 267.00 L 15.50 280.00 L 19.50 295.00 L 26.50 306.00 L 39.00 316.50 L 54.00 321.50 L 58.50 325.00 L 59.50 328.00 L 58.50 334.00 L 50.50 344.00 L 45.50 356.00 L 44.50 365.00 L 43.50 366.00 L 43.50 373.00 L 44.50 374.00 L 45.50 384.00 L 51.50 397.00 L 65.00 411.50 L 78.00 418.50 L 94.00 421.50 L 107.00 417.50 L 121.00 410.50 L 126.50 406.00 L 129.50 402.00 L 131.50 396.00 L 135.00 393.50 L 142.00 393.50 L 145.50 397.00 L 146.50 399.00 L 145.50 407.00 L 142.50 413.00 L 137.00 419.50 L 126.00 427.50 L 113.00 433.50 L 105.00 435.50 L 103.50 437.00 L 103.50 442.00 L 105.50 450.00 L 114.50 465.00 L 128.00 475.50 L 139.00 479.50 L 152.00 480.50 L 153.00 479.50 L 162.00 478.50 L 171.00 474.50 L 177.00 470.50 L 183.50 464.00 L 187.50 457.00 L 188.50 442.00 L 183.50 430.00 L 184.50 426.00 L 188.00 422.50 L 195.00 421.50 L 200.50 426.00 L 202.50 431.00 L 205.50 442.00 L 205.50 453.00 L 201.50 467.00 L 196.50 475.00 L 191.50 480.00 L 204.00 485.50 L 208.00 485.50 L 209.00 486.50 L 220.50 486.00 Z M 405.50 96.00 L 411.00 93.50 L 414.50 89.00 L 415.50 87.00 L 415.50 80.00 L 414.50 77.00 L 409.00 71.50 L 402.00 69.50 L 396.00 71.50 L 390.50 77.00 L 389.50 87.00 L 392.50 92.00 L 397.00 95.50 L 400.00 96.50 L 405.50 96.00 Z M 335.50 96.00 L 340.00 94.50 L 343.50 91.00 L 345.50 87.00 L 345.50 79.00 L 337.00 70.50 L 328.00 70.50 L 321.50 76.00 L 319.50 80.00 L 319.50 86.00 L 322.50 92.00 L 327.00 95.50 L 330.00 96.50 L 335.50 96.00 Z M 483.50 184.00 L 489.00 182.50 L 493.50 178.00 L 495.50 174.00 L 495.50 168.00 L 494.50 165.00 L 489.00 159.50 L 485.00 157.50 L 480.00 157.50 L 475.00 159.50 L 471.50 163.00 L 469.50 167.00 L 469.50 175.00 L 472.50 180.00 L 476.00 182.50 L 481.00 184.50 L 483.50 184.00 Z M 175.00 222.50 L 171.00 222.50 L 167.00 220.50 L 158.00 210.50 L 149.00 206.50 L 143.00 206.50 L 142.00 205.50 L 141.00 206.50 L 133.00 207.50 L 125.00 211.50 L 120.00 210.50 L 115.50 205.00 L 115.50 200.00 L 119.00 195.50 L 125.00 192.50 L 136.00 189.50 L 149.00 189.50 L 160.00 192.50 L 170.00 198.50 L 179.50 209.00 L 180.50 217.00 L 175.00 222.50 Z M 211.00 339.50 L 196.00 339.50 L 192.00 338.50 L 186.00 336.50 L 176.00 330.50 L 168.50 323.00 L 162.50 313.00 L 159.50 302.00 L 159.50 294.00 L 164.00 289.50 L 171.00 289.50 L 175.50 294.00 L 176.50 302.00 L 180.50 311.00 L 188.00 318.50 L 197.00 322.50 L 201.00 322.50 L 202.00 323.50 L 210.00 322.50 L 214.00 324.50 L 216.50 328.00 L 216.50 335.00 L 211.00 339.50 Z M 134.00 347.50 L 126.00 347.50 L 115.00 342.50 L 102.50 331.00 L 98.50 325.00 L 94.50 313.00 L 94.50 296.00 L 98.00 291.50 L 105.00 290.50 L 110.50 295.00 L 111.50 298.00 L 110.50 300.00 L 110.50 308.00 L 112.50 315.00 L 115.50 320.00 L 123.00 327.50 L 129.00 330.50 L 134.00 331.50 L 137.50 335.00 L 138.50 343.00 L 134.00 347.50 Z M 484.50 353.00 L 489.00 351.50 L 493.50 347.00 L 495.50 342.00 L 495.50 338.00 L 493.50 333.00 L 489.00 328.50 L 481.00 326.50 L 474.00 329.50 L 471.50 332.00 L 468.50 341.00 L 470.50 347.00 L 475.00 351.50 L 480.00 353.50 L 484.50 353.00 Z M 333.50 441.00 L 337.00 440.50 L 342.50 437.00 L 345.50 432.00 L 345.50 424.00 L 343.50 420.00 L 340.00 416.50 L 335.00 414.50 L 330.00 414.50 L 326.00 416.50 L 320.50 422.00 L 319.50 431.00 L 321.50 435.00 L 326.00 439.50 L 332.00 441.50 L 333.50 441.00 Z M 403.50 441.00 L 409.00 439.50 L 413.50 435.00 L 415.50 431.00 L 415.50 425.00 L 414.50 422.00 L 409.00 416.50 L 405.00 414.50 L 400.00 414.50 L 395.00 416.50 L 391.50 420.00 L 389.50 424.00 L 389.50 432.00 L 392.50 437.00 L 396.00 439.50 L 402.00 441.50 L 403.50 441.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
        title: "AI & Automation Technologies",
        subtext:
          "We implement AI-powered solutions including chatbots, recommendation engines, predictive analytics, natural language processing, and intelligent automation to improve app performance.",
      },
      {
        id: 7,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#154580" viewBox="0 0 100 100" version="1.1" xml:space="preserve" stroke="#154580"><g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/><g id="SVGRepo_iconCarrier"> <g id="network"/> <g id="connection"/> <g id="page"/> <g id="support"/> <g id="configuration"/> <g id="cloud_storage"/> <g id="password"/> <g id="search_engine"/> <g id="history"/> <g id="SEO"/> <g id="optimization"/> <g id="backlink"/> <g id="performance"/> <g id="analytics"> <g> <path d="M95.9,22.1c-0.1-0.3-0.4-0.5-0.7-0.5L78.2,19c-0.4-0.1-0.7,0.1-1,0.4c-0.2,0.3-0.3,0.7-0.1,1l2.7,5.5l-22,12.3 c-1.2,0.7-2.6,0.8-4,0.4c-1.3-0.4-2.4-1.3-3.1-2.6l-4.1-8.1c-1.5-3-4.1-5.2-7.3-6.2c-3.2-1-6.5-0.7-9.5,0.8L6.4,34.9 c-1.9,1-2.8,3.2-2.2,5.3c0.4,1.3,1.3,2.4,2.6,3c1.3,0.5,2.7,0.5,3.9-0.2l21.9-12c1.2-0.7,2.6-0.8,3.9-0.4c1.3,0.4,2.4,1.3,3,2.6 l4,8c1.5,3,4.1,5.3,7.4,6.3c1.2,0.4,2.4,0.6,3.7,0.6c2,0,4.1-0.5,5.9-1.5l23.1-12.8l2.1,4.2c0.2,0.3,0.5,0.5,0.9,0.6 c0.3,0,0.7-0.2,0.9-0.5l8.4-14.9C96,22.8,96,22.4,95.9,22.1z M86.7,35.4L85,31.9c-0.1-0.2-0.3-0.4-0.6-0.5 c-0.3-0.1-0.5-0.1-0.8,0.1l-24,13.3c-2.5,1.4-5.3,1.7-8,0.8c-2.7-0.8-4.9-2.7-6.2-5.3l-4-8c-0.9-1.7-2.4-3-4.2-3.6 c-0.7-0.2-1.4-0.3-2.1-0.3c-1.2,0-2.3,0.3-3.4,0.9l-21.9,12c-0.7,0.4-1.5,0.4-2.2,0.1c-0.7-0.3-1.3-0.9-1.5-1.7 c-0.3-1.2,0.2-2.4,1.3-3L31,24.2c2.5-1.3,5.3-1.5,7.9-0.7c2.7,0.9,4.8,2.7,6.1,5.2l4.1,8.1c0.9,1.8,2.4,3,4.3,3.6 c1.9,0.6,3.8,0.4,5.5-0.6l22.8-12.7c0.5-0.3,0.6-0.8,0.4-1.3l-2.3-4.6l13.6,2.1L86.7,35.4z"/> <path d="M17,46H5c-0.6,0-1,0.4-1,1v33c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V47C18,46.4,17.6,46,17,46z M16,79H6V48h10V79z"/> <path d="M61,51H49c-0.6,0-1,0.4-1,1v28c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V52C62,51.4,61.6,51,61,51z M60,79H50V53h10V79z"/> <path d="M39,36H27c-0.6,0-1,0.4-1,1v43c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V37C40,36.4,39.6,36,39,36z M38,79H28V38h10V79z"/> <path d="M83,44H71c-0.6,0-1,0.4-1,1v35c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V45C84,44.4,83.6,44,83,44z M82,79H72V46h10V79z"/> </g> </g> <g id="security"/> <g id="dark_web"/> <g id="video_player"/> <g id="upload_download"/> <g id="incognito_tab"/> <g id="bookmark"/> </g>
</svg>`,
        title: "Analytics & Performance Monitoring",
        subtext:
          "Our apps integrate analytics tools such as Google Analytics, Firebase Analytics, Mixpanel, and AppDynamics to monitor performance, track user behavior, and optimize engagement.",
      },
      {
        id: 8,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-off-icon lucide-bug-off"><path d="M12 20v-8"/><path d="M14.12 3.88 16 2"/><path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2"/><path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3"/><path d="m2 2 20 20"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-3.34"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M6 13H2"/><path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13"/></svg>`,
        title: "Testing & Quality Assurance Tools",
        subtext:
          "We use automated and manual testing tools such as Selenium, Appium, TestComplete, and JMeter to ensure reliability, stability, and bug-free application performance.",
      },
    ],
  },

  engagement_models: {
    title: "How We Help You Navigate Common App Development Challenges?",
    cards: [
      {
        label: "Turning Ideas into a Clear Product Strategy",
        description:
          "Many businesses start with an idea but struggle to convert it into a structured digital product. Our team helps define the app’s core features, target audience, and technical requirements to create a clear development roadmap.",
        iconSvg: "/images/placeholders/idea-to-strategy.webp",
      },
      {
        label: "Choosing the Right Technology Stack",
        description:
          "Selecting the right technologies is critical for performance and scalability. Our developers evaluate project requirements and recommend suitable frameworks, platforms, and architectures to ensure efficient mobile app development.",
        iconSvg: "/images/placeholders/DevOpsEngineers.webp",
      },
      {
        label: "Managing Development Time and Costs",
        description:
          "App development projects can often face delays and budget overruns. By following agile development practices and structured project management, we ensure efficient workflows, transparent communication, and timely delivery.",
        iconSvg: "/images/placeholders/time-and-cost.webp",
      },
      {
        label: "Ensuring Seamless User Experience",
        description:
          "A poorly designed interface can affect user engagement and retention. Our UI/UX design experts focus on intuitive navigation, responsive design, and user-centered experiences to improve usability and satisfaction.",
        iconSvg: "/images/placeholders/user-experience.webp",
      },
      {
        label: "Maintaining Security and Data Protection",
        description:
          "Security is a major concern for modern applications. Our team implements advanced security protocols, secure APIs, data encryption, and authentication mechanisms to protect sensitive user information.",
        iconSvg: "/images/placeholders/security.webp",
      },
      {
        label: "Ensuring Scalability and Future Growth",
        description:
          "As your business grows, your app should be able to handle increasing users and new features. We build scalable architectures that allow applications to evolve without compromising performance.",
        iconSvg: "/images/placeholders/growth.webp",
      },
      {
        label: "Integrating Third-Party Services",
        description:
          "Many apps require integration with payment gateways, cloud services, maps, analytics tools, or external APIs. We ensure smooth and secure integration of third-party services that enhance the functionality of your application.",
        iconSvg: "/images/placeholders/integrations.webp",
      },
      {
        label: "Preparing for App Store Deployment",
        description:
          "Publishing an app on platforms like the Apple App Store and Google Play Store requires compliance with strict guidelines. Our team manages the submission process and ensures that the application meets all platform requirements.",
        iconSvg: "/images/placeholders/apps.webp",
      },
    ],
  },

  ways_of_engagement: {
    title: "Ways of Engagement",
    cards: [
      {
        header: "Hire Developers",
        body: "Hire App developers in UAE qualified, skilled, and vetted for their technical expertise and business acumen, who integrate into your teams swiftly",
        icon: Users,
      },
      {
        header: "Dedicated Development Teams",
        body: "Get your dedicated App development team that acts like your own to build an app, software, or scale your tech product.",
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
      "Start Building Your Dream App with the Best App Development Company in UAE",
    email: "hello@shurutech.com",
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "What is the best app development company in UAE?",
        a: "Shuru is the best app development company in UAE that offers top 1% tech talent, a wide array of app development services, custom app solutions, cross-industry expertise, flexible hiring models, and more.",
      },
      {
        q: "How do I build a mobile app in UAE?",
        a: "You can contact our team, who will help you validate your app idea and design, develop, and launch a highly functional app in record time. Write to us here.",
      },
      {
        q: "What are the benefits of hiring a UAE app development company?",
        a: "Hiring a UAE app development company has numerous benefits, like local UAE market understanding, UAE data regulations & compliance expertise, understanding of key UAE industries, knowledge of government initiatives, and more. All these help companies stay relevant to the UAE market, make a compliant app, and grow in the region.",
      },
      {
        q: "How to choose an app development company in UAE?",
        a: `To choose an app development company in the UAE, you should look at the following factors: 
- Company’s portfolio & case studies
- Client reviews and testimonials
- Company’s certifications
- Team’s size and skills
- Commitment to the delivery timeline
- Development approach
- Problem-solving attitude
- Agreement terms and conditions
- App development services they offer
- Pricing strategy

These factors are just starting points for evaluations. You can continue to assess the company as per your specific project needs.
`,
      },
      {
        q: "How long does it take to build a mobile app in UAE?",
        a: "It takes 2-4 months to build a basic app, while it may take 4 to 6 months to build a sophisticated app with high-end features. However, the app development timeline depends on the app’s complexity, project size, development team size, tech stack used, development approach, and budget.",
      },
      {
        q: "What services do app development companies in UAE offer?",
        a: "App development companies in UAE offer a wide range of services like custom app development, native app development, iOS app development, Android app development, Flutter app development, and more. The diverse options enable the companies to choose the best service for their business model in their budget.",
      },
    ],
  },

  whyUs: {
    heading: "Why Choose Shuru as Your App Development Company in UAE?",
    items: [
      {
        title: "Top Tech Talent",
        blurb:
          "Hire app developers in UAE from a pool of top 1% tech talent who employ best practices to build you stunning apps.",
        icon: <Award />,
      },
      {
        title: "Faster Time-To-Market",
        blurb:
          "Beat the competition and grab the market gap with Shuru, who believes in faster prototyping and meeting development milestones.",
        icon: <Crown />,
      },
      {
        title: "Flexible Hiring Models",
        blurb:
          "Hire mobile app developers in UAE at your convenience and budget with our flexible engagement models.",
        icon: <Bot />,
      },
      {
        title: "Experimental Mindset",
        blurb:
          "Broaden your innovation and creativity with Shuru, where teams go out of the box to build apps that give you a unique advantage to success.",
        icon: <Puzzle />,
      },
      {
        title: "Rigorous Team Curation",
        blurb:
          "Hire app developers or onboard a dedicated team that acts and feels like your own. Our founders handpick every developers for your matching their technical and work skills.",
        icon: <BadgeCheck />,
      },
      {
        title: "High Ownership",
        blurb:
          "Work with the team and leaders who take high ownership and accountability of their clients, delivering the promised results in a defined timeline.",
        icon: <Target />,
      },
    ],
  },
};
