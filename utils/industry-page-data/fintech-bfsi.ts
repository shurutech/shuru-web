// src/utils/industry-page-data/fintech-bfsi.ts
import type { Industry } from "@/utils/industry-page-data/types";
import { TECH_STACK_ICONS } from "../icons-svg";

export const FINTECH_BFSI_INDUSTRY: Industry = {
  slug: "fintech-bfsi",

  metadata: {
    title: "Fintech Software Development Company",
    description:
      "Partner with the best Fintech software development company to build secure, scalable, and compliant solutions for banking, payments, lending, and digital finance platforms.",
  },

  landing: {
    title: "Fintech, Banking,<br />Financial Services & Insurance",
    subtitle: "Powering the future of finance with AI Native Engineering",
    cta: { route: "/contact-us", text: "Book free consultation" },
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  intro: {
    title: "Security. Speed. Scalability.",
    subtitle: "",
    body: "That’s our promise for every fintech product we build. Our Fintech software development services are here to build robust, compliant, and user-friendly financial software tailored to your business goals. From banking apps to trading platforms, digital wallets, and payments apps, we have the expertise to do it all.",
    bgType: "dark",
  },

  offerings: {
    title: "Fintech Software Development Services",
    description:
      "As a leading Fintech software development company, we combine our technical expertise and domain experience to build you scalable, robust, and compliant finance products. Fintech apps or software we develop are market-fit, easy-to-use, and highly secure for users, instilling trust in your brand and services.",
    data: [
      {
        label: "Custom Fintech Software Development",
        description:
          "As a leading fintech software development company, we offer solutions that align with your business needs and help you stay competitive in a fast-changing financial landscape.",
      },
      {
        label: "Fintech App Development Services",
        description:
          "We craft intuitive, secure apps that support digital payments, lending, investing, and more, enhancing customer experience and accelerating your go-to-market.",
      },
      {
        label: "Fintech Strategy & Consulting",
        description:
          "From MVP to compliance strategy, our fintech software development services guide you through product ideation, tech stack selection, and scalable architecture design.",
      },
      {
        label: "Payment Processing Systems",
        description:
          "Hire fintech software developers with deep experience in building high-volume transaction systems tailored to modern financial operations.",
      },
      {
        label: "Peer-To-Peer (P2P) Platforms",
        description:
          "We help you connect borrowers and lenders directly with transparent workflows, secure payments, and smart contract capabilities.",
      },
      {
        label: "Artificial Intelligence Automation Solutions",
        description:
          "Our fintech software development company integrates AI and ML to automate financial workflows, improve decision-making, and deliver hyper-personalized customer experiences.",
      },
      {
        label: "Compliance Monitoring Systems",
        description:
          "Our fintech software development services include rule-based engines, reporting automation, and real-time alert systems that simplify governance and audits.",
      },
      {
        label: "Financial Fraud Detection Software",
        description:
          "Hire fintech software developers to build predictive models that identify threats, minimize losses, and maintain trust across your ecosystem in real time.",
      },
      {
        label: "Intelligent Virtual Assistants",
        description:
          "Our fintech app development services include smart virtual assistants that respond to queries and deliver round-the-clock service across digital channels.",
      },
      {
        label: "Data Analytics System Development",
        description:
          "As a full-stack fintech software development company, we build analytics engines that enhance decision-making, forecasting, and performance monitoring.",
      },
      {
        label: "Digital Wallet Development",
        description:
          "Our fintech software development services include multi-functional digital wallet solutions that support contactless payments, P2P transfers, and cross-border transactions.",
      },
      {
        label: "Financial Services CRM Platform",
        description:
          "We develop powerful CRM systems for banks, lenders, and insurance providers with expertise in customer lifecycle management, data security, and automation in the BFSI domain.",
      },
      {
        label: "Multinational Payments Solutions",
        description:
          "Get our Fintech software development services to enable seamless money transfers across the globe with high speed, transparency, and security.",
      },
      {
        label: "Collaborative Payment Experiences",
        description:
          "Our financial app developers possess the technical expertise to seamlessly integrate payments within social platforms and apps, facilitating smooth group money transfers.",
      },
      {
        label: "Investment Portfolio Management",
        description:
          "We are proficient in developing smart portfolio management solutions to automate portfolio monitoring and risk management, helping clients optimize their resource allocations.",
      },
    ],
  },

  cta_block_1: {
    title: "Got a FinTech idea?<br>Let’s Turn It Into an Intelligent Product.",
    email: "hello@shurutech.com",
  },

  data_points: {
    title: "How Can Our Fintech Software Development Services Benefit BFSI?",
    // subtitle: "Security first engineering with compliance built in",
    desc: "Our Fintech software developers understand the industry, user segments, and regulatory compliance in and out. We know that when building finance software, security comes first, and compliance cannot be compromised. That is why, at the core of our custom Fintech software development services, lies a security-first mindset reinforced with best-in-class encryption, identity management, and data protection. Our finance software development has helped companies achieve:",
    bars: [
      { text: "95% Risk-assessment accuracy", fill_value: "95%" },
      { text: "40% better customer support", fill_value: "40%" },
      { text: "30% improved detection rates", fill_value: "30%" },
    ],
    img: "/images/fintech-placeholder.png",
  },

  // metrics: [
  //   { number: 95, postfix: "%", title: "Risk-assessment accuracy" },
  //   { number: 30, postfix: "%", title: "Increase in customer retention" },
  //   { number: 100, postfix: "+", title: "AI Native Engineers" },
  //   { number: 4, postfix: "", title: "Global Locations" },
  // ],

  ai_solutions: {
    title: "Meet The Future Of Fintech Powered By AI",
    subtitle: "AI systems for support, operations, risk, and growth.",
    cards: [
      {
        label: "AI Chatbots & Virtual Assistants",
        description:
          "Offer 24/7 support, real-time query resolution, and personalized advice through conversational AI and voice-enabled assistants.",
        iconSvg: "/images/icons/chatbot2.svg",
      },
      {
        label: "AI Agents for Financial Operations",
        description:
          "Automate key workflows like loan verification, compliance reporting, and transaction monitoring using intelligent AI agents that act as digital co-workers.",
        iconSvg: "/images/icons/agent.svg",
      },
      {
        label: "Intelligent Fraud Detection",
        description:
          "Identify anomalies, prevent financial crime, and strengthen AML/KYC checks through advanced pattern recognition.",
        iconSvg: "/images/icons/danger.svg",
      },
      {
        label: "Predictive Risk & Credit Modeling",
        description:
          "Use ML-driven predictive analytics to assess creditworthiness and forecast potential defaults with high precision.",
        iconSvg: "/images/icons/data-analysis.svg",
      },
      {
        label: "Personalized Banking Experiences",
        description:
          "Deliver tailored insights and product recommendations powered by AI-driven behavior analysis.",
        iconSvg: "/images/icons/banking.svg",
      },
      {
        label: "Smart Process Automation",
        description:
          "Streamline KYC, reconciliation, and back-office operations with AI-powered document processing and RPA bots.",
        iconSvg: "/images/icons/rpa.svg",
      },
      {
        label: "Generative Financial Insights",
        description:
          "Summarize reports, automate analysis, and create dynamic data visualizations using generative AI models.",
        iconSvg: "/images/icons/insights.svg",
      },
      {
        label: "Agentic Analytics",
        description:
          "Track and identify unusual transfers in real time, pre-qualify candidates, compare quotes, and flag outliers with transparent and solid reasons by assessing bank and bureau data.",
        iconSvg: "/images/icons/analytics.svg",
      },
      {
        label: "AI CCTV Analytics",
        description:
          "Monitor customer queues across all counters and departments to strategize staff allocation during peak times.",
        iconSvg: "/images/icons/cctv.svg",
      },
      {
        label: "Liveness & Face Verification",
        description:
          "Verify and authenticate customer identity using selfie or ID match to speed up onboarding and the KYC process.",
        iconSvg: "/images/icons/face-scan.svg",
      },
      {
        label: "AI Product Photography",
        description:
          "Enable easy and instant claims triage by reading crash or damage photos to estimate severity and route cases to the right adjuster.",
        iconSvg: "/images/icons/photo.svg",
      },
      {
        label: "AI VAPT (AppSec)",
        description:
          "Reduce cost, increase profitability, and improve customer outcomes by instantly scanning claim narratives to spot recovery chances against liable third parties.",
        iconSvg: "/images/icons/code.svg",
      },
      {
        label: "Document AI",
        description:
          "Collect receipts and shipment proofs to auto‑assemble dispute packages and read PDF/AA statements to categorize line‑items for faster underwriting.",
        iconSvg: "/images/icons/document.svg",
      },
    ],
  },

  cta_block_2: {
    title:
      "What’s Stopping Your FinTech App From Being A Success?<br>Let’s Talk & Find Out",
    email: "hello@shurutech.com",
  },

  who_we_serve: {
    title: "Who Can Get Our Finance Software Development Solutions?",
    subtitle: "",
    cards: [
      {
        label: "Banking Providers",
        description:
          "Empower your bank with secure and scalable fintech software development solutions. Modernize legacy systems and enhance customer experiences with cutting-edge software designed for today's digital banking landscape.",
        image: "/images/icons/banking.svg",
      },
      {
        label: "Financial Startups",
        description:
          "Accelerate your fintech startup's growth with a custom Fintech software development company. From MVP development to scalable platforms, we provide the technology to innovate and transform traditional finance.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "Market Data Providers",
        description:
          "Deliver real-time, accurate financial data with our software development for Fintech. Enhance data analytics, ensure seamless integration, and provide clients with the insights they need to make informed decisions.",
        image: "/images/icons/growth.svg",
      },
      {
        label: "Technology Providers",
        description:
          "Collaborate with us to develop fintech software that complements your tech offerings. Integrate advanced financial functionalities, enhance user engagement, and expand your market reach with our Fintech services.",
        image: "/images/icons/code.svg",
      },
      {
        label: "Insurance Providers",
        description:
          "Transform your insurance services with Fintech app development services that streamline policy management, automate claims processing, and enhance customer engagement. Stay ahead in the insurtech revolution.",
        image: "/images/icons/insurance.svg",
      },
      {
        label: "Exchanges and Brokerages",
        description:
          "Optimize trading operations with secure and compliant Fintech software solutions. Enhance user experiences, facilitate real-time transactions, and stay competitive in the fast-paced world of exchanges and brokerages.",
        image: "/images/icons/moneybag.svg",
      },
    ],
  },

  tech_stack: {
    // only this grid title should be changed
    grid_title: "Fintech Software Development Tech Stack",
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
    title: "Technologies We Deploy To Build Your Fintech Solutions",
    cards: [
      {
        label: "AI & ML",
        description:
          "We build intelligent fintech solutions using AI and ML to power fraud detection, predictive analytics, robo-advisors, and personalized user experiences-driving smarter decisions and operational efficiency across banking, insurance, and wealth management.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
  <path d="M 225.00 502.50 L 204.00 502.50 L 203.00 501.50 L 199.00 501.50 L 188.00 497.50 L 177.00 490.50 L 167.00 494.50 L 159.00 495.50 L 158.00 496.50 L 140.00 496.50 L 123.00 491.50 L 110.00 483.50 L 99.50 473.00 L 90.50 457.00 L 87.50 446.00 L 87.50 438.00 L 72.00 434.50 L 55.00 425.50 L 42.50 414.00 L 34.50 402.00 L 30.50 393.00 L 27.50 381.00 L 27.50 359.00 L 30.50 347.00 L 36.50 334.00 L 26.00 328.50 L 12.50 316.00 L 4.50 303.00 L -0.50 286.00 L -0.50 268.00 L 3.50 253.00 L 11.50 239.00 L 22.50 228.00 L 17.50 217.00 L 15.50 209.00 L 15.50 203.00 L 14.50 202.00 L 15.50 182.00 L 19.50 169.00 L 27.50 155.00 L 37.00 144.50 L 48.00 136.50 L 61.50 130.00 L 59.50 123.00 L 59.50 103.00 L 60.50 102.00 L 60.50 97.00 L 65.50 83.00 L 71.50 73.00 L 87.00 57.50 L 104.00 48.50 L 116.00 45.50 L 138.00 45.50 L 139.00 46.50 L 147.00 47.50 L 156.50 32.00 L 169.00 20.50 L 179.00 14.50 L 189.00 10.50 L 197.00 9.50 L 198.00 8.50 L 220.00 8.50 L 237.00 13.50 L 253.00 23.50 L 264.50 36.00 L 273.50 53.00 L 274.00 114.50 L 303.00 114.50 L 304.50 113.00 L 310.50 103.00 L 304.50 94.00 L 303.50 90.00 L 303.50 76.00 L 310.50 63.00 L 319.00 56.50 L 329.00 53.50 L 337.00 53.50 L 344.00 55.50 L 351.00 59.50 L 357.50 66.00 L 361.50 74.00 L 362.50 78.00 L 361.50 93.00 L 357.50 101.00 L 348.00 109.50 L 336.00 113.50 L 325.00 112.50 L 315.50 128.00 L 310.00 131.50 L 273.50 132.00 L 274.00 167.50 L 370.00 167.50 L 394.50 139.00 L 394.50 112.00 L 383.00 106.50 L 375.50 97.00 L 373.50 91.00 L 372.50 81.00 L 375.50 70.00 L 382.00 61.50 L 392.00 55.50 L 395.00 54.50 L 410.00 54.50 L 419.00 58.50 L 427.50 67.00 L 430.50 73.00 L 431.50 76.00 L 431.50 91.00 L 427.50 100.00 L 419.00 108.50 L 410.50 112.00 L 410.50 145.00 L 407.50 150.00 L 378.00 183.50 L 274.00 183.50 L 274.00 212.50 L 377.00 212.50 L 411.50 172.00 L 420.00 163.50 L 423.00 162.50 L 454.00 162.50 L 457.50 154.00 L 465.00 146.50 L 476.00 141.50 L 488.00 141.50 L 497.00 144.50 L 506.50 153.00 L 511.50 163.00 L 511.50 179.00 L 507.50 188.00 L 499.00 196.50 L 493.00 199.50 L 489.00 200.50 L 476.00 200.50 L 472.00 199.50 L 466.00 196.50 L 457.50 188.00 L 453.00 179.50 L 428.00 179.50 L 388.50 225.00 L 384.00 228.50 L 273.50 229.00 L 274.00 282.50 L 383.00 282.50 L 393.50 292.00 L 428.00 331.50 L 454.00 331.50 L 457.50 323.00 L 468.00 313.50 L 477.00 310.50 L 488.00 310.50 L 501.00 316.50 L 508.50 325.00 L 511.50 333.00 L 511.50 348.00 L 506.50 358.00 L 497.00 366.50 L 489.00 369.50 L 476.00 369.50 L 466.00 365.50 L 457.50 357.00 L 453.00 348.50 L 422.00 348.50 L 418.00 346.50 L 377.00 299.50 L 274.00 299.50 L 274.00 326.50 L 374.00 326.50 L 378.00 327.50 L 410.50 365.00 L 410.50 399.00 L 419.00 402.50 L 427.50 411.00 L 430.50 417.00 L 432.50 425.00 L 431.50 436.00 L 427.50 445.00 L 420.00 452.50 L 409.00 457.50 L 396.00 457.50 L 392.00 456.50 L 382.00 450.50 L 376.50 444.00 L 372.50 434.00 L 373.50 418.00 L 378.50 409.00 L 383.00 404.50 L 389.00 400.50 L 394.50 399.00 L 394.50 373.00 L 370.00 343.50 L 274.00 343.50 L 273.50 379.00 L 311.00 379.50 L 315.50 383.00 L 325.00 399.50 L 328.00 398.50 L 338.00 398.50 L 347.00 401.50 L 357.50 411.00 L 360.50 416.00 L 362.50 423.00 L 362.50 434.00 L 356.50 447.00 L 346.00 455.50 L 340.00 457.50 L 325.00 457.50 L 322.00 456.50 L 315.00 452.50 L 308.50 446.00 L 303.50 436.00 L 303.50 421.00 L 307.50 412.00 L 310.50 409.00 L 303.50 397.00 L 273.00 396.50 L 272.50 465.00 L 263.50 480.00 L 254.00 489.50 L 239.00 498.50 L 225.00 502.50 Z M 220.50 486.00 L 231.00 483.50 L 239.00 479.50 L 250.50 469.00 L 256.50 459.00 L 256.50 271.00 L 251.00 266.50 L 243.00 263.50 L 233.00 263.50 L 227.00 265.50 L 223.00 268.50 L 216.00 268.50 L 211.50 264.00 L 211.50 257.00 L 214.00 253.50 L 228.00 247.50 L 240.00 246.50 L 241.00 247.50 L 251.00 248.50 L 255.00 250.50 L 256.50 250.00 L 256.50 179.00 L 250.00 173.50 L 239.00 170.50 L 228.00 172.50 L 222.00 176.50 L 215.00 176.50 L 210.50 173.00 L 209.50 167.00 L 213.00 161.50 L 223.00 156.50 L 231.00 154.50 L 244.00 154.50 L 256.50 158.00 L 257.50 57.00 L 248.50 42.00 L 236.00 31.50 L 228.00 27.50 L 218.00 24.50 L 201.00 24.50 L 191.00 27.50 L 180.00 33.50 L 170.50 42.00 L 164.50 51.00 L 165.00 53.50 L 172.00 56.50 L 182.50 66.00 L 189.50 78.00 L 192.50 88.00 L 193.50 102.00 L 192.50 103.00 L 192.50 111.00 L 189.00 116.50 L 182.00 118.50 L 176.50 115.00 L 175.50 113.00 L 176.50 97.00 L 173.50 84.00 L 167.00 74.50 L 162.00 70.50 L 153.00 66.50 L 148.00 66.50 L 145.00 64.50 L 133.00 61.50 L 116.00 62.50 L 105.00 66.50 L 97.00 71.50 L 85.50 83.00 L 79.50 94.00 L 76.50 104.00 L 76.50 122.00 L 80.50 135.00 L 85.00 141.50 L 89.00 144.50 L 95.00 146.50 L 100.00 146.50 L 108.00 143.50 L 114.00 145.50 L 116.50 149.00 L 116.50 156.00 L 112.00 160.50 L 105.00 162.50 L 90.00 162.50 L 78.00 157.50 L 72.50 153.00 L 68.00 146.50 L 54.00 152.50 L 41.50 164.00 L 33.50 178.00 L 30.50 190.00 L 30.50 202.00 L 33.50 214.00 L 37.00 219.50 L 46.00 216.50 L 62.00 216.50 L 69.00 218.50 L 80.00 224.50 L 90.50 235.00 L 91.50 237.00 L 91.50 244.00 L 87.00 248.50 L 80.00 248.50 L 72.00 239.50 L 64.00 234.50 L 56.00 232.50 L 51.00 232.50 L 43.00 234.50 L 31.00 242.50 L 23.50 251.00 L 19.50 258.00 L 16.50 267.00 L 15.50 280.00 L 19.50 295.00 L 26.50 306.00 L 39.00 316.50 L 54.00 321.50 L 58.50 325.00 L 59.50 328.00 L 58.50 334.00 L 50.50 344.00 L 45.50 356.00 L 44.50 365.00 L 43.50 366.00 L 43.50 373.00 L 44.50 374.00 L 45.50 384.00 L 51.50 397.00 L 65.00 411.50 L 78.00 418.50 L 94.00 421.50 L 107.00 417.50 L 121.00 410.50 L 126.50 406.00 L 129.50 402.00 L 131.50 396.00 L 135.00 393.50 L 142.00 393.50 L 145.50 397.00 L 146.50 399.00 L 145.50 407.00 L 142.50 413.00 L 137.00 419.50 L 126.00 427.50 L 113.00 433.50 L 105.00 435.50 L 103.50 437.00 L 103.50 442.00 L 105.50 450.00 L 114.50 465.00 L 128.00 475.50 L 139.00 479.50 L 152.00 480.50 L 153.00 479.50 L 162.00 478.50 L 171.00 474.50 L 177.00 470.50 L 183.50 464.00 L 187.50 457.00 L 188.50 442.00 L 183.50 430.00 L 184.50 426.00 L 188.00 422.50 L 195.00 421.50 L 200.50 426.00 L 202.50 431.00 L 205.50 442.00 L 205.50 453.00 L 201.50 467.00 L 196.50 475.00 L 191.50 480.00 L 204.00 485.50 L 208.00 485.50 L 209.00 486.50 L 220.50 486.00 Z M 405.50 96.00 L 411.00 93.50 L 414.50 89.00 L 415.50 87.00 L 415.50 80.00 L 414.50 77.00 L 409.00 71.50 L 402.00 69.50 L 396.00 71.50 L 390.50 77.00 L 389.50 87.00 L 392.50 92.00 L 397.00 95.50 L 400.00 96.50 L 405.50 96.00 Z M 335.50 96.00 L 340.00 94.50 L 343.50 91.00 L 345.50 87.00 L 345.50 79.00 L 337.00 70.50 L 328.00 70.50 L 321.50 76.00 L 319.50 80.00 L 319.50 86.00 L 322.50 92.00 L 327.00 95.50 L 330.00 96.50 L 335.50 96.00 Z M 483.50 184.00 L 489.00 182.50 L 493.50 178.00 L 495.50 174.00 L 495.50 168.00 L 494.50 165.00 L 489.00 159.50 L 485.00 157.50 L 480.00 157.50 L 475.00 159.50 L 471.50 163.00 L 469.50 167.00 L 469.50 175.00 L 472.50 180.00 L 476.00 182.50 L 481.00 184.50 L 483.50 184.00 Z M 175.00 222.50 L 171.00 222.50 L 167.00 220.50 L 158.00 210.50 L 149.00 206.50 L 143.00 206.50 L 142.00 205.50 L 141.00 206.50 L 133.00 207.50 L 125.00 211.50 L 120.00 210.50 L 115.50 205.00 L 115.50 200.00 L 119.00 195.50 L 125.00 192.50 L 136.00 189.50 L 149.00 189.50 L 160.00 192.50 L 170.00 198.50 L 179.50 209.00 L 180.50 217.00 L 175.00 222.50 Z M 211.00 339.50 L 196.00 339.50 L 192.00 338.50 L 186.00 336.50 L 176.00 330.50 L 168.50 323.00 L 162.50 313.00 L 159.50 302.00 L 159.50 294.00 L 164.00 289.50 L 171.00 289.50 L 175.50 294.00 L 176.50 302.00 L 180.50 311.00 L 188.00 318.50 L 197.00 322.50 L 201.00 322.50 L 202.00 323.50 L 210.00 322.50 L 214.00 324.50 L 216.50 328.00 L 216.50 335.00 L 211.00 339.50 Z M 134.00 347.50 L 126.00 347.50 L 115.00 342.50 L 102.50 331.00 L 98.50 325.00 L 94.50 313.00 L 94.50 296.00 L 98.00 291.50 L 105.00 290.50 L 110.50 295.00 L 111.50 298.00 L 110.50 300.00 L 110.50 308.00 L 112.50 315.00 L 115.50 320.00 L 123.00 327.50 L 129.00 330.50 L 134.00 331.50 L 137.50 335.00 L 138.50 343.00 L 134.00 347.50 Z M 484.50 353.00 L 489.00 351.50 L 493.50 347.00 L 495.50 342.00 L 495.50 338.00 L 493.50 333.00 L 489.00 328.50 L 481.00 326.50 L 474.00 329.50 L 471.50 332.00 L 468.50 341.00 L 470.50 347.00 L 475.00 351.50 L 480.00 353.50 L 484.50 353.00 Z M 333.50 441.00 L 337.00 440.50 L 342.50 437.00 L 345.50 432.00 L 345.50 424.00 L 343.50 420.00 L 340.00 416.50 L 335.00 414.50 L 330.00 414.50 L 326.00 416.50 L 320.50 422.00 L 319.50 431.00 L 321.50 435.00 L 326.00 439.50 L 332.00 441.50 L 333.50 441.00 Z M 403.50 441.00 L 409.00 439.50 L 413.50 435.00 L 415.50 431.00 L 415.50 425.00 L 414.50 422.00 L 409.00 416.50 L 405.00 414.50 L 400.00 414.50 L 395.00 416.50 L 391.50 420.00 L 389.50 424.00 L 389.50 432.00 L 392.50 437.00 L 396.00 439.50 L 402.00 441.50 L 403.50 441.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "Big Data",
        description:
          "Harness the power of Big Data to process vast financial datasets for risk analysis, real-time decision-making, and customer behavior insights. Our solutions deliver accuracy, compliance, and agility for data-driven BFSI operations.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 486.00 503.50 L 361.00 503.50 L 354.00 500.50 L 346.50 493.00 L 343.50 486.00 L 343.50 393.00 L 346.50 386.00 L 354.00 378.50 L 362.50 375.00 L 323.00 335.50 L 311.00 344.50 L 293.00 353.50 L 280.00 357.50 L 263.50 360.00 L 264.00 391.50 L 294.00 391.50 L 301.00 394.50 L 308.50 402.00 L 310.50 406.00 L 311.50 409.00 L 311.50 486.00 L 308.50 493.00 L 301.00 500.50 L 294.00 503.50 L 217.00 503.50 L 214.00 502.50 L 210.00 500.50 L 202.50 493.00 L 199.50 486.00 L 199.50 409.00 L 202.50 402.00 L 210.00 394.50 L 214.00 392.50 L 217.00 391.50 L 247.50 391.00 L 247.50 360.00 L 231.00 357.50 L 218.00 353.50 L 200.00 344.50 L 188.00 335.50 L 133.00 389.50 L 121.50 377.00 L 175.50 323.00 L 166.50 311.00 L 157.50 293.00 L 153.50 280.00 L 151.00 263.50 L 120.00 263.50 L 119.50 294.00 L 118.50 297.00 L 116.50 301.00 L 109.00 308.50 L 102.00 311.50 L 25.00 311.50 L 18.00 308.50 L 10.50 301.00 L 7.50 294.00 L 7.50 217.00 L 10.50 210.00 L 18.00 202.50 L 25.00 199.50 L 102.00 199.50 L 105.00 200.50 L 109.00 202.50 L 116.50 210.00 L 119.50 217.00 L 119.50 247.00 L 151.00 247.50 L 153.50 231.00 L 157.50 218.00 L 163.50 205.00 L 175.50 188.00 L 138.00 150.50 L 128.00 157.50 L 109.00 165.50 L 101.00 166.50 L 100.00 167.50 L 75.00 167.50 L 57.00 162.50 L 47.00 157.50 L 38.00 151.50 L 23.50 137.00 L 18.50 130.00 L 12.50 118.00 L 9.50 109.00 L 8.50 101.00 L 7.50 100.00 L 7.50 75.00 L 12.50 57.00 L 18.50 45.00 L 31.00 29.50 L 45.00 18.50 L 57.00 12.50 L 75.00 7.50 L 100.00 7.50 L 101.00 8.50 L 109.00 9.50 L 118.00 12.50 L 130.00 18.50 L 137.00 23.50 L 151.50 38.00 L 157.50 47.00 L 162.50 57.00 L 167.50 75.00 L 167.50 100.00 L 166.50 101.00 L 165.50 109.00 L 157.50 128.00 L 150.50 138.00 L 188.00 175.50 L 200.00 166.50 L 218.00 157.50 L 231.00 153.50 L 247.50 151.00 L 247.00 119.50 L 217.00 119.50 L 210.00 116.50 L 202.50 109.00 L 200.50 105.00 L 199.50 102.00 L 199.50 25.00 L 202.50 18.00 L 210.00 10.50 L 217.00 7.50 L 294.00 7.50 L 297.00 8.50 L 301.00 10.50 L 308.50 18.00 L 311.50 25.00 L 311.50 102.00 L 308.50 109.00 L 301.00 116.50 L 297.00 118.50 L 294.00 119.50 L 263.50 120.00 L 263.50 151.00 L 280.00 153.50 L 293.00 157.50 L 306.00 163.50 L 323.00 175.50 L 386.50 112.00 L 376.00 108.50 L 369.00 103.50 L 364.50 98.00 L 359.50 87.00 L 359.50 72.00 L 360.50 68.00 L 366.50 58.00 L 374.00 51.50 L 383.50 48.00 L 386.50 36.00 L 392.50 26.00 L 402.00 16.50 L 408.00 12.50 L 422.00 7.50 L 441.00 7.50 L 448.00 9.50 L 461.00 16.50 L 470.50 26.00 L 476.50 36.00 L 479.50 48.00 L 485.00 49.50 L 493.00 54.50 L 499.50 62.00 L 501.50 66.00 L 503.50 72.00 L 503.50 87.00 L 501.50 93.00 L 496.50 101.00 L 487.00 108.50 L 479.00 111.50 L 412.00 111.50 L 335.50 188.00 L 344.50 200.00 L 353.50 218.00 L 357.50 231.00 L 360.00 247.50 L 391.50 247.00 L 391.50 217.00 L 394.50 210.00 L 402.00 202.50 L 406.00 200.50 L 409.00 199.50 L 486.00 199.50 L 493.00 202.50 L 500.50 210.00 L 503.50 217.00 L 503.50 294.00 L 502.50 297.00 L 500.50 301.00 L 493.00 308.50 L 486.00 311.50 L 409.00 311.50 L 402.00 308.50 L 394.50 301.00 L 392.50 297.00 L 391.50 294.00 L 391.00 263.50 L 360.00 263.50 L 357.50 280.00 L 353.50 293.00 L 347.50 306.00 L 335.50 323.00 L 388.00 375.50 L 486.00 375.50 L 493.00 378.50 L 500.50 386.00 L 503.50 393.00 L 503.50 486.00 L 500.50 493.00 L 493.00 500.50 L 486.00 503.50 Z M 143.50 117.00 L 147.50 109.00 L 150.50 98.00 L 150.50 77.00 L 148.50 69.00 L 143.50 57.00 L 136.50 47.00 L 128.00 38.50 L 118.00 31.50 L 109.00 27.50 L 98.00 24.50 L 89.00 24.50 L 87.00 23.50 L 86.00 24.50 L 72.00 25.50 L 57.00 31.50 L 47.00 38.50 L 38.50 47.00 L 31.50 57.00 L 27.50 66.00 L 24.50 77.00 L 24.50 98.00 L 27.50 109.00 L 32.00 117.50 L 33.50 117.00 L 40.50 107.00 L 49.00 99.50 L 62.50 92.00 L 58.50 87.00 L 55.50 79.00 L 55.50 64.00 L 57.50 58.00 L 62.50 50.00 L 70.00 43.50 L 80.00 39.50 L 95.00 39.50 L 105.00 43.50 L 112.50 50.00 L 116.50 56.00 L 119.50 64.00 L 119.50 79.00 L 116.50 87.00 L 112.50 92.00 L 126.00 99.50 L 133.50 106.00 L 141.50 117.00 L 143.50 117.00 Z M 295.50 39.00 L 295.50 32.00 L 293.50 27.00 L 287.00 23.50 L 224.00 23.50 L 219.00 25.50 L 215.50 32.00 L 216.00 39.50 L 295.50 39.00 Z M 471.50 95.00 L 476.00 94.50 L 480.00 92.50 L 484.50 88.00 L 486.50 84.00 L 486.50 75.00 L 484.50 71.00 L 480.00 66.50 L 476.00 64.50 L 467.00 64.50 L 463.00 66.50 L 458.50 71.00 L 456.50 75.00 L 456.00 79.50 L 439.50 79.00 L 439.50 72.00 L 443.50 62.00 L 450.00 54.50 L 461.00 48.50 L 461.50 45.00 L 458.50 39.00 L 451.00 30.50 L 439.00 24.50 L 425.00 24.50 L 421.00 25.50 L 412.00 30.50 L 406.50 36.00 L 401.50 45.00 L 400.50 55.00 L 399.50 56.00 L 399.50 63.00 L 387.00 64.50 L 383.00 66.50 L 378.50 71.00 L 376.50 75.00 L 376.50 84.00 L 378.50 88.00 L 383.00 92.50 L 387.00 94.50 L 391.00 94.50 L 392.00 95.50 L 471.50 95.00 Z M 295.50 71.00 L 295.00 55.50 L 215.50 56.00 L 216.00 71.50 L 295.50 71.00 Z M 92.50 86.00 L 96.00 84.50 L 100.50 80.00 L 102.50 76.00 L 102.50 67.00 L 100.50 63.00 L 96.00 58.50 L 92.00 56.50 L 83.00 56.50 L 79.00 58.50 L 74.50 63.00 L 72.50 67.00 L 72.50 76.00 L 74.50 80.00 L 79.00 84.50 L 83.00 86.50 L 92.50 86.00 Z M 287.50 103.00 L 292.00 101.50 L 294.50 98.00 L 295.50 95.00 L 295.00 87.50 L 215.50 88.00 L 215.50 95.00 L 217.50 100.00 L 224.00 103.50 L 287.50 103.00 Z M 88.50 151.00 L 98.00 150.50 L 109.00 147.50 L 121.00 141.50 L 130.50 134.00 L 130.50 131.00 L 125.50 123.00 L 116.00 113.50 L 110.00 109.50 L 96.00 104.50 L 79.00 104.50 L 75.00 105.50 L 69.00 107.50 L 59.00 113.50 L 47.50 126.00 L 44.50 134.00 L 54.00 141.50 L 69.00 148.50 L 77.00 150.50 L 88.50 151.00 Z M 278.50 199.00 L 274.50 187.00 L 270.50 180.00 L 259.00 168.50 L 252.00 168.50 L 250.00 169.50 L 242.50 177.00 L 237.50 185.00 L 232.50 197.00 L 233.00 199.50 L 278.50 199.00 Z M 214.50 199.00 L 217.50 188.00 L 223.50 176.00 L 223.00 174.50 L 212.00 179.50 L 203.00 185.50 L 188.50 199.00 L 214.50 199.00 Z M 322.50 199.00 L 313.00 189.50 L 304.00 182.50 L 289.00 174.50 L 287.50 175.00 L 293.50 188.00 L 297.00 199.50 L 322.50 199.00 Z M 103.50 231.00 L 103.50 224.00 L 101.50 219.00 L 95.00 215.50 L 32.00 215.50 L 27.00 217.50 L 23.50 224.00 L 24.00 231.50 L 103.50 231.00 Z M 207.50 247.00 L 207.50 234.00 L 208.50 233.00 L 208.50 225.00 L 209.50 224.00 L 210.50 216.00 L 178.00 215.50 L 171.50 230.00 L 168.50 247.00 L 207.50 247.00 Z M 286.50 247.00 L 286.50 236.00 L 285.50 235.00 L 285.50 228.00 L 284.50 227.00 L 284.50 221.00 L 283.00 215.50 L 227.50 216.00 L 226.50 226.00 L 225.50 227.00 L 225.50 235.00 L 224.50 236.00 L 225.00 247.50 L 286.50 247.00 Z M 342.50 247.00 L 339.50 230.00 L 333.00 215.50 L 300.50 216.00 L 301.50 224.00 L 302.50 225.00 L 304.00 247.50 L 342.50 247.00 Z M 487.50 231.00 L 487.50 224.00 L 485.50 219.00 L 479.00 215.50 L 416.00 215.50 L 411.00 217.50 L 407.50 224.00 L 408.00 231.50 L 487.50 231.00 Z M 103.50 263.00 L 103.00 247.50 L 23.50 248.00 L 24.00 263.50 L 103.50 263.00 Z M 487.50 263.00 L 487.00 247.50 L 407.50 248.00 L 408.00 263.50 L 487.50 263.00 Z M 210.50 295.00 L 209.50 287.00 L 208.50 286.00 L 207.00 263.50 L 168.50 264.00 L 171.50 281.00 L 178.00 295.50 L 210.50 295.00 Z M 283.50 295.00 L 285.50 276.00 L 286.50 275.00 L 286.00 263.50 L 224.50 264.00 L 224.50 275.00 L 225.50 276.00 L 225.50 284.00 L 226.50 285.00 L 228.00 295.50 L 283.50 295.00 Z M 333.50 295.00 L 339.50 281.00 L 342.50 264.00 L 304.00 263.50 L 303.50 277.00 L 302.50 278.00 L 302.50 286.00 L 301.50 287.00 L 300.50 295.00 L 333.50 295.00 Z M 95.50 295.00 L 100.00 293.50 L 102.50 290.00 L 103.50 287.00 L 103.00 279.50 L 23.50 280.00 L 23.50 287.00 L 25.50 292.00 L 32.00 295.50 L 95.50 295.00 Z M 479.50 295.00 L 484.00 293.50 L 486.50 290.00 L 487.50 287.00 L 487.00 279.50 L 407.50 280.00 L 407.50 287.00 L 409.50 292.00 L 416.00 295.50 L 479.50 295.00 Z M 223.50 336.00 L 217.50 323.00 L 214.00 311.50 L 188.50 312.00 L 203.00 325.50 L 212.00 331.50 L 222.00 336.50 L 223.50 336.00 Z M 259.50 342.00 L 270.50 331.00 L 274.50 324.00 L 278.50 312.00 L 233.00 311.50 L 232.50 314.00 L 236.50 324.00 L 242.50 334.00 L 252.00 342.50 L 259.50 342.00 Z M 289.50 336.00 L 299.00 331.50 L 308.00 325.50 L 321.50 312.00 L 297.00 311.50 L 291.50 328.00 L 287.50 335.00 L 288.00 336.50 L 289.50 336.00 Z M 122.00 429.50 L 115.00 422.50 L 104.00 415.50 L 91.00 410.50 L 83.00 409.50 L 82.00 408.50 L 61.00 408.50 L 46.00 412.50 L 39.00 415.50 L 28.00 422.50 L 21.00 429.50 L 8.50 417.00 L 22.00 405.50 L 42.00 395.50 L 59.00 391.50 L 84.00 391.50 L 106.00 397.50 L 121.00 405.50 L 130.00 412.50 L 134.50 417.00 L 122.00 429.50 Z M 479.50 487.00 L 484.00 485.50 L 487.50 479.00 L 487.50 400.00 L 484.00 393.50 L 479.00 391.50 L 368.00 391.50 L 361.50 395.00 L 359.50 400.00 L 359.50 479.00 L 363.00 485.50 L 368.00 487.50 L 479.50 487.00 Z M 295.50 423.00 L 295.50 416.00 L 293.50 411.00 L 287.00 407.50 L 224.00 407.50 L 219.00 409.50 L 215.50 416.00 L 216.00 423.50 L 295.50 423.00 Z M 471.00 471.50 L 376.00 471.50 L 375.50 408.00 L 391.50 408.00 L 392.00 455.50 L 407.00 455.50 L 408.00 439.50 L 423.00 439.50 L 423.50 455.00 L 439.00 455.50 L 439.50 424.00 L 455.00 423.50 L 455.50 455.00 L 471.50 456.00 L 471.00 471.50 Z M 100.00 451.50 L 92.00 445.50 L 79.00 440.50 L 64.00 440.50 L 60.00 441.50 L 51.00 445.50 L 43.00 451.50 L 31.50 439.00 L 44.00 429.50 L 57.00 424.50 L 61.00 423.50 L 82.00 423.50 L 99.00 429.50 L 111.50 439.00 L 100.00 451.50 Z M 295.50 455.00 L 295.00 439.50 L 215.50 440.00 L 216.00 455.50 L 295.50 455.00 Z M 78.00 503.50 L 65.00 503.50 L 58.00 500.50 L 50.50 493.00 L 47.50 486.00 L 47.50 473.00 L 50.50 466.00 L 58.00 458.50 L 65.00 455.50 L 78.00 455.50 L 85.00 458.50 L 92.50 466.00 L 95.50 473.00 L 95.50 486.00 L 92.50 493.00 L 85.00 500.50 L 78.00 503.50 Z M 287.50 487.00 L 292.00 485.50 L 294.50 482.00 L 295.50 479.00 L 295.00 471.50 L 215.50 472.00 L 215.50 479.00 L 217.50 484.00 L 224.00 487.50 L 287.50 487.00 Z M 74.50 486.00 L 78.50 482.00 L 78.50 477.00 L 74.00 472.50 L 69.00 472.50 L 64.50 477.00 L 64.50 482.00 L 69.00 486.50 L 74.50 486.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "Blockchain",
        description:
          "We implement blockchain to secure transactions, ensure transparency, and eliminate intermediaries. Ideal for digital contracts, KYC processes, and cross-border payments, blockchain enhances trust and efficiency in modern financial ecosystems.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 264.00 511.50 L 246.00 511.50 L 236.00 508.50 L 228.00 503.50 L 218.50 494.00 L 212.50 483.00 L 210.50 475.00 L 210.50 460.00 L 209.00 458.50 L 45.50 364.00 L 45.50 172.00 L 35.00 166.50 L 25.50 158.00 L 17.50 144.00 L 15.50 136.00 L 15.50 123.00 L 18.50 112.00 L 21.50 106.00 L 33.00 93.50 L 39.00 89.50 L 50.00 85.50 L 59.00 85.50 L 60.00 84.50 L 61.00 85.50 L 69.00 85.50 L 76.00 87.50 L 89.00 95.50 L 254.00 -0.50 L 258.00 -0.50 L 324.00 38.50 L 414.00 89.50 L 421.00 94.50 L 424.00 94.50 L 435.00 87.50 L 442.00 85.50 L 450.00 85.50 L 451.00 84.50 L 452.00 85.50 L 464.00 86.50 L 475.00 91.50 L 489.50 106.00 L 492.50 112.00 L 495.50 123.00 L 495.50 136.00 L 493.50 144.00 L 488.50 154.00 L 480.00 163.50 L 466.50 171.00 L 466.50 364.00 L 415.00 394.50 L 396.00 404.50 L 389.00 409.50 L 370.00 419.50 L 363.00 424.50 L 344.00 434.50 L 337.00 439.50 L 325.00 445.50 L 318.00 450.50 L 299.00 460.50 L 298.50 476.00 L 295.50 486.00 L 291.50 493.00 L 280.00 504.50 L 273.00 508.50 L 264.00 511.50 Z M 284.50 433.00 L 435.50 346.00 L 435.50 171.00 L 425.00 165.50 L 415.50 156.00 L 411.50 150.00 L 407.50 139.00 L 407.50 132.00 L 406.50 131.00 L 407.50 123.00 L 405.00 120.50 L 367.00 99.50 L 360.00 94.50 L 348.00 88.50 L 341.00 83.50 L 322.00 73.50 L 256.00 34.50 L 242.00 43.50 L 223.00 53.50 L 216.00 58.50 L 204.00 64.50 L 197.00 69.50 L 178.00 79.50 L 171.00 84.50 L 103.50 123.00 L 103.50 127.00 L 104.50 128.00 L 103.50 139.00 L 99.50 150.00 L 95.50 156.00 L 86.00 165.50 L 76.50 171.00 L 76.50 346.00 L 226.00 432.50 L 228.00 432.50 L 233.00 428.50 L 243.00 424.50 L 261.00 423.50 L 272.00 426.50 L 278.00 429.50 L 281.00 432.50 L 284.50 433.00 Z M 257.00 225.50 L 254.00 225.50 L 247.00 220.50 L 157.00 169.50 L 156.50 168.00 L 159.00 165.50 L 164.00 163.50 L 171.00 158.50 L 255.00 110.50 L 276.00 121.50 L 283.00 126.50 L 352.00 165.50 L 354.50 169.00 L 271.00 216.50 L 257.00 225.50 Z M 240.00 365.50 L 141.50 309.00 L 142.00 193.50 L 219.00 237.50 L 226.00 242.50 L 238.00 248.50 L 240.50 251.00 L 240.00 365.50 Z M 272.00 365.50 L 270.50 365.00 L 270.50 251.00 L 273.00 248.50 L 292.00 238.50 L 299.00 233.50 L 369.00 193.50 L 369.50 309.00 L 272.00 365.50 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "Cloud Computing",
        description:
          "Scale rapidly and cut infrastructure costs with our cloud-native fintech applications. We develop secure, compliant, and high-availability solutions using AWS, Azure, and GCP for seamless deployment and continuous delivery.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 264.00 511.50 L 247.00 511.50 L 246.00 510.50 L 242.00 510.50 L 233.00 507.50 L 224.00 502.50 L 212.50 492.00 L 207.50 485.00 L 203.50 477.00 L 200.50 466.00 L 200.50 446.00 L 202.50 438.00 L 208.50 426.00 L 222.00 411.50 L 228.00 407.50 L 234.00 404.50 L 239.00 403.50 L 240.50 402.00 L 240.00 313.50 L 190.50 314.00 L 190.50 391.00 L 188.50 395.00 L 184.00 399.50 L 180.00 401.50 L 108.00 401.50 L 102.50 415.00 L 97.50 422.00 L 86.00 432.50 L 77.00 437.50 L 63.00 441.50 L 46.00 441.50 L 28.00 435.50 L 19.00 429.50 L 8.50 418.00 L 2.50 407.00 L -0.50 396.00 L -0.50 376.00 L 4.50 361.00 L 9.50 353.00 L 21.00 341.50 L 27.00 337.50 L 43.00 331.50 L 60.00 330.50 L 61.00 331.50 L 70.00 332.50 L 82.00 337.50 L 88.00 341.50 L 99.50 353.00 L 104.50 361.00 L 108.00 370.50 L 160.50 370.00 L 160.00 313.50 L 101.00 313.50 L 100.00 312.50 L 91.00 312.50 L 90.00 311.50 L 85.00 311.50 L 77.00 309.50 L 63.00 304.50 L 48.00 296.50 L 36.00 287.50 L 24.50 276.00 L 12.50 259.00 L 7.50 249.00 L 2.50 235.00 L 0.50 221.00 L -0.50 220.00 L -0.50 192.00 L 0.50 191.00 L 2.50 177.00 L 7.50 163.00 L 13.50 151.00 L 23.50 137.00 L 38.00 122.50 L 46.00 116.50 L 60.00 108.50 L 77.50 102.00 L 78.50 86.00 L 84.50 66.00 L 91.50 52.00 L 100.50 39.00 L 117.00 22.50 L 130.00 13.50 L 147.00 5.50 L 166.00 0.50 L 171.00 0.50 L 172.00 -0.50 L 196.00 -0.50 L 197.00 0.50 L 203.00 0.50 L 216.00 3.50 L 237.00 12.50 L 248.00 19.50 L 256.00 26.50 L 258.00 26.50 L 260.00 24.50 L 276.00 17.50 L 294.00 12.50 L 311.00 11.50 L 312.00 10.50 L 324.00 10.50 L 325.00 11.50 L 334.00 11.50 L 335.00 12.50 L 340.00 12.50 L 353.00 15.50 L 364.00 19.50 L 380.00 27.50 L 398.00 40.50 L 410.50 53.00 L 417.50 62.00 L 423.50 71.00 L 430.50 85.00 L 435.50 99.00 L 435.50 102.00 L 439.00 104.50 L 444.00 105.50 L 455.00 110.50 L 469.00 119.50 L 487.50 137.00 L 495.50 148.00 L 503.50 163.00 L 510.50 186.00 L 510.50 191.00 L 511.50 192.00 L 511.50 220.00 L 505.50 244.00 L 495.50 264.00 L 486.50 276.00 L 475.00 287.50 L 463.00 296.50 L 446.00 305.50 L 426.00 311.50 L 411.00 312.50 L 410.00 313.50 L 350.50 314.00 L 351.00 370.50 L 403.00 370.50 L 405.50 363.00 L 411.50 353.00 L 423.00 341.50 L 435.00 334.50 L 445.00 331.50 L 450.00 331.50 L 451.00 330.50 L 468.00 331.50 L 478.00 334.50 L 490.00 341.50 L 503.50 356.00 L 506.50 361.00 L 511.50 376.00 L 511.50 396.00 L 510.50 397.00 L 510.50 401.00 L 504.50 415.00 L 499.50 422.00 L 492.00 429.50 L 479.00 437.50 L 465.00 441.50 L 448.00 441.50 L 434.00 437.50 L 420.00 428.50 L 408.50 415.00 L 403.00 401.50 L 331.00 401.50 L 327.00 399.50 L 322.50 395.00 L 320.50 391.00 L 320.50 314.00 L 271.00 313.50 L 270.50 402.00 L 272.00 403.50 L 277.00 404.50 L 283.00 407.50 L 289.00 411.50 L 302.50 426.00 L 306.50 433.00 L 310.50 446.00 L 310.50 466.00 L 307.50 477.00 L 303.50 485.00 L 298.50 492.00 L 291.00 499.50 L 278.00 507.50 L 264.00 511.50 Z M 409.50 282.00 L 426.00 279.50 L 444.00 271.50 L 456.00 262.50 L 468.50 248.00 L 475.50 235.00 L 480.50 217.00 L 480.50 195.00 L 479.50 194.00 L 478.50 186.00 L 470.50 167.00 L 462.50 156.00 L 454.00 147.50 L 437.00 136.50 L 423.00 131.50 L 417.00 130.50 L 411.50 127.00 L 407.50 120.00 L 406.50 111.00 L 402.50 99.00 L 396.50 87.00 L 385.50 72.00 L 373.00 60.50 L 361.00 52.50 L 350.00 47.50 L 337.00 43.50 L 324.00 42.50 L 323.00 41.50 L 312.00 41.50 L 311.00 42.50 L 298.00 43.50 L 280.00 49.50 L 269.00 55.50 L 261.00 61.50 L 251.00 62.50 L 246.00 60.50 L 233.00 47.50 L 223.00 40.50 L 204.00 32.50 L 195.00 31.50 L 194.00 30.50 L 175.00 30.50 L 156.00 35.50 L 137.00 46.50 L 124.50 59.00 L 115.50 73.00 L 110.50 86.00 L 109.50 94.00 L 108.50 95.00 L 108.50 118.00 L 105.50 125.00 L 97.00 130.50 L 88.00 131.50 L 74.00 136.50 L 56.00 148.50 L 48.50 156.00 L 40.50 167.00 L 35.50 177.00 L 31.50 189.00 L 31.50 194.00 L 30.50 195.00 L 30.50 217.00 L 35.50 235.00 L 40.50 245.00 L 49.50 257.00 L 61.00 267.50 L 77.00 276.50 L 89.00 280.50 L 101.00 281.50 L 102.00 282.50 L 409.50 282.00 Z M 59.50 410.00 L 67.00 407.50 L 75.50 399.00 L 78.50 392.00 L 78.50 380.00 L 74.50 372.00 L 68.00 365.50 L 61.00 362.50 L 52.00 361.50 L 41.00 365.50 L 34.50 372.00 L 30.50 380.00 L 30.50 392.00 L 33.50 399.00 L 42.00 407.50 L 49.00 410.50 L 59.50 410.00 Z M 461.50 410.00 L 469.00 407.50 L 477.50 399.00 L 480.50 392.00 L 480.50 380.00 L 476.50 372.00 L 470.00 365.50 L 463.00 362.50 L 454.00 361.50 L 443.00 365.50 L 436.50 372.00 L 432.50 380.00 L 432.50 392.00 L 435.50 399.00 L 444.00 407.50 L 451.00 410.50 L 461.50 410.00 Z M 260.50 480.00 L 268.00 477.50 L 276.50 469.00 L 279.50 462.00 L 279.50 450.00 L 275.50 442.00 L 269.00 435.50 L 262.00 432.50 L 253.00 431.50 L 242.00 435.50 L 235.50 442.00 L 231.50 450.00 L 231.50 462.00 L 234.50 469.00 L 243.00 477.50 L 250.00 480.50 L 260.50 480.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "IoT (Internet of Things)",
        description:
          "IoT integration enables real-time asset tracking, contextual banking, and personalized insurance services. We create connected fintech ecosystems that leverage real-world data for proactive engagement and smarter financial experiences.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 331.00 95.50 L 180.00 95.50 L 175.50 91.00 L 175.50 32.00 L 184.00 23.50 L 326.00 23.50 L 329.00 24.50 L 334.50 30.00 L 335.50 33.00 L 335.50 91.00 L 331.00 95.50 Z M 319.50 79.00 L 319.00 39.50 L 191.50 40.00 L 192.00 79.50 L 207.50 79.00 L 207.50 60.00 L 212.00 55.50 L 299.00 55.50 L 303.50 60.00 L 303.50 79.00 L 319.50 79.00 Z M 287.50 79.00 L 287.00 71.50 L 223.50 72.00 L 224.00 79.50 L 287.50 79.00 Z M 296.00 487.50 L 215.00 487.50 L 209.00 484.50 L 202.50 478.00 L 199.50 472.00 L 199.50 344.00 L 181.00 343.50 L 171.00 340.50 L 161.00 335.50 L 149.50 326.00 L 140.00 311.50 L 124.00 311.50 L 108.50 332.00 L 109.00 334.50 L 138.00 350.50 L 143.50 356.00 L 143.50 363.00 L 142.50 365.00 L 139.00 367.50 L 135.50 368.00 L 135.50 435.00 L 134.50 437.00 L 131.00 439.50 L 28.00 439.50 L 24.50 437.00 L 23.50 435.00 L 23.50 368.00 L 20.00 367.50 L 16.50 365.00 L 15.50 363.00 L 15.50 356.00 L 16.50 354.00 L 21.00 350.50 L 76.00 319.50 L 83.00 319.50 L 91.00 324.50 L 93.00 324.50 L 112.50 298.00 L 116.00 295.50 L 135.00 295.50 L 135.50 277.00 L 137.50 269.00 L 141.50 260.00 L 149.50 249.00 L 164.00 237.50 L 176.00 233.50 L 183.50 222.00 L 190.00 215.50 L 196.00 211.50 L 207.00 207.50 L 225.00 207.50 L 228.50 202.00 L 188.00 167.50 L 128.00 167.50 L 127.50 235.00 L 125.00 238.50 L 123.00 239.50 L 20.00 239.50 L 18.00 238.50 L 15.50 235.00 L 15.50 106.00 L 17.50 102.00 L 22.00 97.50 L 26.00 95.50 L 117.00 95.50 L 121.00 97.50 L 125.50 102.00 L 127.50 106.00 L 128.00 151.50 L 195.00 151.50 L 242.00 190.50 L 244.00 190.50 L 251.00 186.50 L 263.00 183.50 L 263.50 173.00 L 216.50 141.00 L 215.50 139.00 L 215.50 112.00 L 231.00 111.50 L 231.50 130.00 L 278.50 162.00 L 279.50 164.00 L 279.50 183.00 L 297.00 188.50 L 305.00 193.50 L 309.00 197.50 L 310.50 197.00 L 310.50 195.00 L 328.50 154.00 L 332.00 151.50 L 367.00 151.50 L 367.50 130.00 L 369.50 126.00 L 374.00 121.50 L 378.00 119.50 L 485.00 119.50 L 489.00 121.50 L 493.50 126.00 L 495.50 130.00 L 495.50 205.00 L 493.50 209.00 L 489.00 213.50 L 485.00 215.50 L 460.00 215.50 L 459.50 217.00 L 463.50 227.00 L 463.50 235.00 L 459.00 239.50 L 404.00 239.50 L 402.00 238.50 L 399.50 235.00 L 399.50 227.00 L 403.50 217.00 L 403.00 215.50 L 378.00 215.50 L 374.00 213.50 L 369.50 209.00 L 367.50 205.00 L 367.50 168.00 L 342.00 167.50 L 340.50 169.00 L 330.50 194.00 L 327.50 199.00 L 327.50 201.00 L 324.50 206.00 L 324.50 208.00 L 321.50 213.00 L 324.50 219.00 L 328.00 231.50 L 338.00 233.50 L 353.00 241.50 L 361.50 249.00 L 369.50 260.00 L 375.50 277.00 L 375.50 298.00 L 371.50 311.00 L 367.50 318.00 L 361.50 326.00 L 353.00 333.50 L 345.00 338.50 L 334.00 342.50 L 311.50 344.00 L 311.50 472.00 L 308.50 478.00 L 302.00 484.50 L 296.00 487.50 Z M 111.50 191.00 L 111.00 111.50 L 31.50 112.00 L 32.00 191.50 L 111.50 191.00 Z M 79.00 183.50 L 64.00 183.50 L 54.00 179.50 L 43.50 169.00 L 39.50 159.00 L 39.50 144.00 L 43.50 134.00 L 54.00 123.50 L 64.00 119.50 L 79.00 119.50 L 89.00 123.50 L 99.50 134.00 L 103.50 144.00 L 103.50 159.00 L 99.50 169.00 L 89.00 179.50 L 79.00 183.50 Z M 479.50 175.00 L 479.00 135.50 L 383.50 136.00 L 384.00 175.50 L 479.50 175.00 Z M 76.50 166.00 L 80.00 164.50 L 84.50 160.00 L 86.50 156.00 L 86.50 147.00 L 84.50 143.00 L 80.00 138.50 L 76.00 136.50 L 67.00 136.50 L 63.00 138.50 L 58.50 143.00 L 56.50 147.00 L 56.50 156.00 L 58.50 160.00 L 63.00 164.50 L 67.00 166.50 L 76.50 166.00 Z M 479.50 199.00 L 479.00 191.50 L 383.50 192.00 L 384.00 199.50 L 479.50 199.00 Z M 319.50 327.00 L 331.00 325.50 L 340.00 321.50 L 353.50 308.00 L 358.50 295.00 L 358.50 280.00 L 357.50 276.00 L 350.50 263.00 L 340.00 253.50 L 331.00 249.50 L 320.00 248.50 L 314.00 246.50 L 311.50 243.00 L 310.50 232.00 L 305.50 219.00 L 295.00 207.50 L 283.00 201.50 L 279.50 202.00 L 279.50 232.00 L 285.00 234.50 L 292.50 242.00 L 295.50 249.00 L 295.50 262.00 L 294.50 265.00 L 292.50 269.00 L 285.00 276.50 L 278.00 279.50 L 265.00 279.50 L 258.00 276.50 L 250.50 269.00 L 248.50 265.00 L 247.50 262.00 L 247.50 249.00 L 248.50 246.00 L 250.50 242.00 L 258.00 234.50 L 263.50 232.00 L 263.50 202.00 L 260.00 201.50 L 248.00 207.50 L 239.50 216.00 L 236.50 222.00 L 232.00 226.50 L 225.00 226.50 L 221.00 224.50 L 210.00 224.50 L 203.00 227.50 L 195.50 235.00 L 192.50 244.00 L 189.00 247.50 L 180.00 249.50 L 171.00 253.50 L 159.50 264.00 L 152.50 279.00 L 152.50 295.00 L 157.50 308.00 L 168.00 319.50 L 180.00 325.50 L 199.00 327.50 L 199.50 311.00 L 200.50 308.00 L 209.00 298.50 L 215.00 295.50 L 296.00 295.50 L 302.00 298.50 L 310.50 308.00 L 311.50 311.00 L 311.50 327.00 L 319.50 327.00 Z M 111.50 223.00 L 111.00 207.50 L 31.50 208.00 L 32.00 223.50 L 111.50 223.00 Z M 443.50 223.00 L 441.00 215.50 L 422.00 215.50 L 419.50 222.00 L 420.00 223.50 L 443.50 223.00 Z M 274.50 262.00 L 278.50 258.00 L 278.50 253.00 L 274.00 248.50 L 269.00 248.50 L 264.50 253.00 L 264.50 258.00 L 269.00 262.50 L 274.50 262.00 Z M 199.00 279.50 L 183.50 279.00 L 184.00 263.50 L 199.50 264.00 L 199.00 279.50 Z M 231.00 279.50 L 215.50 279.00 L 216.00 263.50 L 231.50 264.00 L 231.00 279.50 Z M 327.00 279.50 L 311.50 279.00 L 312.00 263.50 L 327.50 264.00 L 327.00 279.50 Z M 443.00 321.50 L 430.00 313.50 L 421.00 312.50 L 420.00 311.50 L 407.00 314.50 L 397.00 321.50 L 385.50 309.00 L 393.00 302.50 L 406.00 296.50 L 410.00 295.50 L 429.00 295.50 L 445.00 301.50 L 454.50 309.00 L 443.00 321.50 Z M 295.50 327.00 L 294.50 315.00 L 292.00 312.50 L 289.00 311.50 L 222.00 311.50 L 219.00 312.50 L 216.50 315.00 L 215.50 318.00 L 216.00 327.50 L 295.50 327.00 Z M 426.00 338.50 L 423.00 336.50 L 417.00 336.50 L 414.00 338.50 L 402.50 326.00 L 408.00 321.50 L 413.00 319.50 L 426.00 319.50 L 433.00 322.50 L 437.50 327.00 L 426.00 338.50 Z M 103.50 351.00 L 80.00 337.50 L 55.50 351.00 L 103.50 351.00 Z M 295.50 439.00 L 295.50 344.00 L 216.00 343.50 L 215.50 439.00 L 295.50 439.00 Z M 462.00 447.50 L 449.00 447.50 L 442.00 444.50 L 434.50 437.00 L 432.00 431.50 L 423.00 431.50 L 420.50 437.00 L 413.00 444.50 L 409.00 446.50 L 406.00 447.50 L 393.00 447.50 L 386.00 444.50 L 378.50 437.00 L 376.00 431.50 L 364.00 431.50 L 360.50 429.00 L 359.50 427.00 L 359.50 380.00 L 378.00 352.50 L 380.00 351.50 L 443.00 351.50 L 446.50 354.00 L 458.50 373.00 L 462.00 376.50 L 488.00 382.50 L 494.50 386.00 L 495.50 388.00 L 495.50 427.00 L 494.50 429.00 L 491.00 431.50 L 479.00 431.50 L 476.50 437.00 L 469.00 444.50 L 462.00 447.50 Z M 278.00 385.50 L 272.00 380.50 L 263.00 376.50 L 248.00 376.50 L 239.00 380.50 L 233.00 385.50 L 221.50 373.00 L 232.00 364.50 L 242.00 360.50 L 246.00 359.50 L 265.00 359.50 L 279.00 364.50 L 289.50 373.00 L 278.00 385.50 Z M 119.50 423.00 L 119.00 367.50 L 39.50 368.00 L 40.00 423.50 L 55.50 423.00 L 55.50 388.00 L 60.00 383.50 L 99.00 383.50 L 101.00 384.50 L 103.50 388.00 L 103.50 423.00 L 119.50 423.00 Z M 399.50 375.00 L 399.00 367.50 L 389.00 367.50 L 383.50 375.00 L 399.50 375.00 Z M 439.50 375.00 L 434.00 367.50 L 415.50 368.00 L 416.00 375.50 L 439.50 375.00 Z M 261.00 402.50 L 258.00 400.50 L 253.00 400.50 L 250.00 402.50 L 238.50 390.00 L 242.00 386.50 L 249.00 383.50 L 262.00 383.50 L 269.00 386.50 L 272.50 391.00 L 261.00 402.50 Z M 479.50 415.00 L 479.50 399.00 L 478.00 397.50 L 454.00 391.50 L 375.50 392.00 L 376.00 415.50 L 378.50 410.00 L 386.00 402.50 L 393.00 399.50 L 406.00 399.50 L 413.00 402.50 L 420.50 410.00 L 423.00 415.50 L 432.00 415.50 L 434.50 410.00 L 442.00 402.50 L 446.00 400.50 L 449.00 399.50 L 462.00 399.50 L 469.00 402.50 L 476.50 410.00 L 478.50 415.00 L 479.50 415.00 Z M 87.50 423.00 L 87.50 400.00 L 72.00 399.50 L 71.50 423.00 L 87.50 423.00 Z M 258.00 424.50 L 251.00 423.50 L 246.50 418.00 L 247.50 411.00 L 253.00 406.50 L 260.00 407.50 L 264.50 413.00 L 263.50 420.00 L 258.00 424.50 Z M 402.50 430.00 L 406.50 426.00 L 406.50 421.00 L 402.00 416.50 L 397.00 416.50 L 392.50 421.00 L 392.50 426.00 L 397.00 430.50 L 402.50 430.00 Z M 458.50 430.00 L 462.50 426.00 L 462.50 421.00 L 458.00 416.50 L 453.00 416.50 L 448.50 421.00 L 448.50 426.00 L 453.00 430.50 L 458.50 430.00 Z M 289.50 471.00 L 292.00 470.50 L 294.50 468.00 L 295.50 465.00 L 295.00 455.50 L 215.50 456.00 L 216.50 468.00 L 219.00 470.50 L 222.00 471.50 L 289.50 471.00 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
      {
        label: "RPA",
        description:
          "We automate high-volume, repetitive tasks like claims processing, compliance checks, and loan origination with RPA. This reduces operational costs, boosts accuracy, and improves turnaround time, freeing up teams for higher-value work.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
          <path d="M 280.00 511.50 L 231.00 511.50 L 227.50 508.00 L 220.00 475.50 L 213.00 473.50 L 188.00 489.50 L 180.00 490.50 L 146.50 457.00 L 146.50 451.00 L 162.50 426.00 L 163.50 422.00 L 161.50 418.00 L 158.00 415.50 L 129.00 409.50 L 125.50 406.00 L 124.50 403.00 L 124.50 360.00 L 125.50 357.00 L 129.00 353.50 L 160.00 346.50 L 163.50 340.00 L 161.50 335.00 L 146.50 312.00 L 146.50 306.00 L 152.50 300.00 L 150.50 296.00 L 150.50 280.00 L 100.00 279.50 L 95.50 288.00 L 88.00 294.50 L 80.00 297.50 L 71.00 297.50 L 61.00 293.50 L 53.50 286.00 L 50.50 279.00 L 49.50 271.00 L 52.50 260.00 L 60.00 251.50 L 67.50 248.00 L 67.50 195.00 L 55.00 194.50 L 52.00 193.50 L 49.50 191.00 L 34.50 166.00 L 31.50 157.00 L 48.50 127.00 L 53.00 122.50 L 60.00 123.50 L 63.50 128.00 L 63.50 132.00 L 60.50 138.00 L 48.50 157.00 L 50.50 163.00 L 61.00 179.50 L 84.00 179.50 L 96.50 159.00 L 93.50 152.00 L 81.50 132.00 L 82.50 126.00 L 87.00 122.50 L 91.00 122.50 L 96.50 127.00 L 113.50 158.00 L 111.50 164.00 L 95.50 191.00 L 93.00 193.50 L 90.00 194.50 L 82.50 195.00 L 82.50 247.00 L 92.00 252.50 L 95.50 256.00 L 100.00 264.50 L 150.00 264.50 L 150.50 248.00 L 152.50 242.00 L 156.00 238.50 L 160.00 236.50 L 183.00 236.50 L 185.50 232.00 L 192.00 226.50 L 200.00 224.50 L 214.50 224.00 L 214.00 209.50 L 166.00 209.50 L 155.00 204.50 L 151.50 200.00 L 149.50 195.00 L 149.50 168.00 L 128.00 167.50 L 124.00 165.50 L 118.50 159.00 L 118.50 104.00 L 124.00 97.50 L 130.50 96.00 L 130.50 48.00 L 124.00 44.50 L 116.50 37.00 L 113.50 30.00 L 113.50 17.00 L 116.50 10.00 L 124.00 2.50 L 131.00 -0.50 L 144.00 -0.50 L 151.00 2.50 L 158.50 10.00 L 161.50 16.00 L 161.50 20.00 L 162.50 21.00 L 162.50 26.00 L 160.50 34.00 L 154.00 42.50 L 145.50 47.00 L 146.00 96.50 L 149.50 96.00 L 149.50 80.00 L 152.50 74.00 L 157.00 69.50 L 161.00 67.50 L 164.00 66.50 L 175.00 66.50 L 175.50 55.00 L 178.50 47.00 L 187.00 37.50 L 197.00 32.50 L 314.00 32.50 L 317.00 33.50 L 324.00 37.50 L 332.50 47.00 L 335.50 55.00 L 336.00 66.50 L 347.00 66.50 L 354.00 69.50 L 358.50 74.00 L 361.50 80.00 L 361.50 96.00 L 365.00 96.50 L 365.50 47.00 L 357.00 42.50 L 350.50 34.00 L 348.50 26.00 L 349.50 16.00 L 352.50 10.00 L 360.00 2.50 L 367.00 -0.50 L 380.00 -0.50 L 387.00 2.50 L 394.50 10.00 L 397.50 17.00 L 397.50 30.00 L 394.50 37.00 L 387.00 44.50 L 380.50 48.00 L 380.50 96.00 L 387.00 97.50 L 392.50 104.00 L 392.50 159.00 L 387.00 165.50 L 383.00 167.50 L 361.50 168.00 L 361.50 195.00 L 359.50 200.00 L 356.00 204.50 L 345.00 209.50 L 297.00 209.50 L 296.50 224.00 L 311.00 224.50 L 319.00 226.50 L 325.50 232.00 L 328.00 236.50 L 351.00 236.50 L 355.00 238.50 L 358.50 242.00 L 360.50 248.00 L 361.00 264.50 L 411.00 264.50 L 413.50 259.00 L 419.00 252.50 L 425.00 248.50 L 433.00 246.50 L 443.00 247.50 L 451.00 251.50 L 458.50 260.00 L 461.50 272.00 L 460.50 273.00 L 460.50 279.00 L 457.50 286.00 L 450.00 293.50 L 443.50 297.00 L 443.50 350.00 L 459.00 350.50 L 461.50 353.00 L 477.50 380.00 L 479.50 387.00 L 460.50 420.00 L 458.00 421.50 L 452.00 421.50 L 447.50 416.00 L 447.50 412.00 L 462.50 387.00 L 462.50 385.00 L 450.00 364.50 L 427.00 364.50 L 415.50 383.00 L 414.50 387.00 L 426.50 406.00 L 429.50 412.00 L 429.50 417.00 L 425.00 421.50 L 419.00 421.50 L 414.50 417.00 L 405.50 402.00 L 398.50 389.00 L 397.50 385.00 L 415.50 353.00 L 418.00 350.50 L 428.50 350.00 L 428.50 297.00 L 420.00 292.50 L 415.50 288.00 L 411.00 279.50 L 361.00 279.50 L 359.50 301.00 L 364.50 306.00 L 364.50 312.00 L 349.50 335.00 L 347.50 340.00 L 349.50 345.00 L 353.00 347.50 L 382.00 353.50 L 385.50 357.00 L 386.50 360.00 L 386.50 403.00 L 385.50 406.00 L 382.00 409.50 L 361.00 413.50 L 356.00 415.50 L 352.00 415.50 L 348.50 420.00 L 347.50 424.00 L 363.50 449.00 L 364.50 457.00 L 331.00 490.50 L 323.00 489.50 L 298.00 473.50 L 291.00 475.50 L 283.50 508.00 L 280.00 511.50 Z M 139.50 33.00 L 145.50 29.00 L 147.50 25.00 L 147.50 22.00 L 143.00 15.50 L 141.00 14.50 L 134.00 14.50 L 128.50 20.00 L 128.50 27.00 L 132.00 31.50 L 137.00 33.50 L 139.50 33.00 Z M 374.50 33.00 L 379.00 31.50 L 381.50 29.00 L 382.50 27.00 L 382.50 20.00 L 377.00 14.50 L 370.00 14.50 L 365.50 18.00 L 363.50 22.00 L 363.50 25.00 L 368.00 31.50 L 372.00 33.50 L 374.50 33.00 Z M 320.50 66.00 L 320.50 58.00 L 318.50 54.00 L 313.00 48.50 L 306.00 46.50 L 205.00 46.50 L 198.00 48.50 L 192.50 54.00 L 190.50 58.00 L 191.00 66.50 L 320.50 66.00 Z M 343.50 194.00 L 346.50 192.00 L 346.50 84.00 L 344.00 81.50 L 167.00 81.50 L 164.50 84.00 L 164.50 192.00 L 166.00 193.50 L 168.00 194.50 L 343.50 194.00 Z M 231.00 145.50 L 223.00 144.50 L 209.00 123.50 L 197.50 141.00 L 193.00 145.50 L 187.00 145.50 L 183.50 143.00 L 182.50 135.00 L 201.50 106.00 L 205.00 102.50 L 210.00 101.50 L 213.00 102.50 L 215.50 105.00 L 234.50 134.00 L 235.50 140.00 L 231.00 145.50 Z M 324.00 145.50 L 318.00 145.50 L 313.50 141.00 L 302.00 123.50 L 288.00 144.50 L 280.00 145.50 L 276.50 142.00 L 275.50 140.00 L 276.50 134.00 L 297.00 103.50 L 301.00 101.50 L 306.00 102.50 L 309.50 106.00 L 321.50 124.00 L 322.50 127.00 L 328.50 135.00 L 328.50 141.00 L 324.00 145.50 Z M 149.50 152.00 L 149.50 112.00 L 134.00 111.50 L 133.50 152.00 L 149.50 152.00 Z M 377.50 152.00 L 377.50 112.00 L 362.00 111.50 L 361.50 152.00 L 377.50 152.00 Z M 287.00 174.50 L 224.00 174.50 L 220.50 171.00 L 219.50 166.00 L 221.50 162.00 L 226.00 159.50 L 285.00 159.50 L 289.00 161.50 L 291.50 166.00 L 290.50 171.00 L 287.00 174.50 Z M 281.50 224.00 L 281.00 209.50 L 229.50 210.00 L 230.00 224.50 L 281.50 224.00 Z M 298.50 289.00 L 314.50 279.00 L 314.50 243.00 L 310.00 239.50 L 201.00 239.50 L 196.50 243.00 L 196.50 279.00 L 213.00 289.50 L 217.00 288.50 L 220.50 286.00 L 227.50 255.00 L 231.00 251.50 L 234.00 250.50 L 277.00 250.50 L 280.00 251.50 L 283.50 255.00 L 289.50 284.00 L 292.00 287.50 L 297.00 289.50 L 298.50 289.00 Z M 166.50 286.00 L 181.50 272.00 L 181.00 251.50 L 165.50 252.00 L 165.50 286.00 L 166.50 286.00 Z M 345.50 286.00 L 345.50 252.00 L 330.00 251.50 L 329.50 272.00 L 345.50 286.00 Z M 77.50 282.00 L 80.00 281.50 L 84.50 277.00 L 85.50 269.00 L 81.00 263.50 L 77.00 261.50 L 74.00 261.50 L 71.00 262.50 L 65.50 268.00 L 64.50 272.00 L 65.50 276.00 L 69.00 280.50 L 73.00 282.50 L 77.50 282.00 Z M 438.50 282.00 L 442.00 280.50 L 445.50 276.00 L 445.50 268.00 L 440.00 262.50 L 434.00 261.50 L 430.00 263.50 L 426.50 267.00 L 425.50 275.00 L 431.00 281.50 L 434.00 282.50 L 438.50 282.00 Z M 270.50 497.00 L 276.50 468.00 L 280.00 463.50 L 295.00 457.50 L 302.00 457.50 L 327.00 473.50 L 347.50 453.00 L 331.50 428.00 L 331.50 421.00 L 336.50 411.00 L 337.50 406.00 L 340.00 403.50 L 371.50 396.00 L 371.50 367.00 L 342.00 360.50 L 337.50 357.00 L 331.50 342.00 L 331.50 335.00 L 347.50 310.00 L 327.00 289.50 L 302.00 305.50 L 295.00 305.50 L 277.50 297.00 L 270.00 265.50 L 241.00 265.50 L 234.50 295.00 L 232.00 298.50 L 216.00 305.50 L 209.00 305.50 L 184.00 289.50 L 163.50 310.00 L 179.50 335.00 L 179.50 342.00 L 171.00 359.50 L 139.50 367.00 L 139.50 396.00 L 169.00 402.50 L 173.50 406.00 L 179.50 421.00 L 179.50 428.00 L 163.50 453.00 L 184.00 473.50 L 209.00 457.50 L 216.00 457.50 L 231.00 463.50 L 233.50 466.00 L 241.00 497.50 L 270.50 497.00 Z M 263.00 452.50 L 248.00 452.50 L 247.00 451.50 L 237.00 450.50 L 220.00 443.50 L 210.00 436.50 L 200.50 427.00 L 193.50 417.00 L 189.50 409.00 L 184.50 390.00 L 184.50 373.00 L 185.50 372.00 L 186.50 363.00 L 189.50 354.00 L 199.50 337.00 L 211.00 325.50 L 220.00 319.50 L 228.00 315.50 L 247.00 310.50 L 264.00 310.50 L 265.00 311.50 L 274.00 312.50 L 283.00 315.50 L 300.00 325.50 L 310.50 336.00 L 317.50 346.00 L 321.50 354.00 L 326.50 373.00 L 326.50 384.00 L 325.50 386.00 L 322.00 388.50 L 314.00 387.50 L 311.50 384.00 L 311.50 375.00 L 307.50 360.00 L 300.50 348.00 L 289.00 336.50 L 283.00 332.50 L 267.00 326.50 L 249.00 325.50 L 234.00 329.50 L 222.00 336.50 L 210.50 348.00 L 203.50 360.00 L 200.50 370.00 L 200.50 374.00 L 199.50 375.00 L 200.50 393.00 L 203.50 403.00 L 210.50 415.00 L 222.00 426.50 L 230.00 431.50 L 240.00 435.50 L 249.00 436.50 L 250.00 437.50 L 262.00 437.50 L 263.00 436.50 L 271.00 435.50 L 279.00 432.50 L 289.00 426.50 L 300.50 415.00 L 306.50 404.00 L 310.00 400.50 L 314.00 399.50 L 317.00 400.50 L 320.50 404.00 L 320.50 411.00 L 317.50 417.00 L 310.50 427.00 L 301.00 436.50 L 285.00 446.50 L 274.00 450.50 L 264.00 451.50 L 263.00 452.50 Z M 254.00 415.50 L 248.00 415.50 L 243.50 411.00 L 243.50 404.00 L 246.50 392.00 L 246.50 387.00 L 247.50 386.00 L 252.50 353.00 L 257.00 347.50 L 263.00 347.50 L 267.50 352.00 L 267.50 359.00 L 265.50 365.00 L 265.50 370.00 L 264.50 371.00 L 264.50 376.00 L 263.50 377.00 L 258.50 410.00 L 254.00 415.50 Z M 238.00 409.50 L 231.00 408.50 L 216.00 395.50 L 204.50 383.00 L 204.50 380.00 L 206.50 376.00 L 232.00 353.50 L 240.00 354.50 L 242.50 357.00 L 242.50 364.00 L 224.50 382.00 L 242.50 399.00 L 242.50 406.00 L 238.00 409.50 Z M 278.00 409.50 L 273.00 409.50 L 268.50 406.00 L 268.50 399.00 L 286.50 381.00 L 268.50 364.00 L 268.50 357.00 L 272.00 353.50 L 279.00 353.50 L 303.00 374.50 L 306.50 380.00 L 305.50 385.00 L 285.00 404.50 L 278.00 409.50 Z" fill="#154580" fill-rule="evenodd"/>
</svg>`,
      },
    ],
  },

  engagement_models: {
    title: "Our Engagement Models",
    subtitle:
      "Choose from flexible hiring models to hire fintech software developers as per your project needs and budget.",
    cards: [
      {
        label: "Hire Fintech Software Developers",
        description:
          "Augment your team with vetted developers who adjust to your work environment and accelerate your development.",
        iconSvg: "/images/dev-placeholder.webp",
      },
      {
        label: "Hire Fintech Software Development Team",
        description:
          "Get a custom team including developers, designers, QA experts, and a project manager for faster time-to-market.",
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
    title: "Why Choose Shuru as Your Fintech Software Development Company?",
    desc: "Shuru is a premier Fintech software development company built on accountability, founder-led trust, and a culture of transparency. We don’t just fill roles. We carefully assemble a team of developers with deep technical expertise, sharp business acumen, and an excellent work ethic. Partnering with Shuru means getting a dedicated, handpicked team that operates like your own, scales seamlessly with your growth, and consistently delivers results beyond expectations.",
    img: "/images/why-shuru-services.jpg",
    list: [
      "Top 1% Certified Developers",
      "Custom Fintech Solutions",
      "Agile Development Process",
      "Secure & Compliant Fintech Apps",
      "Faster Time-to-Market",
      "Flexible Hiring Models",
    ],
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "What is fintech software development?",
        a: "Fintech software development involves designing and building digital solutions for the financial services industry, including mobile banking apps, payment gateways, lending platforms, digital wallets, and fraud detection systems, powered by technologies like AI, blockchain, and cloud computing.",
      },
      {
        q: "Why should I invest in custom fintech software?",
        a: "Custom fintech software is tailored to your unique business needs, offering greater flexibility, enhanced security, seamless scalability, and full compliance with regulations. It helps you innovate faster, improve customer experience, and stay ahead of competitors.",
      },
      {
        q: "How do I hire fintech software developers?",
        a: "You can hire fintech software developers through a trusted fintech software development company like ours. We provide pre-vetted, domain-expert developers skilled in finance-specific tech stacks, compliance requirements, and digital transformation best practices.",
      },
      {
        q: "What technologies do you use for fintech app development?",
        a: "We use a wide range of technologies, including AI & ML, Big Data, blockchain, cloud platforms (AWS, Azure, GCP), RPA, and IoT. Our fintech app development services are designed for performance, security, and scalability from the ground up.",
      },
      {
        q: "Is fintech software development secure and compliant?",
        a: "Yes. Our fintech software development services follow best practices in cybersecurity and are compliant with global standards like PCI-DSS, GDPR, KYC/AML, and ISO 27001. Security, privacy, and data integrity are built into every layer of development.",
      },
      {
        q: "How long does it take to develop a fintech application?",
        a: "The timeline varies based on complexity, features, and integrations. A basic MVP might take 8–12 weeks, while a full-featured solution could take several months. We provide a detailed project roadmap during the strategy and consulting phase.",
      },
    ],
  },

  insights_title: "Our Insights",
};
