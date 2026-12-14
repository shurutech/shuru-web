// src/utils/industry-page-data/on-demand.ts
import type { Industry } from "@/utils/industry-page-data/types";
import { TECH_STACK_ICONS } from "../icons-svg";

export const ON_DEMAND_INDUSTRY: Industry = {
  slug: "on-demand-apps",

  metadata: {
    title: "On-Demand App Development Company",
    description:
      "Hire the most trusted On-demand app development company building fast, scalable applications with real-time tracking, payments, automation, and other high-end features.",
  },

  landing: {
    title: "On-Demand<br />App Development",
    subtitle:
      "Build feature-rich, AI-powered, high-performing on-demand apps that delight your users, boost engagement, and build a strong brand image.",
    cta: { route: "/contact-us", text: "Book a meeting" },
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  intro: {
    title: "Modern On-Demand Solutions That Put Your Users First",
    body: "The digital age is defined by on-demand apps that bring convenience to users’ fingertips. If you are a service-based startup or looking to enter this sector, the best way to capture the market is to launch your branded on-demand app. Shuru offers a full suite of on-demand app development services, helping you ideate, design, build, and deploy robust and scalable on-demand apps. Partner with the top on-demand app development firm to build a custom on-demand app that’s user-centric and business-focused.",
    bgType: "dark",
  },

  offerings: {
    title: "On-Demand App Development Services",
    description:
      "Get our on-demand app development services to build reliable, intuitive, and highly responsive apps that offer value to users and bring in long-term business benefits.",
    data: [
      {
        label: "On-Demand Food Delivery App Development",
        description:
          "Create high-speed food delivery apps with real-time order tracking, smart restaurant listings, seamless payments, route optimization, and an intuitive user experience for customers.",
      },
      {
        label: "On-Demand Service Booking Apps",
        description:
          "Create user-friendly platforms enabling customers to book home services, beauty, wellness, cleaning, and repair professionals instantly with automated scheduling and secure payments.",
      },
      {
        label: "On-Demand Marketplace App Development",
        description:
          "Develop scalable multi-vendor marketplaces connecting customers with service providers, offering smooth bookings, secure transactions, smart matching, and real-time communication tools.",
      },
      {
        label: "On-Demand Ride-Hailing Apps",
        description:
          "Launch Uber-like apps for taxis, bikes, rentals, and carpools featuring live tracking, automated dispatching, fare estimation, and safety integrations for users.",
      },
      {
        label: "On-Demand Telemedicine Apps",
        description:
          "Offer remote consultations, appointment booking, medicine delivery, and digital health records through secure, HIPAA-compliant telemedicine platforms with AI-assisted diagnostics and reminders.",
      },
      {
        label: "On-Demand Logistics & Fleet Management Apps",
        description:
          "Enhance logistics operations with intelligent dispatch, fleet tracking, automated routing, driver management, and real-time performance analytics for seamless supply chain efficiency.",
      },
      {
        label: "On-Demand Rental App Development",
        description:
          "Create platforms allowing users to rent vehicles, properties, equipment, or products with instant availability checks, booking management, secure payments, and verification features.",
      },
      {
        label: "On-Demand Home Cleaning & Maintenance Apps",
        description:
          "Enable users to book cleaners, electricians, plumbers, and technicians easily with real-time availability, work tracking, automated reminders, and seamless in-app payments.",
      },
      {
        label: "On-Demand Fitness Apps",
        description:
          "Offer virtual workouts, personal trainers, nutrition plans, and wellness programs with live sessions, progress tracking, AI recommendations, and flexible scheduling options.",
      },
    ],
  },

  cta_block_1: {
    title: "Want to Turn Your Idea Into a High-Impact App?",
    email: "hello@shurutech.com",
  },

  ai_solutions: {
    title: "AI-Powered Features That Elevate Your On-Demand App Experience",
    subtitle: "Intelligence across pricing, routing, and engagement",
    cards: [
      {
        label: "Smart Recommendations",
        description:
          "Get a smart recommendation feature in your app where AI analyzes customer history, orders, and preferences to suggest personalized products and services.",
        iconSvg: "/images/icons/recommend.svg",
      },
      {
        label: "Dynamic Pricing Optimization",
        description:
          "Add a dynamic price optimization feature in your apps to automatically adjust the price as per availability, demand, and market trends.",
        iconSvg: "/images/icons/dynamic-pricing.svg",
      },
      {
        label: "Proactive Alerts & Notifications",
        description:
          "Send timely profile updates, orders tracking messages, and campaign notifications based on real-time user location and behaviour.",
        iconSvg: "/images/icons/proactive-alert.svg",
      },
      {
        label: "AI Chatbots & Virtual Assistants",
        description:
          "Offer 24/7 instant support and easy access to FAQs so users can get their queries resolved quickly, increasing their satisfaction.",
        iconSvg: "/images/icons/chatbot2.svg",
      },
      {
        label: "Real-Time Route Optimization",
        description:
          "Integrate AI route optimization features in your food delivery, taxi, and pickup & delivery apps, where the driver gets the fastest route to reach the users.",
        iconSvg: "/images/icons/route.svg",
      },
      {
        label: "Customer Feedback Analysis",
        description:
          "Get a smart analytics dashboard to unify and understand insights extracted from customer reviews, support chats, and feedback.",
        iconSvg: "/images/icons/feedback.svg",
      },
    ],
  },

  cta_block_2: {
    title: "Looking To Supercharge Your On-Demand App with AI Features?",
    email: "hello@shurutech.com",
  },

  tech_stack: {
    // only this grid title should be changed
    grid_title: "On-Demand Software Development Tech Stack",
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

  who_we_work_with: {
    title: "Industry-Specific On-Demand Apps Built for Real-World Impact",
    subtitle:
      "Hire on-demand app developers to build user-friendly and innovative apps for diverse industry use cases.",
    cards: [
      {
        label: "Healthcare",
        image: "/images/icons/healthcare.svg",
      },
      {
        label: "Transportation",
        image: "/images/icons/transportation.svg",
      },
      {
        label: "Logistics",
        image: "/images/icons/logistics.svg",
      },
      {
        label: "Food Delivery",
        image: "/images/icons/food-delivery.svg",
      },
      {
        label: "Home Services",
        image: "/images/icons/home-services.svg",
      },
      {
        label: "Entertainment and Media",
        image: "/images/icons/entertainment.svg",
      },
      {
        label: "eCommerce",
        image: "/images/icons/ecommerce.svg",
      },
      {
        label: "Education",
        image: "/images/icons/education.svg",
      },
      {
        label: "Beauty & Wellness",
        image: "/images/icons/wellness.svg",
      },
      {
        label: "Fitness & Sports",
        image: "/images/icons/fitness.svg",
      },
      {
        label: "Automotive",
        image: "/images/icons/automotive.svg",
      },
      {
        label: "Legal & Professional Services",
        image: "/images/icons/legal.svg",
      },
      {
        label: "Travel & Tourism",
        image: "/images/icons/travel.svg",
      },
      {
        label: "Real Estate & Property Services",
        image: "/images/icons/real-estate.svg",
      },
      {
        label: "Event Management",
        image: "/images/icons/event-management.svg",
      },
    ],
  },

  engagement_models: {
    title: "Our Engagement Models",
    subtitle:
      "Choose flexible hiring models to hire on-demand app developers as per your needs and budget.",
    cards: [
      {
        label: "Hire On-Demand App Developers",
        description:
          "Augment your team with vetted developers who integrate quickly and deliver faster.",
        iconSvg: "/images/dev-placeholder.webp",
      },
      {
        label: "Hire On-Demand App Development Team",
        description:
          "A dedicated team including developers, designers, QA, and a project manager.",
        iconSvg: "/images/tech-team-placeholder.webp",
      },
      {
        label: "Get CTO Consultation & Insights",
        description:
          "Strategic guidance on architecture, scalability, security, and growth.",
        iconSvg: "/images/cto-placeholder.webp",
      },
    ],
  },

  why_choose_us: {
    title: "Why Choose Shuru As Your On-Demand App Development Company?",
    desc: "Every brilliant app starts with a brilliant team. Partnering with Shuru means you get a team that is technically sound, lives by the motto of deep accountability, and understands how modern on-demand businesses thrive. So, with us, you don’t only launch a custom-built app but also get tech support on how to differentiate your app experience from your competitors to lead your market. We help you launch an on-demand app that stands out, adapts fast, and accelerates your digital growth.",
    img: "/images/why-shuru-services.jpg",
    list: [
      "Top 1% Developers",
      "Founder-led Engineering",
      "AI-Native Approach",
      "Custom On-Demand Apps",
      "Flexible Hiring Models",
      "Rigorous Team Curation",
      "Chaos To Engineered Clarity",
      "Experimental Mindset",
      "Faster Time-to-Market",
    ],
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "How much does on-demand app development cost?",
        a: "The cost of on-demand app development is around $50,000 to $100,000 if you are looking to build average or basic apps. However, the cost of on-demand app development primarily depends on the app’s features, complexity, scalability, technology stack used, geographical location, and team size. To get a custom quote for your project, get in touch with us.",
      },
      {
        q: "How much time does it take to build an on-demand app?",
        a: "It takes 8 to 12 weeks for the development team to build an on-demand app from scratch. But it may take longer for the developers to build your app, depending on its features, integrations required, scale, and the development team’s size. It’s always best for you to discuss your timeline with your development partner so the project’s milestones are aligned accordingly.",
      },
      {
        q: "How will an on-demand mobile app benefit my business?",
        a: "If you are looking to start your B2C brand or have a company in travel, food, education, beauty, fitness, real estate, e-commerce, transportation, or basically any business where you are offering your product/service directly to customers, launching your branded app will bring in multiple benefits. The on-demand app makes your service easily accessible to users, increases engagement, automates workflows like booking & payment, increases customer retention, grows revenue through new channels and enables you to expand your services.",
      },
      {
        q: "Why should I outsource my on-demand app development to Shuru?",
        a: "Shuru has the top 1% of developers and engineers who bring in years of experience, technical expertise, and business understanding. This helps them grasp the project requirements, challenges and their potential solution better and build a custom app as per your specific needs. Moreover, we are a trusted on-demand app development company because of the accountability we show in our projects. Our founders get involved in your projects from day one, assembling your team, overseeing milestones, and monitoring quality standards so you get what we promised and no less. With Shuru, you get quality engineers who turn your vision into a tech reality, meeting all your expectations.",
      },
      {
        q: "Do you build custom on-demand apps?",
        a: "Yes! We build custom on-demand apps as per your business domain, needs, and market trends. Our team starts by understanding your requirements and what vision you have for the app. Then, we do our market and competitor research to validate and refine the idea into a more viable app design. Whatever UX/UI, architecture or features we come up with, we always ensure that it is 100% aligned to your business objectives. To build a custom app, contact us today.",
      },
    ],
  },

  insights_title: "Our Insights",
};
