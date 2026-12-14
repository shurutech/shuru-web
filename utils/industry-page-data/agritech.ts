// src/utils/industry-page-data/agritech.ts
import type { Industry } from "@/utils/industry-page-data/types";
import { TECH_STACK_ICONS } from "../icons-svg";

export const AGRITECH_INDUSTRY: Industry = {
  slug: "agritech",

  metadata: {
    title: "AgriTech Development Company",
    description:
      "Design and build innovative software solutions for smart farming, supply optimization, and sustainable agriculture with the best agriTech development company.",
  },

  landing: {
    title: "AgriTech<br />Development Company",
    subtitle:
      "Shuru helps scale agribusiness and AgriTech startups with end-to-end engineering capabilities and AI solutions for higher operational efficiency, sustainable growth, and profitability",
    cta: { route: "/contact-us", text: "Book a meeting" },
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  intro: {
    title: "Digitizing Farms for Higher Yield and Sustainable Growth",
    body: "Grow your agribusiness with Shuru’s expertise in technology consulting and software engineering. From precision farming to GPS guidance systems, remote IoT sensing, AI automation, cloud computing, location and mapping services, we can help you build custom agriculture software aligned to your specific needs. Harvest smarter, reduce costs, automate processes, and take data-driven decisions for modern sustainable farming.",
    bgType: "dark",
  },

  offerings: {
    title: "Agriculture Software Development Company",
    description:
      "We offer a suite of agriculture software development services to build next-gen robust AgriTech products that automate, streamline, and optimize farming operations.",
    data: [
      {
        label: "Agriculture Farm Management Software",
        description:
          "Scalable farm management software centralizes crop planning, inspections, labor, accounting, and inventory, empowering efficient operations through advanced agriculture software development services and AgriTech solutions.",
      },
      {
        label: "Livestock Management Software",
        description:
          "Comprehensive livestock software simplifies data analysis, financial tracking, breeding, and inventory, supporting farmers with powerful agriculture software solutions and expert Agritech software development services.",
      },
      {
        label: "Food Safety & Compliance Software",
        description:
          "Food safety software ensures compliance with FDA, USDA, FSMA, and EPA standards, offering traceability, hazard planning, and monitoring through advanced AgriTech services.",
      },
      {
        label: "Farm Accounting Software",
        description:
          "Custom farm accounting software tracks expenses, assets, inventories, and profitability, delivering complete financial visibility through trusted agriculture software development services and AgriTech solutions.",
      },
      {
        label: "Smart Agriculture Software (AI)",
        description:
          "AI-powered smart agriculture software automates processes, enhances transparency, enables traceability, and improves decision-making using sensors, GIS mapping, and intelligent AgriTech solutions.",
      },
      {
        label: "Precision Agriculture Software",
        description:
          "Precision agriculture software uses sensors, data analytics, and smart farming apps to optimize resources, increase productivity, and support modern farming through powerful agriculture software solutions.",
      },
      {
        label: "Dispensary Software",
        description:
          "Dispensary software integrates MRP, ROP, EOQ, and waste management features, streamlining seed-to-sale operations with specialized Agritech software development and agriculture software services.",
      },
      {
        label: "Drone Automation Software",
        description:
          "Drone automation software enables aerial mapping, crop analysis, and monitoring, empowering farmers with advanced agriculture software development services and high-precision AgriTech solutions.",
      },
      {
        label: "Supply Chain & Traceability Software",
        description:
          "Enable end-to-end traceability from farm to market with Track produce movement, ensure quality compliance, improve transparency, and support data-driven decisions across the agricultural value chain.",
      },
    ],
  },

  cta_block_1: {
    title: "Want to Build Your Own Smart Farming Solution?",
    email: "hello@shurutech.com",
  },

  data_points: {
    title: "Reduce Costs, Boost Yields, and Optimize Operations",
    // subtitle: "Technology-driven agriculture outcomes",
    desc: "Shuru is here to reinvent farming methods so your yield and profits don’t depend on unpredictable weather. We support your farming venture with technology consulting, custom software development services, and AI solutions for real-time farm monitoring, climate forecasting, disease management, precision agriculture, and smart farming practices for quality yield. Turn every acre, crop, and season in your favor with tech-driven intelligence.",
    bars: [
      { text: "60% higher productivity", fill_value: "60%" },
      { text: "30% cost reduction", fill_value: "30%" },
      { text: "40% reduced environmental impact", fill_value: "40%" },
    ],
    img: "/images/industry/agritech.webp",
  },

  ai_solutions: {
    title: "Harvest the Power of AI for Intelligent Farming",
    subtitle:
      "Leverage the power of AI to turn farming challenges into opportunities to improve your crop yield, maximize revenue, enable supply chain traceability, control pests, and allocate resources efficiently.",
    cards: [
      {
        label: "AI-Powered Crop Intelligence",
        description:
          "AI analyzes soil, weather, and crop data to deliver precise recommendations, improving yields, reducing risks, and supporting smarter farm decisions effortlessly.",
        iconSvg: "/images/icons/crop.svg",
      },
      {
        label: "Smart Yield Forecasting",
        description:
          "AI models forecast crop yields using real-time environmental insights, enabling farmers to plan resources, maximize output, and meet market demands confidently.",
        iconSvg: "/images/icons/yield-forecast.svg",
      },
      {
        label: "Automated Farm Operations",
        description:
          "AI automates repetitive tasks, enhances machinery efficiency, and reduces manual effort, ensuring improved accuracy, productivity, and operational consistency across farms.",
        iconSvg: "/images/icons/automated-farm.svg",
      },
      {
        label: "Precision Resource Management",
        description:
          "AI helps farmers optimize water, fertilizer, and energy usage by analyzing real-time field conditions, reducing costs and improving sustainability across farming operations.",
        iconSvg: "/images/icons/resource-capacity.svg",
      },
      {
        label: "Predictive Pest & Disease Control",
        description:
          "AI detects early signs of pest outbreaks and diseases, enabling timely interventions, protecting crops, and reducing reliance on chemical treatments significantly.",
        iconSvg: "/images/icons/pest-control.svg",
      },
      {
        label: "Intelligent Supply Chain Traceability",
        description:
          "AI tracks produce through every supply chain stage, improving quality control, reducing waste, and building customer trust with complete product traceability.",
        iconSvg: "/images/icons/trace.svg",
      },
    ],
  },

  cta_block_2: {
    title: "Need AI to Help You Predict Pests, Diseases, and Weather Impact?",
    email: "hello@shurutech.com",
  },

  tech_stack: {
    // only this grid title should be changed
    grid_title: "Agritech Software Development Tech Stack",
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

  who_we_serve: {
    title: "Robust Agriculture Solutions to Boost Your Agribusiness",
    subtitle: "",
    cards: [
      {
        label: "Supply Chain & Food Security",
        description:
          "Blockchain-based supply chain solutions increase transparency, prevent counterfeit products, enable smart contracts, and strengthen food security while empowering farming operations.",
        image: "/images/icons/supply-chain.svg",
      },
      {
        label: "Farm Management Systems",
        description:
          "Custom farm management systems improve decision-making, optimize operations, increase productivity, support real-time insights, and help farmers maximize overall revenue effectively.",
        image: "/images/icons/farm-management.svg",
      },
      {
        label: "Smart IoT Sensors",
        description:
          "IoT-powered sensors enable remote monitoring of crops, irrigation, soil moisture, and weather conditions, helping farmers make decisions and optimize resources.",
        image: "/images/icons/iot.svg",
      },
      {
        label: "Robotics & Automation",
        description:
          "Agricultural robotics integrates GPS, AI, and telematics to automate machinery, improve precision, reduce labor, and enable predictive maintenance for performance.",
        image: "/images/icons/rpa.svg",
      },
      {
        label: "Weather Predictions & Monitoring",
        description:
          "Advanced agricultural software analyzes satellite data, IoT sensor inputs, and historical records to deliver accurate weather predictions and support decisions.",
        image: "/images/icons/weather.svg",
      },
      {
        label: "Vertical & Indoor Farming",
        description:
          "Vertical farming software controls climate conditions, tracks crop growth, and uses image recognition to optimize yields in modern urban farms. ",
        image: "/images/icons/farming.svg",
      },
    ],
  },

  engagement_models: {
    title: "Our Engagement Models",
    subtitle:
      "Choose from flexible hiring models to hire agriculture software developers as per your project needs and budget.",
    cards: [
      {
        label: "Hire Agriculture Software Developers",
        description:
          "Augment your team with vetted developers who adjust to your work environment and accelerate your development.",
        iconSvg: "/images/dev-placeholder.webp",
      },
      {
        label: "Hire Agriculture Software Development Team",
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
    title: "Why Choose Shuru as Your AgriTech Development Company?",
    desc: "As a leading custom agriculture software development company, we understand that every venture is unique. That is why Shuru offers boutique software engineering, where we design and develop applications tailored to your business challenges, market trends, and user preferences. With Shuru, you get more than a development team. You get a strategic technology partner committed to transforming agriculture for a smarter, more resilient future.",
    img: "/images/why-shuru-services.jpg",
    list: [
      "Top 1% Tech Talent",
      "Founder-led Engineering",
      "Experimental Mindset",
      "Rigorous Team Curation",
      "Custom AgriTech Solutions",
      "Flexible Hiring Models",
      "Faster Time-To-Market",
      "Agile Development Process",
      "AI-Native Delivery",
    ],
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "Why should I outsource my agriculture software development project to Shuru?",
        a: "We have the top 1% tech developers, engineers, and experts handpicked by our founders based on their technical knowledge, industry experience, and working acumen. We not only build a technology solution for you but also study your business and research your market to identify what’s missing, roadblocks, and your goals for developing a custom solution that addresses your challenges and aligns with your agribusiness’s vision.",
      },
      {
        q: "What is the cost of building an AgriTech solution from scratch?",
        a: "The cost of developing an Agritech solution depends on various factors, including the app’s complexity, features, tech stack used, capability scope, integrations, developers’ skill set, team size, development timeline, and more. We always recommend that you discuss your project expectations and budget with your development partner before starting. To get a custom quote for your project, get in touch with our experts.",
      },
      {
        q: "How long does it take to build an agriculture application?",
        a: "It takes around 10 weeks to 18 weeks for our developers to build an agriculture app. However, the AgriTech development time depends on the app’s complexity, features, integration scope, and team size. If you have a specific timeline to launch the app, please discuss it with your development team so the project milestones are aligned accordingly.",
      },
      {
        q: "Why is custom agriculture software development important?",
        a: "Every business has its own vision, ambitions, and technology requirements. Custom agriculture development offers the flexibility to develop a tailored platform or application that caters to your business’s unique needs. Unlike pre-built solutions, which are more restrictive when it comes to capabilities, a custom solution is built around your business, embedded with features that fulfill your objectives, resolve real-time challenges, and meet specific customer demands.",
      },
    ],
  },

  insights_title: "Our Insights",
};
