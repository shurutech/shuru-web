// src/utils/industry-page-data/real-estate.ts
import type { Industry } from "@/utils/industry-page-data/types";
import { TECH_STACK_ICONS } from "../icons-svg";

export const REAL_ESTATE_INDUSTRY: Industry = {
  slug: "real-estate",

  metadata: {
    title: "Real Estate Software Development Company",
    description:
      "Build smart solutions for property management, CRM, analytics, and digital customer experiences with our real estate software development company.",
  },

  landing: {
    title: "Real Estate<br />Software Development",
    subtitle:
      "Build sophisticated AI-powered real estate solutions that let you manage your properties, leads, and workflows efficiently and smartly.",
    cta: { route: "/contact-us", text: "Book a meeting" },
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  intro: {
    title: "Build the Digital Backbone of Modern Real Estate",
    subtitle: "",
    body: "Managing your real estate business is no longer stressful with Shuru. Our custom real estate development services equip you with modern technology-backed solutions that help you automate, streamline, and scale your operations effortlessly. We are committed to designing and developing software solutions that leverage data intelligence, algorithms, and smart models, helping you track and qualify leads, manage properties, handle documentation, conduct financial forecasting, and monitor administration workflows.",
    bgType: "dark",
  },

  offerings: {
    title: "Our Real Estate Software Development Services",
    description:
      "Get our real estate software development services to build high-end solutions, platforms, and apps aligned to your business challenges, customer needs, and industry dynamics. Shuru turns your challenges into seamless digital experiences for both you and your customers.",
    data: [
      {
        label: "Real Estate Technology Consulting",
        description:
          "Empower your business with strategic guidance from a leading real estate software development company, delivering innovative, data-driven custom real estate software development solutions.",
      },
      {
        label: "Property Management Software Development",
        description:
          "Streamline operations and boost efficiency with custom real estate software development solutions designed to simplify property management for owners, tenants, and realtors alike.",
      },
      {
        label: "Real Estate CRM Software Management",
        description:
          "Enhance client relationships by integrating advanced and intelligent CRMs to automate, analyze, and optimize every customer interaction seamlessly.",
      },
      {
        label: "Real Estate App Development",
        description:
          "Deliver exceptional mobile experiences with a real estate software development company specializing in building scalable, user-friendly, and feature-rich real estate applications.",
      },
      {
        label: "Construction Management Software Development",
        description:
          "Transform project tracking and collaboration with custom real estate software development tools engineered for precision, transparency, and real-time construction management efficiency.",
      },
      {
        label: "Real Estate Investment Software Development",
        description:
          "Empower investors with data-driven insights through tailored real estate software development services that enhance decision-making, risk analysis, and portfolio performance.",
      },
      {
        label: "Lease Management Software Development",
        description:
          "Simplify lease tracking, renewals, and analytics using custom real estate software development built to automate workflows and reduce operational bottlenecks effectively.",
      },
      {
        label: "HOA Management Software Development",
        description:
          "Streamline community operations with real estate software development solutions tailored for HOAs, automating billing, maintenance, and communication through intelligent platforms.",
      },
      {
        label: "Real Estate Software Modernization",
        description:
          "Revitalize outdated systems with our expert custom real estate software development, modernizing your technology stack for performance, scalability, and future-readiness.",
      },
    ],
  },

  cta_block_1: {
    title: "Looking to Automate and Scale Your Real Estate Operations?",
    email: "hello@shurutech.com",
  },

  data_points: {
    title:
      "Close Deals Faster with Smarter, Connected, and Data-Driven Real Estate Solutions",
    // subtitle: "Lead velocity, asset control, and operational scale",
    desc: "We develop intelligent, data-driven real estate software that helps you connect with buyers faster, manage assets smarter, and scale your business seamlessly. From custom CRMs and virtual property tours to predictive analytics and automated leasing tools, we build digital solutions that turn opportunities into growth.",
    bars: [
      { text: "60% increase in productivity", fill_value: "60%" },
      { text: "70% increase in sales efficiency", fill_value: "70%" },
      {
        text: "55% improvement in property management processes",
        fill_value: "55%",
      },
    ],
    img: "/images/industry/real-estate.webp",
  },

  ai_solutions: {
    title:
      "Real Estate Software Development Powered by AI for Impactful Outcomes",
    subtitle: "AI features for pricing, demand, trust, and operations",
    cards: [
      {
        label: "Property Valuation Models",
        description:
          "We will help you leverage machine learning algorithms to provide accurate, data-driven property valuations based on market trends, location, amenities, and historical data.",
        iconSvg: "/images/icons/valuation.svg",
      },
      {
        label: "Predictive Market Analytics",
        description:
          "Our developers integrate AI features to forecast real estate trends, identify emerging hotspots, and anticipate shifts in property demand or pricing.",
        iconSvg: "/images/icons/analytics.svg",
      },
      {
        label: "Intelligent Property Search",
        description:
          "Offer advanced features like property search and recommendation engines that understand user preferences, location behavior, and past interactions to deliver personalized listings.",
        iconSvg: "/images/icons/location.svg",
      },
      {
        label: "Automated Lead Scoring",
        description:
          "Optimize sales efficiency with AI tools that assess and prioritize leads based on engagement, buying intent, and demographic data.",
        iconSvg: "/images/icons/funnel.svg",
      },
      {
        label: "Smart Chatbots & Virtual Assistants",
        description:
          "Deploy AI chatbots that provide 24/7 customer support, answer property-related queries, schedule site visits, and assist with documentation.",
        iconSvg: "/images/icons/chatbot2.svg",
      },
      {
        label: "Image Recognition for Property Insights",
        description:
          "Integrate computer vision technology to analyze property images, detect features (like pool, garden, or condition), and automatically categorize or rate listings for better searchability.",
        iconSvg: "/images/icons/images.svg",
      },
      {
        label: "Fraud Detection & Risk Assessment",
        description:
          "Implement AI systems that identify fraudulent listings, verify property documents, and assess transaction risks, ensuring secure and transparent real estate operations.",
        iconSvg: "/images/icons/document.svg",
      },
      {
        label: "AI-Powered Property Management",
        description:
          "Automate rent collection, maintenance scheduling, tenant communication, and energy monitoring with intelligent property management systems that reduce operational overhead.",
        iconSvg: "/images/icons/real-estate.svg",
      },
    ],
  },

  cta_block_2: {
    title: "Curious How AI Can Help You Sell Smarter and Operate Faster?",
    email: "hello@shurutech.com",
  },

  tech_stack: {
    // only this grid title should be changed
    grid_title: "Real Estate Software Development Tech Stack",
    // skip stack data changes as it's going to be same as current website
    stack_data: [
      {
        name: "Core Languages",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.python,
            title: "Python",
          },
          {
            iconSvg: TECH_STACK_ICONS.typescript,
            title: "Typescript",
          },
          {
            iconSvg: TECH_STACK_ICONS.rust,
            title: "Rust",
          },
          {
            iconSvg: TECH_STACK_ICONS.kotlin,
            title: "Kotlin",
          },
          {
            iconSvg: TECH_STACK_ICONS.java,
            title: "Java",
          },
        ],
      },
      {
        name: `Back-End Frameworks`,
        data: [
          {
            iconSvg: TECH_STACK_ICONS.nest,
            title: "NestJS",
          },
          {
            iconSvg: TECH_STACK_ICONS.fast_api,
            title: "FastAPI",
          },
          {
            iconSvg: TECH_STACK_ICONS.django,
            title: "Django",
          },
          {
            iconSvg: TECH_STACK_ICONS.ror,
            title: "Ruby on Rails",
          },
          {
            iconSvg: TECH_STACK_ICONS.dotnet,
            title: "DotNet",
          },
        ],
      },
      {
        name: "Front-End Web Development",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.flutter,
            title: "Flutter",
          },
          {
            iconSvg: TECH_STACK_ICONS.swift,
            title: "Swift/SwiftUI",
          },
          {
            iconSvg: TECH_STACK_ICONS.react,
            title: "React",
          },
          {
            iconSvg: TECH_STACK_ICONS.angular,
            title: "Angular",
          },
          {
            iconSvg: TECH_STACK_ICONS.tailwind,
            title: "Tailwind CSS",
          },
        ],
      },
      {
        name: "DevOps & CI/CD",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.jenkins,
            title: "Jenkins",
          },
          {
            iconSvg: TECH_STACK_ICONS.gh_actions,
            title: "Github Actions",
          },
          {
            iconSvg: TECH_STACK_ICONS.docker,
            title: "Docker",
          },
          {
            iconSvg: TECH_STACK_ICONS.k8,
            title: "Kubernetes",
          },
          {
            iconSvg: TECH_STACK_ICONS.terraform,
            title: "Terraform",
          },
        ],
      },
      {
        name: "Data Stores & Caches",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.psql,
            title: "PostgreSQL",
          },
          {
            iconSvg: TECH_STACK_ICONS.mysql,
            title: "MySQL",
          },
          {
            iconSvg: TECH_STACK_ICONS.redis,
            title: "Redis",
          },
          {
            iconSvg: TECH_STACK_ICONS.elastic_search,
            title: "ElasticSearch",
          },
          {
            iconSvg: TECH_STACK_ICONS.firebase,
            title: "Firebase",
          },
        ],
      },
      {
        name: "Data Ingestion & Processing",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.airflow,
            title: "Airflow",
          },
          {
            iconSvg: TECH_STACK_ICONS.dbt,
            title: "dbt",
          },
          {
            iconSvg: TECH_STACK_ICONS.fivetran,
            title: "Fivetran",
          },
          {
            iconSvg: TECH_STACK_ICONS.kafka,
            title: "Kafka",
          },
          {
            iconSvg: TECH_STACK_ICONS.spark,
            title: "Spark",
          },
        ],
      },
      {
        name: "Data Storage & Management",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.s3,
            title: "S3",
          },
          {
            iconSvg: TECH_STACK_ICONS.google_cloud,
            title: "GCS",
          },
          {
            iconSvg: TECH_STACK_ICONS.big_query,
            title: "BigQuery",
          },
          {
            iconSvg: TECH_STACK_ICONS.snowflake,
            title: "Snowflake",
          },
          {
            iconSvg: TECH_STACK_ICONS.redshift,
            title: "Redshift",
          },
        ],
      },
      {
        name: "Model Development & Training",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.py_torch,
            title: "PyTorch",
          },
          {
            iconSvg: TECH_STACK_ICONS.tf,
            title: "Tensorflow",
          },
          {
            iconSvg: TECH_STACK_ICONS.comet,
            title: "Comet",
          },
          {
            iconSvg: TECH_STACK_ICONS.ultralytics,
            title: "Ultralytics",
          },
          {
            iconSvg: TECH_STACK_ICONS.roboflow,
            title: "Roboflow",
          },
        ],
      },
    ],
  },

  tech_used: {
    title: "Technologies We Use To Build Next-Gen Real Estate Solutions",
    cards: [
      {
        label: "Cloud & Infrastructure",
        description:
          "We build cloud-native real estate platforms that ensure scalability, high availability, and seamless performance across property portfolios and geographies.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 264.00 511.50 L 247.00 511.50 L 246.00 510.50 L 242.00 510.50 L 233.00 507.50 L 224.00 502.50 L 212.50 492.00 L 207.50 485.00 L 203.50 477.00 L 200.50 466.00 L 200.50 446.00 L 202.50 438.00 L 208.50 426.00 L 222.00 411.50 L 228.00 407.50 L 234.00 404.50 L 239.00 403.50 L 240.50 402.00 L 240.00 313.50 L 190.50 314.00 L 190.50 391.00 L 188.50 395.00 L 184.00 399.50 L 180.00 401.50 L 108.00 401.50 L 102.50 415.00 L 97.50 422.00 L 86.00 432.50 L 77.00 437.50 L 63.00 441.50 L 46.00 441.50 L 28.00 435.50 L 19.00 429.50 L 8.50 418.00 L 2.50 407.00 L -0.50 396.00 L -0.50 376.00 L 4.50 361.00 L 9.50 353.00 L 21.00 341.50 L 27.00 337.50 L 43.00 331.50 L 60.00 330.50 L 61.00 331.50 L 70.00 332.50 L 82.00 337.50 L 88.00 341.50 L 99.50 353.00 L 104.50 361.00 L 108.00 370.50 L 160.50 370.00 L 160.00 313.50 L 101.00 313.50 L 100.00 312.50 L 91.00 312.50 L 90.00 311.50 L 85.00 311.50 L 77.00 309.50 L 63.00 304.50 L 48.00 296.50 L 36.00 287.50 L 24.50 276.00 L 12.50 259.00 L 7.50 249.00 L 2.50 235.00 L 0.50 221.00 L -0.50 220.00 L -0.50 192.00 L 0.50 191.00 L 2.50 177.00 L 7.50 163.00 L 13.50 151.00 L 23.50 137.00 L 38.00 122.50 L 46.00 116.50 L 60.00 108.50 L 77.50 102.00 L 78.50 86.00 L 84.50 66.00 L 91.50 52.00 L 100.50 39.00 L 117.00 22.50 L 130.00 13.50 L 147.00 5.50 L 166.00 0.50 L 171.00 0.50 L 172.00 -0.50 L 196.00 -0.50 L 197.00 0.50 L 203.00 0.50 L 216.00 3.50 L 237.00 12.50 L 248.00 19.50 L 256.00 26.50 L 258.00 26.50 L 260.00 24.50 L 276.00 17.50 L 294.00 12.50 L 311.00 11.50 L 312.00 10.50 L 324.00 10.50 L 325.00 11.50 L 334.00 11.50 L 335.00 12.50 L 340.00 12.50 L 353.00 15.50 L 364.00 19.50 L 380.00 27.50 L 398.00 40.50 L 410.50 53.00 L 417.50 62.00 L 423.50 71.00 L 430.50 85.00 L 435.50 99.00 L 435.50 102.00 L 439.00 104.50 L 444.00 105.50 L 455.00 110.50 L 469.00 119.50 L 487.50 137.00 L 495.50 148.00 L 503.50 163.00 L 510.50 186.00 L 510.50 191.00 L 511.50 192.00 L 511.50 220.00 L 505.50 244.00 L 495.50 264.00 L 486.50 276.00 L 475.00 287.50 L 463.00 296.50 L 446.00 305.50 L 426.00 311.50 L 411.00 312.50 L 410.00 313.50 L 350.50 314.00 L 351.00 370.50 L 403.00 370.50 L 405.50 363.00 L 411.50 353.00 L 423.00 341.50 L 435.00 334.50 L 445.00 331.50 L 450.00 331.50 L 451.00 330.50 L 468.00 331.50 L 478.00 334.50 L 490.00 341.50 L 503.50 356.00 L 506.50 361.00 L 511.50 376.00 L 511.50 396.00 L 510.50 397.00 L 510.50 401.00 L 504.50 415.00 L 499.50 422.00 L 492.00 429.50 L 479.00 437.50 L 465.00 441.50 L 448.00 441.50 L 434.00 437.50 L 420.00 428.50 L 408.50 415.00 L 403.00 401.50 L 331.00 401.50 L 327.00 399.50 L 322.50 395.00 L 320.50 391.00 L 320.50 314.00 L 271.00 313.50 L 270.50 402.00 L 272.00 403.50 L 277.00 404.50 L 283.00 407.50 L 289.00 411.50 L 302.50 426.00 L 306.50 433.00 L 310.50 446.00 L 310.50 466.00 L 307.50 477.00 L 303.50 485.00 L 298.50 492.00 L 291.00 499.50 L 278.00 507.50 L 264.00 511.50 Z M 409.50 282.00 L 426.00 279.50 L 444.00 271.50 L 456.00 262.50 L 468.50 248.00 L 475.50 235.00 L 480.50 217.00 L 480.50 195.00 L 479.50 194.00 L 478.50 186.00 L 470.50 167.00 L 462.50 156.00 L 454.00 147.50 L 437.00 136.50 L 423.00 131.50 L 417.00 130.50 L 411.50 127.00 L 407.50 120.00 L 406.50 111.00 L 402.50 99.00 L 396.50 87.00 L 385.50 72.00 L 373.00 60.50 L 361.00 52.50 L 350.00 47.50 L 337.00 43.50 L 324.00 42.50 L 323.00 41.50 L 312.00 41.50 L 311.00 42.50 L 298.00 43.50 L 280.00 49.50 L 269.00 55.50 L 261.00 61.50 L 251.00 62.50 L 246.00 60.50 L 233.00 47.50 L 223.00 40.50 L 204.00 32.50 L 195.00 31.50 L 194.00 30.50 L 175.00 30.50 L 156.00 35.50 L 137.00 46.50 L 124.50 59.00 L 115.50 73.00 L 110.50 86.00 L 109.50 94.00 L 108.50 95.00 L 108.50 118.00 L 105.50 125.00 L 97.00 130.50 L 88.00 131.50 L 74.00 136.50 L 56.00 148.50 L 48.50 156.00 L 40.50 167.00 L 35.50 177.00 L 31.50 189.00 L 31.50 194.00 L 30.50 195.00 L 30.50 217.00 L 35.50 235.00 L 40.50 245.00 L 49.50 257.00 L 61.00 267.50 L 77.00 276.50 L 89.00 280.50 L 101.00 281.50 L 102.00 282.50 L 409.50 282.00 Z M 59.50 410.00 L 67.00 407.50 L 75.50 399.00 L 78.50 392.00 L 78.50 380.00 L 74.50 372.00 L 68.00 365.50 L 61.00 362.50 L 52.00 361.50 L 41.00 365.50 L 34.50 372.00 L 30.50 380.00 L 30.50 392.00 L 33.50 399.00 L 42.00 407.50 L 49.00 410.50 L 59.50 410.00 Z M 461.50 410.00 L 469.00 407.50 L 477.50 399.00 L 480.50 392.00 L 480.50 380.00 L 476.50 372.00 L 470.00 365.50 L 463.00 362.50 L 454.00 361.50 L 443.00 365.50 L 436.50 372.00 L 432.50 380.00 L 432.50 392.00 L 435.50 399.00 L 444.00 407.50 L 451.00 410.50 L 461.50 410.00 Z M 260.50 480.00 L 268.00 477.50 L 276.50 469.00 L 279.50 462.00 L 279.50 450.00 L 275.50 442.00 L 269.00 435.50 L 262.00 432.50 L 253.00 431.50 L 242.00 435.50 L 235.50 442.00 L 231.50 450.00 L 231.50 462.00 L 234.50 469.00 L 243.00 477.50 L 250.00 480.50 L 260.50 480.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "Backend Engineering",
        description:
          "Our backend systems are designed to support complex real estate workflows such as property listings, lease management, transactions, and integrations with third-party platforms.",
        iconSvg: `<svg version="1.1" baseProfile="tiny" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 24 24" overflow="visible" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <rect y="0" fill="none" width="24" height="24"></rect> <g transform="translate(1.000000, 8.000000)"> <path fill-rule="evenodd" fill="#154580" d="M2-1.9c-1.1,0-2.3,1.1-2.3,2.2V10H2V5.5h2.2V10h2.2V0.3c0-1.1-1.1-2.2-2.3-2.2H2 L2-1.9z M2,3.2v-3h2.2v3H2L2,3.2z"></path> <path fill-rule="evenodd" fill="#154580" d="M10.3-2C9.1-2,8-0.9,8,0.2V10l2.2,0V5.5h2.2c1.1,0,2.3-1.1,2.3-2.2l0-3 c0-1.1-1.1-2.2-2.3-2.2H10.3L10.3-2z M10.2,3.2v-3h2.2v3H10.2L10.2,3.2z"></path> <polygon fill-rule="evenodd" fill="#154580" points="18.5,0.3 18.5,7.8 16.2,7.8 16.2,10 23,10 23,7.8 20.8,7.8 20.8,0.3 23,0.3 23,-1.9 16.2,-1.9 16.2,0.3 "></polygon> <polygon fill-rule="evenodd" fill="#154580" points="2,5.5 2,3.2 3.5,3.2 "></polygon> <polygon fill-rule="evenodd" fill="#154580" points="10.2,5.5 10.2,3.2 11.5,3.2 "></polygon> <polygon fill-rule="evenodd" fill="#154580" points="18.5,1.8 18.5,1.8 18.5,0.3 20.8,0.3 "></polygon> </g> </g> </g></svg>`,
      },
      {
        label: "Web & Mobile Technologies",
        description:
          "We develop intuitive, high-performance web and mobile applications for buyers, sellers, agents, and property managers, delivering consistent and engaging digital experiences.",
        iconSvg: `<svg viewBox="0 0 1024 1024" width="64" height="64" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="154580"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M433.2 816.8c-14.2 0-25.8-11.6-25.8-25.8 0-14.2 11.6-25.8 25.8-25.8 14.2 0 25.8 11.6 25.8 25.8 0.1 14.2-11.6 25.8-25.8 25.8z" fill="#154580"></path><path d="M600.5 736.7c0 5.1-4.2 9.3-9.3 9.3h-316c-5.1 0-9.3-4.2-9.3-9.3V260.4c0-5.1 4.2-9.3 9.3-9.3h315.9c5.1 0 9.3 4.2 9.3 9.3v476.3h0.1z" fill="#E6E6E6"></path><path d="M301.8 354.2c-13.6 0-24.7 11.1-24.7 24.7s11.1 24.7 24.7 24.7 24.7-11.1 24.7-24.7-11.1-24.7-24.7-24.7zM804 577.8c-29.4 0-53.4 24-53.4 53.4s24 53.4 53.4 53.4 53.4-24 53.4-53.4-24-53.4-53.4-53.4z" fill="#FFFFFF"></path><path d="M804 557.8c-40.5 0-73.4 32.9-73.4 73.4s32.9 73.4 73.4 73.4 73.4-32.9 73.4-73.4-32.9-73.4-73.4-73.4z m-53.4 73.4c0-29.4 24-53.4 53.4-53.4s53.4 24 53.4 53.4-24 53.4-53.4 53.4c-29.5 0-53.4-24-53.4-53.4z" fill="#154580"></path><path d="M365.7 546c-11.4 0-20.6 9.2-20.6 20.6s9.2 20.6 20.6 20.6 20.6-9.2 20.6-20.6S377 546 365.7 546zM128.3 421.3c-13.6 0-24.7 11.1-24.7 24.7s11.1 24.7 24.7 24.7S153 459.6 153 446s-11.1-24.7-24.7-24.7z" fill="#FFFFFF"></path><path d="M191.4 414.6c-1.8-5.2-7.4-8-12.7-6.3l-18.7 6.3c-8.1-8.2-19.3-13.3-31.8-13.3-24.6 0-44.7 20-44.7 44.7s20 44.7 44.7 44.7 44.7-20 44.7-44.7c0-4.8-0.8-9.5-2.2-13.8l14.4-4.8c5.2-1.9 8-7.5 6.3-12.8z m-63.1 56c-13.6 0-24.7-11.1-24.7-24.7s11.1-24.7 24.7-24.7 24.7 11.1 24.7 24.7-11.1 24.7-24.7 24.7zM329.4 427.4l-3.5-11c12.3-8 20.5-21.8 20.5-37.5 0-24.6-20-44.7-44.7-44.7s-44.7 20-44.7 44.7 20 44.7 44.7 44.7c1.8 0 3.6-0.1 5.3-0.3l3.2 10.2c1.3 4.3 5.3 7 9.5 7 1 0 2-0.2 3-0.5 5.5-1.7 8.4-7.4 6.7-12.6z m-18.5-25.6c-0.4 0.1-0.8 0.3-1.1 0.4-2.5 0.9-5.2 1.4-8 1.4-13.6 0-24.7-11.1-24.7-24.7s11.1-24.7 24.7-24.7 24.7 11.1 24.7 24.7c0 10.3-6.5 19.2-15.6 22.9zM338 497.6c1 0 2-0.2 3-0.5 5.3-1.7 8.2-7.3 6.5-12.5l-6-19.1c-1.7-5.3-7.3-8.2-12.5-6.5-5.3 1.7-8.2 7.3-6.5 12.5l6 19.1c1.3 4.3 5.2 7 9.5 7zM438 505.2l-8 6.1c-4.4 3.3-5.3 9.6-1.9 14 2 2.6 5 3.9 8 3.9 2.1 0 4.2-0.7 6-2l8-6.1c4.4-3.3 5.3-9.6 1.9-14-3.3-4.4-9.6-5.2-14-1.9zM531.6 446.6c-3.3-4.4-9.6-5.3-14-1.9l-8 6.1c-4.4 3.3-5.3 9.6-1.9 14 2 2.6 5 3.9 8 3.9 2.1 0 4.2-0.7 6-2l8-6.1c4.4-3.3 5.3-9.6 1.9-14zM477.8 474.9l-8 6.1c-4.4 3.3-5.3 9.6-1.9 14 2 2.6 5 3.9 8 3.9 2.1 0 4.2-0.7 6-2l8-6.1c4.4-3.3 5.3-9.6 1.9-14-3.3-4.3-9.6-5.2-14-1.9zM398.2 535.5l-3.6 2.7c-7.4-7.5-17.6-12.2-28.9-12.2-1.7 0-3.3 0.1-4.9 0.3l-1.1-3.6c-1.7-5.3-7.3-8.2-12.6-6.5-5.3 1.7-8.2 7.3-6.5 12.6l1.5 4.9c-10.3 7.4-17 19.4-17 33 0 22.4 18.2 40.6 40.6 40.6s40.6-18.2 40.6-40.6c0-3.8-0.5-7.5-1.5-11l5.5-4.2c4.4-3.3 5.3-9.6 1.9-14-3.3-4.5-9.6-5.4-14-2z m-53.1 31.1c0-11.4 9.2-20.6 20.6-20.6s20.6 9.2 20.6 20.6-9.2 20.6-20.6 20.6-20.6-9.2-20.6-20.6z" fill="#154580"></path><path d="M863.8 414.8H666.9v-200c0-41.8-34-75.8-75.8-75.8H275.2c-41.8 0-75.8 34-75.8 75.8v585.4c0 41.8 34 75.8 75.8 75.8h588.5c41.8 0 75.8-33.6 75.8-74.9V489.8c0.1-41.4-33.9-75-75.7-75zM591.2 836h-316c-19.7 0-35.8-16-35.8-35.8V409l2.5-0.8c5.2-1.8 8-7.4 6.3-12.7-1.3-3.9-4.9-6.5-8.7-6.8V214.9c0-19.7 16-35.8 35.8-35.8h315.9c19.7 0 35.8 16 35.8 35.8V435c-1.9 0.2-3.9 1-5.5 2.3-4.2 3.6-4.7 9.9-1.1 14.1l6.5 7.6 0.1 0.1v341.2c-0.1 19.7-16.1 35.7-35.8 35.7z m308.4-34.9c0 19.3-16 34.9-35.8 34.9H658c5.7-10.7 9-22.8 9-35.8V500.5c2.3 0 4.6-0.8 6.4-2.4 4.2-3.6 4.7-9.9 1.1-14.1l-6.5-7.6c-0.3-0.4-0.7-0.7-1.1-1.1v-20.5h196.9c19.7 0 35.8 15.7 35.8 34.9v311.4z" fill="#154580"></path><path d="M732.9 552.5c-3.6-4.2-9.9-4.7-14.1-1.1-4.2 3.6-4.7 9.9-1.1 14.1l6.5 7.6c2 2.3 4.8 3.5 7.6 3.5 2.3 0 4.6-0.8 6.5-2.4 4.2-3.6 4.7-9.9 1.1-14.1l-6.5-7.6zM700.4 514.5c-3.6-4.2-9.9-4.7-14.1-1.1s-4.7 9.9-1.1 14.1l6.5 7.6c2 2.3 4.8 3.5 7.6 3.5 2.3 0 4.6-0.8 6.5-2.4 4.2-3.6 4.7-9.9 1.1-14.1l-6.5-7.6z" fill="#154580"></path><path d="M493.7 223h-121c-5.5 0-10-4.5-10-10s4.5-10 10-10h121c5.5 0 10 4.5 10 10s-4.5 10-10 10z" fill="#154580"></path><path d="M597.3 320.1c-33.6 0-60.9 27.3-60.9 60.9s27.3 60.9 60.9 60.9 60.9-27.3 60.9-60.9-27.3-60.9-60.9-60.9z" fill="#FFFFFF"></path><path d="M597.3 300.1c-44.6 0-80.9 36.3-80.9 80.9 0 44.6 36.3 80.9 80.9 80.9 44.6 0 80.9-36.3 80.9-80.9 0-44.6-36.3-80.9-80.9-80.9zM536.5 381c0-33.6 27.3-60.9 60.9-60.9s60.9 27.3 60.9 60.9-27.3 60.9-60.9 60.9-60.9-27.3-60.9-60.9z" fill="#154580"></path></g></svg>`,
      },
      {
        label: "Data Engineering & Analytics",
        description:
          "We enable real estate businesses to harness data for insights into market trends, pricing strategies, occupancy rates, and portfolio performance.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 486.00 503.50 L 361.00 503.50 L 354.00 500.50 L 346.50 493.00 L 343.50 486.00 L 343.50 393.00 L 346.50 386.00 L 354.00 378.50 L 362.50 375.00 L 323.00 335.50 L 311.00 344.50 L 293.00 353.50 L 280.00 357.50 L 263.50 360.00 L 264.00 391.50 L 294.00 391.50 L 301.00 394.50 L 308.50 402.00 L 310.50 406.00 L 311.50 409.00 L 311.50 486.00 L 308.50 493.00 L 301.00 500.50 L 294.00 503.50 L 217.00 503.50 L 214.00 502.50 L 210.00 500.50 L 202.50 493.00 L 199.50 486.00 L 199.50 409.00 L 202.50 402.00 L 210.00 394.50 L 214.00 392.50 L 217.00 391.50 L 247.50 391.00 L 247.50 360.00 L 231.00 357.50 L 218.00 353.50 L 200.00 344.50 L 188.00 335.50 L 133.00 389.50 L 121.50 377.00 L 175.50 323.00 L 166.50 311.00 L 157.50 293.00 L 153.50 280.00 L 151.00 263.50 L 120.00 263.50 L 119.50 294.00 L 118.50 297.00 L 116.50 301.00 L 109.00 308.50 L 102.00 311.50 L 25.00 311.50 L 18.00 308.50 L 10.50 301.00 L 7.50 294.00 L 7.50 217.00 L 10.50 210.00 L 18.00 202.50 L 25.00 199.50 L 102.00 199.50 L 105.00 200.50 L 109.00 202.50 L 116.50 210.00 L 119.50 217.00 L 119.50 247.00 L 151.00 247.50 L 153.50 231.00 L 157.50 218.00 L 163.50 205.00 L 175.50 188.00 L 138.00 150.50 L 128.00 157.50 L 109.00 165.50 L 101.00 166.50 L 100.00 167.50 L 75.00 167.50 L 57.00 162.50 L 47.00 157.50 L 38.00 151.50 L 23.50 137.00 L 18.50 130.00 L 12.50 118.00 L 9.50 109.00 L 8.50 101.00 L 7.50 100.00 L 7.50 75.00 L 12.50 57.00 L 18.50 45.00 L 31.00 29.50 L 45.00 18.50 L 57.00 12.50 L 75.00 7.50 L 100.00 7.50 L 101.00 8.50 L 109.00 9.50 L 118.00 12.50 L 130.00 18.50 L 137.00 23.50 L 151.50 38.00 L 157.50 47.00 L 162.50 57.00 L 167.50 75.00 L 167.50 100.00 L 166.50 101.00 L 165.50 109.00 L 157.50 128.00 L 150.50 138.00 L 188.00 175.50 L 200.00 166.50 L 218.00 157.50 L 231.00 153.50 L 247.50 151.00 L 247.00 119.50 L 217.00 119.50 L 210.00 116.50 L 202.50 109.00 L 200.50 105.00 L 199.50 102.00 L 199.50 25.00 L 202.50 18.00 L 210.00 10.50 L 217.00 7.50 L 294.00 7.50 L 297.00 8.50 L 301.00 10.50 L 308.50 18.00 L 311.50 25.00 L 311.50 102.00 L 308.50 109.00 L 301.00 116.50 L 297.00 118.50 L 294.00 119.50 L 263.50 120.00 L 263.50 151.00 L 280.00 153.50 L 293.00 157.50 L 306.00 163.50 L 323.00 175.50 L 386.50 112.00 L 376.00 108.50 L 369.00 103.50 L 364.50 98.00 L 359.50 87.00 L 359.50 72.00 L 360.50 68.00 L 366.50 58.00 L 374.00 51.50 L 383.50 48.00 L 386.50 36.00 L 392.50 26.00 L 402.00 16.50 L 408.00 12.50 L 422.00 7.50 L 441.00 7.50 L 448.00 9.50 L 461.00 16.50 L 470.50 26.00 L 476.50 36.00 L 479.50 48.00 L 485.00 49.50 L 493.00 54.50 L 499.50 62.00 L 501.50 66.00 L 503.50 72.00 L 503.50 87.00 L 501.50 93.00 L 496.50 101.00 L 487.00 108.50 L 479.00 111.50 L 412.00 111.50 L 335.50 188.00 L 344.50 200.00 L 353.50 218.00 L 357.50 231.00 L 360.00 247.50 L 391.50 247.00 L 391.50 217.00 L 394.50 210.00 L 402.00 202.50 L 406.00 200.50 L 409.00 199.50 L 486.00 199.50 L 493.00 202.50 L 500.50 210.00 L 503.50 217.00 L 503.50 294.00 L 502.50 297.00 L 500.50 301.00 L 493.00 308.50 L 486.00 311.50 L 409.00 311.50 L 402.00 308.50 L 394.50 301.00 L 392.50 297.00 L 391.50 294.00 L 391.00 263.50 L 360.00 263.50 L 357.50 280.00 L 353.50 293.00 L 347.50 306.00 L 335.50 323.00 L 388.00 375.50 L 486.00 375.50 L 493.00 378.50 L 500.50 386.00 L 503.50 393.00 L 503.50 486.00 L 500.50 493.00 L 493.00 500.50 L 486.00 503.50 Z M 143.50 117.00 L 147.50 109.00 L 150.50 98.00 L 150.50 77.00 L 148.50 69.00 L 143.50 57.00 L 136.50 47.00 L 128.00 38.50 L 118.00 31.50 L 109.00 27.50 L 98.00 24.50 L 89.00 24.50 L 87.00 23.50 L 86.00 24.50 L 72.00 25.50 L 57.00 31.50 L 47.00 38.50 L 38.50 47.00 L 31.50 57.00 L 27.50 66.00 L 24.50 77.00 L 24.50 98.00 L 27.50 109.00 L 32.00 117.50 L 33.50 117.00 L 40.50 107.00 L 49.00 99.50 L 62.50 92.00 L 58.50 87.00 L 55.50 79.00 L 55.50 64.00 L 57.50 58.00 L 62.50 50.00 L 70.00 43.50 L 80.00 39.50 L 95.00 39.50 L 105.00 43.50 L 112.50 50.00 L 116.50 56.00 L 119.50 64.00 L 119.50 79.00 L 116.50 87.00 L 112.50 92.00 L 126.00 99.50 L 133.50 106.00 L 141.50 117.00 L 143.50 117.00 Z M 295.50 39.00 L 295.50 32.00 L 293.50 27.00 L 287.00 23.50 L 224.00 23.50 L 219.00 25.50 L 215.50 32.00 L 216.00 39.50 L 295.50 39.00 Z M 471.50 95.00 L 476.00 94.50 L 480.00 92.50 L 484.50 88.00 L 486.50 84.00 L 486.50 75.00 L 484.50 71.00 L 480.00 66.50 L 476.00 64.50 L 467.00 64.50 L 463.00 66.50 L 458.50 71.00 L 456.50 75.00 L 456.00 79.50 L 439.50 79.00 L 439.50 72.00 L 443.50 62.00 L 450.00 54.50 L 461.00 48.50 L 461.50 45.00 L 458.50 39.00 L 451.00 30.50 L 439.00 24.50 L 425.00 24.50 L 421.00 25.50 L 412.00 30.50 L 406.50 36.00 L 401.50 45.00 L 400.50 55.00 L 399.50 56.00 L 399.50 63.00 L 387.00 64.50 L 383.00 66.50 L 378.50 71.00 L 376.50 75.00 L 376.50 84.00 L 378.50 88.00 L 383.00 92.50 L 387.00 94.50 L 391.00 94.50 L 392.00 95.50 L 471.50 95.00 Z M 295.50 71.00 L 295.00 55.50 L 215.50 56.00 L 216.00 71.50 L 295.50 71.00 Z M 92.50 86.00 L 96.00 84.50 L 100.50 80.00 L 102.50 76.00 L 102.50 67.00 L 100.50 63.00 L 96.00 58.50 L 92.00 56.50 L 83.00 56.50 L 79.00 58.50 L 74.50 63.00 L 72.50 67.00 L 72.50 76.00 L 74.50 80.00 L 79.00 84.50 L 83.00 86.50 L 92.50 86.00 Z M 287.50 103.00 L 292.00 101.50 L 294.50 98.00 L 295.50 95.00 L 295.00 87.50 L 215.50 88.00 L 215.50 95.00 L 217.50 100.00 L 224.00 103.50 L 287.50 103.00 Z M 88.50 151.00 L 98.00 150.50 L 109.00 147.50 L 121.00 141.50 L 130.50 134.00 L 130.50 131.00 L 125.50 123.00 L 116.00 113.50 L 110.00 109.50 L 96.00 104.50 L 79.00 104.50 L 75.00 105.50 L 69.00 107.50 L 59.00 113.50 L 47.50 126.00 L 44.50 134.00 L 54.00 141.50 L 69.00 148.50 L 77.00 150.50 L 88.50 151.00 Z M 278.50 199.00 L 274.50 187.00 L 270.50 180.00 L 259.00 168.50 L 252.00 168.50 L 250.00 169.50 L 242.50 177.00 L 237.50 185.00 L 232.50 197.00 L 233.00 199.50 L 278.50 199.00 Z M 214.50 199.00 L 217.50 188.00 L 223.50 176.00 L 223.00 174.50 L 212.00 179.50 L 203.00 185.50 L 188.50 199.00 L 214.50 199.00 Z M 322.50 199.00 L 313.00 189.50 L 304.00 182.50 L 289.00 174.50 L 287.50 175.00 L 293.50 188.00 L 297.00 199.50 L 322.50 199.00 Z M 103.50 231.00 L 103.50 224.00 L 101.50 219.00 L 95.00 215.50 L 32.00 215.50 L 27.00 217.50 L 23.50 224.00 L 24.00 231.50 L 103.50 231.00 Z M 207.50 247.00 L 207.50 234.00 L 208.50 233.00 L 208.50 225.00 L 209.50 224.00 L 210.50 216.00 L 178.00 215.50 L 171.50 230.00 L 168.50 247.00 L 207.50 247.00 Z M 286.50 247.00 L 286.50 236.00 L 285.50 235.00 L 285.50 228.00 L 284.50 227.00 L 284.50 221.00 L 283.00 215.50 L 227.50 216.00 L 226.50 226.00 L 225.50 227.00 L 225.50 235.00 L 224.50 236.00 L 225.00 247.50 L 286.50 247.00 Z M 342.50 247.00 L 339.50 230.00 L 333.00 215.50 L 300.50 216.00 L 301.50 224.00 L 302.50 225.00 L 304.00 247.50 L 342.50 247.00 Z M 487.50 231.00 L 487.50 224.00 L 485.50 219.00 L 479.00 215.50 L 416.00 215.50 L 411.00 217.50 L 407.50 224.00 L 408.00 231.50 L 487.50 231.00 Z M 103.50 263.00 L 103.00 247.50 L 23.50 248.00 L 24.00 263.50 L 103.50 263.00 Z M 487.50 263.00 L 487.00 247.50 L 407.50 248.00 L 408.00 263.50 L 487.50 263.00 Z M 210.50 295.00 L 209.50 287.00 L 208.50 286.00 L 207.00 263.50 L 168.50 264.00 L 171.50 281.00 L 178.00 295.50 L 210.50 295.00 Z M 283.50 295.00 L 285.50 276.00 L 286.50 275.00 L 286.00 263.50 L 224.50 264.00 L 224.50 275.00 L 225.50 276.00 L 225.50 284.00 L 226.50 285.00 L 228.00 295.50 L 283.50 295.00 Z M 333.50 295.00 L 339.50 281.00 L 342.50 264.00 L 304.00 263.50 L 303.50 277.00 L 302.50 278.00 L 302.50 286.00 L 301.50 287.00 L 300.50 295.00 L 333.50 295.00 Z M 95.50 295.00 L 100.00 293.50 L 102.50 290.00 L 103.50 287.00 L 103.00 279.50 L 23.50 280.00 L 23.50 287.00 L 25.50 292.00 L 32.00 295.50 L 95.50 295.00 Z M 479.50 295.00 L 484.00 293.50 L 486.50 290.00 L 487.50 287.00 L 487.00 279.50 L 407.50 280.00 L 407.50 287.00 L 409.50 292.00 L 416.00 295.50 L 479.50 295.00 Z M 223.50 336.00 L 217.50 323.00 L 214.00 311.50 L 188.50 312.00 L 203.00 325.50 L 212.00 331.50 L 222.00 336.50 L 223.50 336.00 Z M 259.50 342.00 L 270.50 331.00 L 274.50 324.00 L 278.50 312.00 L 233.00 311.50 L 232.50 314.00 L 236.50 324.00 L 242.50 334.00 L 252.00 342.50 L 259.50 342.00 Z M 289.50 336.00 L 299.00 331.50 L 308.00 325.50 L 321.50 312.00 L 297.00 311.50 L 291.50 328.00 L 287.50 335.00 L 288.00 336.50 L 289.50 336.00 Z M 122.00 429.50 L 115.00 422.50 L 104.00 415.50 L 91.00 410.50 L 83.00 409.50 L 82.00 408.50 L 61.00 408.50 L 46.00 412.50 L 39.00 415.50 L 28.00 422.50 L 21.00 429.50 L 8.50 417.00 L 22.00 405.50 L 42.00 395.50 L 59.00 391.50 L 84.00 391.50 L 106.00 397.50 L 121.00 405.50 L 130.00 412.50 L 134.50 417.00 L 122.00 429.50 Z M 479.50 487.00 L 484.00 485.50 L 487.50 479.00 L 487.50 400.00 L 484.00 393.50 L 479.00 391.50 L 368.00 391.50 L 361.50 395.00 L 359.50 400.00 L 359.50 479.00 L 363.00 485.50 L 368.00 487.50 L 479.50 487.00 Z M 295.50 423.00 L 295.50 416.00 L 293.50 411.00 L 287.00 407.50 L 224.00 407.50 L 219.00 409.50 L 215.50 416.00 L 216.00 423.50 L 295.50 423.00 Z M 471.00 471.50 L 376.00 471.50 L 375.50 408.00 L 391.50 408.00 L 392.00 455.50 L 407.00 455.50 L 408.00 439.50 L 423.00 439.50 L 423.50 455.00 L 439.00 455.50 L 439.50 424.00 L 455.00 423.50 L 455.50 455.00 L 471.50 456.00 L 471.00 471.50 Z M 100.00 451.50 L 92.00 445.50 L 79.00 440.50 L 64.00 440.50 L 60.00 441.50 L 51.00 445.50 L 43.00 451.50 L 31.50 439.00 L 44.00 429.50 L 57.00 424.50 L 61.00 423.50 L 82.00 423.50 L 99.00 429.50 L 111.50 439.00 L 100.00 451.50 Z M 295.50 455.00 L 295.00 439.50 L 215.50 440.00 L 216.00 455.50 L 295.50 455.00 Z M 78.00 503.50 L 65.00 503.50 L 58.00 500.50 L 50.50 493.00 L 47.50 486.00 L 47.50 473.00 L 50.50 466.00 L 58.00 458.50 L 65.00 455.50 L 78.00 455.50 L 85.00 458.50 L 92.50 466.00 L 95.50 473.00 L 95.50 486.00 L 92.50 493.00 L 85.00 500.50 L 78.00 503.50 Z M 287.50 487.00 L 292.00 485.50 L 294.50 482.00 L 295.50 479.00 L 295.00 471.50 L 215.50 472.00 L 215.50 479.00 L 217.50 484.00 L 224.00 487.50 L 287.50 487.00 Z M 74.50 486.00 L 78.50 482.00 L 78.50 477.00 L 74.00 472.50 L 69.00 472.50 L 64.50 477.00 L 64.50 482.00 L 69.00 486.50 L 74.50 486.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "AI & Machine Learning",
        description:
          "We integrate AI-driven capabilities such as property recommendations, price prediction, demand forecasting, and intelligent search to create smarter real estate platforms.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
  <path d="M 225.00 502.50 L 204.00 502.50 L 203.00 501.50 L 199.00 501.50 L 188.00 497.50 L 177.00 490.50 L 167.00 494.50 L 159.00 495.50 L 158.00 496.50 L 140.00 496.50 L 123.00 491.50 L 110.00 483.50 L 99.50 473.00 L 90.50 457.00 L 87.50 446.00 L 87.50 438.00 L 72.00 434.50 L 55.00 425.50 L 42.50 414.00 L 34.50 402.00 L 30.50 393.00 L 27.50 381.00 L 27.50 359.00 L 30.50 347.00 L 36.50 334.00 L 26.00 328.50 L 12.50 316.00 L 4.50 303.00 L -0.50 286.00 L -0.50 268.00 L 3.50 253.00 L 11.50 239.00 L 22.50 228.00 L 17.50 217.00 L 15.50 209.00 L 15.50 203.00 L 14.50 202.00 L 15.50 182.00 L 19.50 169.00 L 27.50 155.00 L 37.00 144.50 L 48.00 136.50 L 61.50 130.00 L 59.50 123.00 L 59.50 103.00 L 60.50 102.00 L 60.50 97.00 L 65.50 83.00 L 71.50 73.00 L 87.00 57.50 L 104.00 48.50 L 116.00 45.50 L 138.00 45.50 L 139.00 46.50 L 147.00 47.50 L 156.50 32.00 L 169.00 20.50 L 179.00 14.50 L 189.00 10.50 L 197.00 9.50 L 198.00 8.50 L 220.00 8.50 L 237.00 13.50 L 253.00 23.50 L 264.50 36.00 L 273.50 53.00 L 274.00 114.50 L 303.00 114.50 L 304.50 113.00 L 310.50 103.00 L 304.50 94.00 L 303.50 90.00 L 303.50 76.00 L 310.50 63.00 L 319.00 56.50 L 329.00 53.50 L 337.00 53.50 L 344.00 55.50 L 351.00 59.50 L 357.50 66.00 L 361.50 74.00 L 362.50 78.00 L 361.50 93.00 L 357.50 101.00 L 348.00 109.50 L 336.00 113.50 L 325.00 112.50 L 315.50 128.00 L 310.00 131.50 L 273.50 132.00 L 274.00 167.50 L 370.00 167.50 L 394.50 139.00 L 394.50 112.00 L 383.00 106.50 L 375.50 97.00 L 373.50 91.00 L 372.50 81.00 L 375.50 70.00 L 382.00 61.50 L 392.00 55.50 L 395.00 54.50 L 410.00 54.50 L 419.00 58.50 L 427.50 67.00 L 430.50 73.00 L 431.50 76.00 L 431.50 91.00 L 427.50 100.00 L 419.00 108.50 L 410.50 112.00 L 410.50 145.00 L 407.50 150.00 L 378.00 183.50 L 274.00 183.50 L 274.00 212.50 L 377.00 212.50 L 411.50 172.00 L 420.00 163.50 L 423.00 162.50 L 454.00 162.50 L 457.50 154.00 L 465.00 146.50 L 476.00 141.50 L 488.00 141.50 L 497.00 144.50 L 506.50 153.00 L 511.50 163.00 L 511.50 179.00 L 507.50 188.00 L 499.00 196.50 L 493.00 199.50 L 489.00 200.50 L 476.00 200.50 L 472.00 199.50 L 466.00 196.50 L 457.50 188.00 L 453.00 179.50 L 428.00 179.50 L 388.50 225.00 L 384.00 228.50 L 273.50 229.00 L 274.00 282.50 L 383.00 282.50 L 393.50 292.00 L 428.00 331.50 L 454.00 331.50 L 457.50 323.00 L 468.00 313.50 L 477.00 310.50 L 488.00 310.50 L 501.00 316.50 L 508.50 325.00 L 511.50 333.00 L 511.50 348.00 L 506.50 358.00 L 497.00 366.50 L 489.00 369.50 L 476.00 369.50 L 466.00 365.50 L 457.50 357.00 L 453.00 348.50 L 422.00 348.50 L 418.00 346.50 L 377.00 299.50 L 274.00 299.50 L 274.00 326.50 L 374.00 326.50 L 378.00 327.50 L 410.50 365.00 L 410.50 399.00 L 419.00 402.50 L 427.50 411.00 L 430.50 417.00 L 432.50 425.00 L 431.50 436.00 L 427.50 445.00 L 420.00 452.50 L 409.00 457.50 L 396.00 457.50 L 392.00 456.50 L 382.00 450.50 L 376.50 444.00 L 372.50 434.00 L 373.50 418.00 L 378.50 409.00 L 383.00 404.50 L 389.00 400.50 L 394.50 399.00 L 394.50 373.00 L 370.00 343.50 L 274.00 343.50 L 273.50 379.00 L 311.00 379.50 L 315.50 383.00 L 325.00 399.50 L 328.00 398.50 L 338.00 398.50 L 347.00 401.50 L 357.50 411.00 L 360.50 416.00 L 362.50 423.00 L 362.50 434.00 L 356.50 447.00 L 346.00 455.50 L 340.00 457.50 L 325.00 457.50 L 322.00 456.50 L 315.00 452.50 L 308.50 446.00 L 303.50 436.00 L 303.50 421.00 L 307.50 412.00 L 310.50 409.00 L 303.50 397.00 L 273.00 396.50 L 272.50 465.00 L 263.50 480.00 L 254.00 489.50 L 239.00 498.50 L 225.00 502.50 Z M 220.50 486.00 L 231.00 483.50 L 239.00 479.50 L 250.50 469.00 L 256.50 459.00 L 256.50 271.00 L 251.00 266.50 L 243.00 263.50 L 233.00 263.50 L 227.00 265.50 L 223.00 268.50 L 216.00 268.50 L 211.50 264.00 L 211.50 257.00 L 214.00 253.50 L 228.00 247.50 L 240.00 246.50 L 241.00 247.50 L 251.00 248.50 L 255.00 250.50 L 256.50 250.00 L 256.50 179.00 L 250.00 173.50 L 239.00 170.50 L 228.00 172.50 L 222.00 176.50 L 215.00 176.50 L 210.50 173.00 L 209.50 167.00 L 213.00 161.50 L 223.00 156.50 L 231.00 154.50 L 244.00 154.50 L 256.50 158.00 L 257.50 57.00 L 248.50 42.00 L 236.00 31.50 L 228.00 27.50 L 218.00 24.50 L 201.00 24.50 L 191.00 27.50 L 180.00 33.50 L 170.50 42.00 L 164.50 51.00 L 165.00 53.50 L 172.00 56.50 L 182.50 66.00 L 189.50 78.00 L 192.50 88.00 L 193.50 102.00 L 192.50 103.00 L 192.50 111.00 L 189.00 116.50 L 182.00 118.50 L 176.50 115.00 L 175.50 113.00 L 176.50 97.00 L 173.50 84.00 L 167.00 74.50 L 162.00 70.50 L 153.00 66.50 L 148.00 66.50 L 145.00 64.50 L 133.00 61.50 L 116.00 62.50 L 105.00 66.50 L 97.00 71.50 L 85.50 83.00 L 79.50 94.00 L 76.50 104.00 L 76.50 122.00 L 80.50 135.00 L 85.00 141.50 L 89.00 144.50 L 95.00 146.50 L 100.00 146.50 L 108.00 143.50 L 114.00 145.50 L 116.50 149.00 L 116.50 156.00 L 112.00 160.50 L 105.00 162.50 L 90.00 162.50 L 78.00 157.50 L 72.50 153.00 L 68.00 146.50 L 54.00 152.50 L 41.50 164.00 L 33.50 178.00 L 30.50 190.00 L 30.50 202.00 L 33.50 214.00 L 37.00 219.50 L 46.00 216.50 L 62.00 216.50 L 69.00 218.50 L 80.00 224.50 L 90.50 235.00 L 91.50 237.00 L 91.50 244.00 L 87.00 248.50 L 80.00 248.50 L 72.00 239.50 L 64.00 234.50 L 56.00 232.50 L 51.00 232.50 L 43.00 234.50 L 31.00 242.50 L 23.50 251.00 L 19.50 258.00 L 16.50 267.00 L 15.50 280.00 L 19.50 295.00 L 26.50 306.00 L 39.00 316.50 L 54.00 321.50 L 58.50 325.00 L 59.50 328.00 L 58.50 334.00 L 50.50 344.00 L 45.50 356.00 L 44.50 365.00 L 43.50 366.00 L 43.50 373.00 L 44.50 374.00 L 45.50 384.00 L 51.50 397.00 L 65.00 411.50 L 78.00 418.50 L 94.00 421.50 L 107.00 417.50 L 121.00 410.50 L 126.50 406.00 L 129.50 402.00 L 131.50 396.00 L 135.00 393.50 L 142.00 393.50 L 145.50 397.00 L 146.50 399.00 L 145.50 407.00 L 142.50 413.00 L 137.00 419.50 L 126.00 427.50 L 113.00 433.50 L 105.00 435.50 L 103.50 437.00 L 103.50 442.00 L 105.50 450.00 L 114.50 465.00 L 128.00 475.50 L 139.00 479.50 L 152.00 480.50 L 153.00 479.50 L 162.00 478.50 L 171.00 474.50 L 177.00 470.50 L 183.50 464.00 L 187.50 457.00 L 188.50 442.00 L 183.50 430.00 L 184.50 426.00 L 188.00 422.50 L 195.00 421.50 L 200.50 426.00 L 202.50 431.00 L 205.50 442.00 L 205.50 453.00 L 201.50 467.00 L 196.50 475.00 L 191.50 480.00 L 204.00 485.50 L 208.00 485.50 L 209.00 486.50 L 220.50 486.00 Z M 405.50 96.00 L 411.00 93.50 L 414.50 89.00 L 415.50 87.00 L 415.50 80.00 L 414.50 77.00 L 409.00 71.50 L 402.00 69.50 L 396.00 71.50 L 390.50 77.00 L 389.50 87.00 L 392.50 92.00 L 397.00 95.50 L 400.00 96.50 L 405.50 96.00 Z M 335.50 96.00 L 340.00 94.50 L 343.50 91.00 L 345.50 87.00 L 345.50 79.00 L 337.00 70.50 L 328.00 70.50 L 321.50 76.00 L 319.50 80.00 L 319.50 86.00 L 322.50 92.00 L 327.00 95.50 L 330.00 96.50 L 335.50 96.00 Z M 483.50 184.00 L 489.00 182.50 L 493.50 178.00 L 495.50 174.00 L 495.50 168.00 L 494.50 165.00 L 489.00 159.50 L 485.00 157.50 L 480.00 157.50 L 475.00 159.50 L 471.50 163.00 L 469.50 167.00 L 469.50 175.00 L 472.50 180.00 L 476.00 182.50 L 481.00 184.50 L 483.50 184.00 Z M 175.00 222.50 L 171.00 222.50 L 167.00 220.50 L 158.00 210.50 L 149.00 206.50 L 143.00 206.50 L 142.00 205.50 L 141.00 206.50 L 133.00 207.50 L 125.00 211.50 L 120.00 210.50 L 115.50 205.00 L 115.50 200.00 L 119.00 195.50 L 125.00 192.50 L 136.00 189.50 L 149.00 189.50 L 160.00 192.50 L 170.00 198.50 L 179.50 209.00 L 180.50 217.00 L 175.00 222.50 Z M 211.00 339.50 L 196.00 339.50 L 192.00 338.50 L 186.00 336.50 L 176.00 330.50 L 168.50 323.00 L 162.50 313.00 L 159.50 302.00 L 159.50 294.00 L 164.00 289.50 L 171.00 289.50 L 175.50 294.00 L 176.50 302.00 L 180.50 311.00 L 188.00 318.50 L 197.00 322.50 L 201.00 322.50 L 202.00 323.50 L 210.00 322.50 L 214.00 324.50 L 216.50 328.00 L 216.50 335.00 L 211.00 339.50 Z M 134.00 347.50 L 126.00 347.50 L 115.00 342.50 L 102.50 331.00 L 98.50 325.00 L 94.50 313.00 L 94.50 296.00 L 98.00 291.50 L 105.00 290.50 L 110.50 295.00 L 111.50 298.00 L 110.50 300.00 L 110.50 308.00 L 112.50 315.00 L 115.50 320.00 L 123.00 327.50 L 129.00 330.50 L 134.00 331.50 L 137.50 335.00 L 138.50 343.00 L 134.00 347.50 Z M 484.50 353.00 L 489.00 351.50 L 493.50 347.00 L 495.50 342.00 L 495.50 338.00 L 493.50 333.00 L 489.00 328.50 L 481.00 326.50 L 474.00 329.50 L 471.50 332.00 L 468.50 341.00 L 470.50 347.00 L 475.00 351.50 L 480.00 353.50 L 484.50 353.00 Z M 333.50 441.00 L 337.00 440.50 L 342.50 437.00 L 345.50 432.00 L 345.50 424.00 L 343.50 420.00 L 340.00 416.50 L 335.00 414.50 L 330.00 414.50 L 326.00 416.50 L 320.50 422.00 L 319.50 431.00 L 321.50 435.00 L 326.00 439.50 L 332.00 441.50 L 333.50 441.00 Z M 403.50 441.00 L 409.00 439.50 L 413.50 435.00 L 415.50 431.00 L 415.50 425.00 L 414.50 422.00 L 409.00 416.50 L 405.00 414.50 L 400.00 414.50 L 395.00 416.50 L 391.50 420.00 L 389.50 424.00 L 389.50 432.00 L 392.50 437.00 L 396.00 439.50 L 402.00 441.50 L 403.50 441.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "AR, VR & 3D Technologies",
        description:
          "We leverage immersive technologies to enable virtual property tours, 3D visualization, and interactive experiences that enhance buyer engagement and decision-making.",
        iconSvg: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M7 9.5L12 12M7 9.5V14.5L12 17M7 9.5L12 7L17 9.5M12 12L17 9.5M12 12V17M17 9.5V14.5L12 17M8 4H6C4.89543 4 4 4.89543 4 6V8M8 20H6C4.89543 20 4 19.1046 4 18V16M16 4H18C19.1046 4 20 4.89543 20 6V8M16 20H18C19.1046 20 20 19.1046 20 18V16" stroke="#154580" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>`,
      },
      {
        label: "IoT & Smart Building Solutions",
        description:
          "We integrate real estate platforms with IoT-enabled systems to support smart buildings, energy monitoring, access control, and predictive maintenance.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 331.00 95.50 L 180.00 95.50 L 175.50 91.00 L 175.50 32.00 L 184.00 23.50 L 326.00 23.50 L 329.00 24.50 L 334.50 30.00 L 335.50 33.00 L 335.50 91.00 L 331.00 95.50 Z M 319.50 79.00 L 319.00 39.50 L 191.50 40.00 L 192.00 79.50 L 207.50 79.00 L 207.50 60.00 L 212.00 55.50 L 299.00 55.50 L 303.50 60.00 L 303.50 79.00 L 319.50 79.00 Z M 287.50 79.00 L 287.00 71.50 L 223.50 72.00 L 224.00 79.50 L 287.50 79.00 Z M 296.00 487.50 L 215.00 487.50 L 209.00 484.50 L 202.50 478.00 L 199.50 472.00 L 199.50 344.00 L 181.00 343.50 L 171.00 340.50 L 161.00 335.50 L 149.50 326.00 L 140.00 311.50 L 124.00 311.50 L 108.50 332.00 L 109.00 334.50 L 138.00 350.50 L 143.50 356.00 L 143.50 363.00 L 142.50 365.00 L 139.00 367.50 L 135.50 368.00 L 135.50 435.00 L 134.50 437.00 L 131.00 439.50 L 28.00 439.50 L 24.50 437.00 L 23.50 435.00 L 23.50 368.00 L 20.00 367.50 L 16.50 365.00 L 15.50 363.00 L 15.50 356.00 L 16.50 354.00 L 21.00 350.50 L 76.00 319.50 L 83.00 319.50 L 91.00 324.50 L 93.00 324.50 L 112.50 298.00 L 116.00 295.50 L 135.00 295.50 L 135.50 277.00 L 137.50 269.00 L 141.50 260.00 L 149.50 249.00 L 164.00 237.50 L 176.00 233.50 L 183.50 222.00 L 190.00 215.50 L 196.00 211.50 L 207.00 207.50 L 225.00 207.50 L 228.50 202.00 L 188.00 167.50 L 128.00 167.50 L 127.50 235.00 L 125.00 238.50 L 123.00 239.50 L 20.00 239.50 L 18.00 238.50 L 15.50 235.00 L 15.50 106.00 L 17.50 102.00 L 22.00 97.50 L 26.00 95.50 L 117.00 95.50 L 121.00 97.50 L 125.50 102.00 L 127.50 106.00 L 128.00 151.50 L 195.00 151.50 L 242.00 190.50 L 244.00 190.50 L 251.00 186.50 L 263.00 183.50 L 263.50 173.00 L 216.50 141.00 L 215.50 139.00 L 215.50 112.00 L 231.00 111.50 L 231.50 130.00 L 278.50 162.00 L 279.50 164.00 L 279.50 183.00 L 297.00 188.50 L 305.00 193.50 L 309.00 197.50 L 310.50 197.00 L 310.50 195.00 L 328.50 154.00 L 332.00 151.50 L 367.00 151.50 L 367.50 130.00 L 369.50 126.00 L 374.00 121.50 L 378.00 119.50 L 485.00 119.50 L 489.00 121.50 L 493.50 126.00 L 495.50 130.00 L 495.50 205.00 L 493.50 209.00 L 489.00 213.50 L 485.00 215.50 L 460.00 215.50 L 459.50 217.00 L 463.50 227.00 L 463.50 235.00 L 459.00 239.50 L 404.00 239.50 L 402.00 238.50 L 399.50 235.00 L 399.50 227.00 L 403.50 217.00 L 403.00 215.50 L 378.00 215.50 L 374.00 213.50 L 369.50 209.00 L 367.50 205.00 L 367.50 168.00 L 342.00 167.50 L 340.50 169.00 L 330.50 194.00 L 327.50 199.00 L 327.50 201.00 L 324.50 206.00 L 324.50 208.00 L 321.50 213.00 L 324.50 219.00 L 328.00 231.50 L 338.00 233.50 L 353.00 241.50 L 361.50 249.00 L 369.50 260.00 L 375.50 277.00 L 375.50 298.00 L 371.50 311.00 L 367.50 318.00 L 361.50 326.00 L 353.00 333.50 L 345.00 338.50 L 334.00 342.50 L 311.50 344.00 L 311.50 472.00 L 308.50 478.00 L 302.00 484.50 L 296.00 487.50 Z M 111.50 191.00 L 111.00 111.50 L 31.50 112.00 L 32.00 191.50 L 111.50 191.00 Z M 79.00 183.50 L 64.00 183.50 L 54.00 179.50 L 43.50 169.00 L 39.50 159.00 L 39.50 144.00 L 43.50 134.00 L 54.00 123.50 L 64.00 119.50 L 79.00 119.50 L 89.00 123.50 L 99.50 134.00 L 103.50 144.00 L 103.50 159.00 L 99.50 169.00 L 89.00 179.50 L 79.00 183.50 Z M 479.50 175.00 L 479.00 135.50 L 383.50 136.00 L 384.00 175.50 L 479.50 175.00 Z M 76.50 166.00 L 80.00 164.50 L 84.50 160.00 L 86.50 156.00 L 86.50 147.00 L 84.50 143.00 L 80.00 138.50 L 76.00 136.50 L 67.00 136.50 L 63.00 138.50 L 58.50 143.00 L 56.50 147.00 L 56.50 156.00 L 58.50 160.00 L 63.00 164.50 L 67.00 166.50 L 76.50 166.00 Z M 479.50 199.00 L 479.00 191.50 L 383.50 192.00 L 384.00 199.50 L 479.50 199.00 Z M 319.50 327.00 L 331.00 325.50 L 340.00 321.50 L 353.50 308.00 L 358.50 295.00 L 358.50 280.00 L 357.50 276.00 L 350.50 263.00 L 340.00 253.50 L 331.00 249.50 L 320.00 248.50 L 314.00 246.50 L 311.50 243.00 L 310.50 232.00 L 305.50 219.00 L 295.00 207.50 L 283.00 201.50 L 279.50 202.00 L 279.50 232.00 L 285.00 234.50 L 292.50 242.00 L 295.50 249.00 L 295.50 262.00 L 294.50 265.00 L 292.50 269.00 L 285.00 276.50 L 278.00 279.50 L 265.00 279.50 L 258.00 276.50 L 250.50 269.00 L 248.50 265.00 L 247.50 262.00 L 247.50 249.00 L 248.50 246.00 L 250.50 242.00 L 258.00 234.50 L 263.50 232.00 L 263.50 202.00 L 260.00 201.50 L 248.00 207.50 L 239.50 216.00 L 236.50 222.00 L 232.00 226.50 L 225.00 226.50 L 221.00 224.50 L 210.00 224.50 L 203.00 227.50 L 195.50 235.00 L 192.50 244.00 L 189.00 247.50 L 180.00 249.50 L 171.00 253.50 L 159.50 264.00 L 152.50 279.00 L 152.50 295.00 L 157.50 308.00 L 168.00 319.50 L 180.00 325.50 L 199.00 327.50 L 199.50 311.00 L 200.50 308.00 L 209.00 298.50 L 215.00 295.50 L 296.00 295.50 L 302.00 298.50 L 310.50 308.00 L 311.50 311.00 L 311.50 327.00 L 319.50 327.00 Z M 111.50 223.00 L 111.00 207.50 L 31.50 208.00 L 32.00 223.50 L 111.50 223.00 Z M 443.50 223.00 L 441.00 215.50 L 422.00 215.50 L 419.50 222.00 L 420.00 223.50 L 443.50 223.00 Z M 274.50 262.00 L 278.50 258.00 L 278.50 253.00 L 274.00 248.50 L 269.00 248.50 L 264.50 253.00 L 264.50 258.00 L 269.00 262.50 L 274.50 262.00 Z M 199.00 279.50 L 183.50 279.00 L 184.00 263.50 L 199.50 264.00 L 199.00 279.50 Z M 231.00 279.50 L 215.50 279.00 L 216.00 263.50 L 231.50 264.00 L 231.00 279.50 Z M 327.00 279.50 L 311.50 279.00 L 312.00 263.50 L 327.50 264.00 L 327.00 279.50 Z M 443.00 321.50 L 430.00 313.50 L 421.00 312.50 L 420.00 311.50 L 407.00 314.50 L 397.00 321.50 L 385.50 309.00 L 393.00 302.50 L 406.00 296.50 L 410.00 295.50 L 429.00 295.50 L 445.00 301.50 L 454.50 309.00 L 443.00 321.50 Z M 295.50 327.00 L 294.50 315.00 L 292.00 312.50 L 289.00 311.50 L 222.00 311.50 L 219.00 312.50 L 216.50 315.00 L 215.50 318.00 L 216.00 327.50 L 295.50 327.00 Z M 426.00 338.50 L 423.00 336.50 L 417.00 336.50 L 414.00 338.50 L 402.50 326.00 L 408.00 321.50 L 413.00 319.50 L 426.00 319.50 L 433.00 322.50 L 437.50 327.00 L 426.00 338.50 Z M 103.50 351.00 L 80.00 337.50 L 55.50 351.00 L 103.50 351.00 Z M 295.50 439.00 L 295.50 344.00 L 216.00 343.50 L 215.50 439.00 L 295.50 439.00 Z M 462.00 447.50 L 449.00 447.50 L 442.00 444.50 L 434.50 437.00 L 432.00 431.50 L 423.00 431.50 L 420.50 437.00 L 413.00 444.50 L 409.00 446.50 L 406.00 447.50 L 393.00 447.50 L 386.00 444.50 L 378.50 437.00 L 376.00 431.50 L 364.00 431.50 L 360.50 429.00 L 359.50 427.00 L 359.50 380.00 L 378.00 352.50 L 380.00 351.50 L 443.00 351.50 L 446.50 354.00 L 458.50 373.00 L 462.00 376.50 L 488.00 382.50 L 494.50 386.00 L 495.50 388.00 L 495.50 427.00 L 494.50 429.00 L 491.00 431.50 L 479.00 431.50 L 476.50 437.00 L 469.00 444.50 L 462.00 447.50 Z M 278.00 385.50 L 272.00 380.50 L 263.00 376.50 L 248.00 376.50 L 239.00 380.50 L 233.00 385.50 L 221.50 373.00 L 232.00 364.50 L 242.00 360.50 L 246.00 359.50 L 265.00 359.50 L 279.00 364.50 L 289.50 373.00 L 278.00 385.50 Z M 119.50 423.00 L 119.00 367.50 L 39.50 368.00 L 40.00 423.50 L 55.50 423.00 L 55.50 388.00 L 60.00 383.50 L 99.00 383.50 L 101.00 384.50 L 103.50 388.00 L 103.50 423.00 L 119.50 423.00 Z M 399.50 375.00 L 399.00 367.50 L 389.00 367.50 L 383.50 375.00 L 399.50 375.00 Z M 439.50 375.00 L 434.00 367.50 L 415.50 368.00 L 416.00 375.50 L 439.50 375.00 Z M 261.00 402.50 L 258.00 400.50 L 253.00 400.50 L 250.00 402.50 L 238.50 390.00 L 242.00 386.50 L 249.00 383.50 L 262.00 383.50 L 269.00 386.50 L 272.50 391.00 L 261.00 402.50 Z M 479.50 415.00 L 479.50 399.00 L 478.00 397.50 L 454.00 391.50 L 375.50 392.00 L 376.00 415.50 L 378.50 410.00 L 386.00 402.50 L 393.00 399.50 L 406.00 399.50 L 413.00 402.50 L 420.50 410.00 L 423.00 415.50 L 432.00 415.50 L 434.50 410.00 L 442.00 402.50 L 446.00 400.50 L 449.00 399.50 L 462.00 399.50 L 469.00 402.50 L 476.50 410.00 L 478.50 415.00 L 479.50 415.00 Z M 87.50 423.00 L 87.50 400.00 L 72.00 399.50 L 71.50 423.00 L 87.50 423.00 Z M 258.00 424.50 L 251.00 423.50 L 246.50 418.00 L 247.50 411.00 L 253.00 406.50 L 260.00 407.50 L 264.50 413.00 L 263.50 420.00 L 258.00 424.50 Z M 402.50 430.00 L 406.50 426.00 L 406.50 421.00 L 402.00 416.50 L 397.00 416.50 L 392.50 421.00 L 392.50 426.00 L 397.00 430.50 L 402.50 430.00 Z M 458.50 430.00 L 462.50 426.00 L 462.50 421.00 L 458.00 416.50 L 453.00 416.50 L 448.50 421.00 L 448.50 426.00 L 453.00 430.50 L 458.50 430.00 Z M 289.50 471.00 L 292.00 470.50 L 294.50 468.00 L 295.50 465.00 L 295.00 455.50 L 215.50 456.00 L 216.50 468.00 L 219.00 470.50 L 222.00 471.50 L 289.50 471.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
    ],
  },

  who_we_work_with: {
    title: "Real Estate Software Development Solutions, We Are Experts At",
    subtitle:
      "Get software solutions that don’t just transform how your real estate business operates but also reset your growth trajectory, giving you a competitive edge so you are always ready and one step ahead of the competition.",
    cards: [
      {
        label: "Property Listing Software",
        image: "/images/icons/property-listing.svg",
      },
      {
        label: "Real Estate Asset Management Software",
        image: "/images/icons/asset-management.svg",
      },
      {
        label: "Real Estate Valuation Engines",
        image: "/images/icons/valuation.svg",
      },
      {
        label: "Real Estate Inventory Management Software",
        image: "/images/icons/inventory.svg",
      },
      {
        label: "Real Estate Transaction Software (RETS)",
        image: "/images/icons/transaction.svg",
      },
      {
        label: "Integrated Workplace Management Systems (IWMS)",
        image: "/images/icons/workplace.svg",
      },
      {
        label: "Home Loan Management Software",
        image: "/images/icons/home-loan.svg",
      },
      {
        label: "IDX Integration",
        image: "/images/icons/files.svg",
      },
      {
        label: "Multiple Listing Service (MLS) Integration",
        image: "/images/icons/mls.svg",
      },
      {
        label: "GPS Integration",
        image: "/images/icons/gps.svg",
      },
      {
        label: "Real Estate Brokerage Management Software",
        image: "/images/icons/brokerage.svg",
      },
      {
        label: "Mortgage Management Software",
        image: "/images/icons/mortgage.svg",
      },
      {
        label: "eSignature Integration",
        image: "/images/icons/badge-check.svg",
      },
      {
        label: "3D Visualization/ 360 degree Virtual Tours",
        image: "/images/icons/3d.svg",
      },
      {
        label: "Real Estate Auction Software",
        image: "/images/icons/real-estate.svg",
      },
      {
        label: "Real Estate Online Booking System",
        image: "/images/icons/event-management.svg",
      },
      {
        label: "Tenant Engagement Software",
        image: "/images/icons/tenant.svg",
      },
      {
        label: "Bid Management Software",
        image: "/images/icons/auction.svg",
      },
      {
        label: "Interest Rate Calculators",
        image: "/images/icons/calculator.svg",
      },
      {
        label: "Easy to Access & Secure Deal Rooms",
        image: "/images/icons/deal.svg",
      },
    ],
  },

  engagement_models: {
    title: "Our Engagement Models",
    subtitle:
      "Choose from flexible hiring models to hire real estate software developers as per your project needs and budget.",
    cards: [
      {
        label: "Hire Real Estate Software Developers",
        description:
          "Augment your team with vetted developers who adjust to your work environment and accelerate your development.",
        iconSvg: "/images/dev-placeholder.webp",
      },
      {
        label: "Hire Real Estate Software Development Team",
        description:
          "Get a custom team consisting of developers, designers, engineers, QA experts, and a project manager for streamlined and faster time-to-market.",
        iconSvg: "/images/tech-team-placeholder.webp",
      },
      {
        label: "Get CTO Consultation & Insights",
        description:
          "Hire experts in tech and product leadership to bring in a new set of eyes to your project and ensure its success.",
        iconSvg: "/images/cto-placeholder.webp",
      },
    ],
  },

  why_choose_us: {
    title: "Why Choose Shuru as Your Real Estate Software Development Company?",
    desc: "At Shuru, we don’t just build technology for the sake of digitalization or automation. We assess your business challenges and customer preferences to identify the technology integration potential and build the roadmap for designing and developing cutting-edge solutions. Partner with a top-rated real estate software development company to confidently manage your operations and scale.",
    img: "/images/why-shuru-services.jpg",
    list: [
      "Top 1% Tech Developers",
      "Founder-led Engineering",
      "Custom Real Estate Solutions",
      "Rigorous Team Curation",
      "Flexible Hiring Models",
      "AI-Native Approach",
      "Chaos to Engineered Clarity",
    ],
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "How much does it cost to build real estate software?",
        a: "The cost of real estate software development ranges somewhere between $50,000 $100,000. However, the cost largely depends on the complexity of the software, technology integration requirements, features, tech stack used, team size, and others. Sophisticated real estate applications or platforms with high-end features or AI capabilities can even cost you around $200,000.",
      },
      {
        q: "How long will it take to build a custom real estate software solution?",
        a: "It takes 8 to 12 weeks to build a real estate software from scratch. However, the development timeline depends on the team's skill set, team size, budget, tech stack required, complexity of the software, business needs, and more. It’s always best to discuss your project milestones and align them with your timeline with the development team so everyone is on the same page and can collaborate to successfully deliver the intended outcome.",
      },
      {
        q: "Why should I outsource my real estate software development to Shuru?",
        a: "Shuru is a trusted real estate software development company offering boutique engineering services to help you turn your business challenges into digital-led success. We have the top 1% developers with years of technical experience in handling all types of projects across diverse industries. Our team’s motto is led and defined by our founders, who believe in accountability, taking the responsibility of your project from day one, so you get what we promised.",
      },
      {
        q: "What benefits will I get from developing a real estate software solution?",
        a: `Software development in real estate is not just for the sake of technological transformation. But it's more about identifying the pain points of the real estate sector and its customers to build custom solutions for the businesses to address them. Here are some of the notable benefits of real estate software development:
- Streamlines property management and operational workflows
- Enhances customer experience through automation and personalization
- Improves decision-making with real-time data analytics and insights
- Reduces manual errors and administrative overhead
- Accelerates sales and leasing processes with digital tools
- Strengthens communication between agents, clients, and tenants
- Enables scalability and flexibility for business growth
- Boosts revenue through AI-driven lead generation and smart marketing
If you want to leverage these benefits for your real estate business, get in touch with our experts today!
`,
      },
    ],
  },

  insights_title: "Our Insights",
};
