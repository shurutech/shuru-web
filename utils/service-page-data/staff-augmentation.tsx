import { INDUSTRY_ICONS, TECH_STACK_ICONS } from "../icons-svg";
import { Service } from "../types";
import { Crown, Award, Puzzle, BadgeCheck, Target, Bot } from "lucide-react";

export const STAFF_AUGMENTATION: Service = {
  metadata: {
    title: "IT Staff Augmentation Services",
    description:
      "Partner with a trusted IT staff augmentation services company to hire top tech talent fast and scale your team without overhead.",
  },

  landing: {
    title: "Staff Augmentation Services",
    subtitle:
      "Augment your team and bridge talent gaps with our IT staff augmentation company, so you can achieve your milestones faster.",
    cta: {
      route: "/contact-us",
      text: "Book a meeting",
    },
    bg: {
      type: "img",
      text: "/images/about-3.jpg",
    },
  },

  data_points: {
    title: "IT Staff Augmentation Services to Scale Your Tech Team Faster",
    subtitle:
      "Access Pre-Vetted IT Talent. Scale On-Demand. Innovate & Launch Faster.",
    desc: "Tired of long hiring cycles, costly professionals, slow team scalability, delayed project upgrades, and the risks of bad hires? Worry no more! Shuru brings you the top 1% tech talent at flexible engagement models for your convenience. You can choose to hire developers of specific technology expertise, hire the complete development team, or simply augment your team with experts in a particular field, like UX/UI, QA, security, DevOps, and more. Partner with the best IT staff augmentation services company to build your dream team in days, not months, without the hassles of in-house hiring.",
    bars: [
      {
        text: "60% more productive team",
        fill_value: "60%",
      },
      {
        text: "70% better quality development",
        fill_value: "70%",
      },
      {
        text: "80% reduced hiring risks",
        fill_value: "80%",
      },
    ],
    img: "",
  },

  service_section: {
    title: "Hire Developers Aligned To Your Tech Stack",
    data: [
      {
        label: "Hire .NET Developers",
        description:
          "Hire .NET developers from Shuru to build scalable, secure, and enterprise-grade applications that integrate seamlessly with your existing systems and work smoothly as intended.",
        iconSvg: TECH_STACK_ICONS.dotnet,
      },
      {
        label: "Hire PHP Developers",
        description:
          "Onboard PHP developers to build dynamic, reliable, and scalable web applications using modern frameworks, helping you accelerate development, reduce costs, and maintain long-term application stability.",
        iconSvg: TECH_STACK_ICONS.php,
      },
      {
        label: "Hire Java Developers",
        description:
          "Augment your team with our Java developers who deliver robust, high-performance enterprise applications designed for scalability and security, making them ideal for complex systems, long-term projects, and mission-critical business operations.",
        iconSvg: TECH_STACK_ICONS.java,
      },
      {
        label: "Hire Golang Developers",
        description:
          "Get our Golang developers to build fast, efficient, and cloud-native applications optimized for microservices and high-concurrency environments, ensuring performance, reliability, and scalability across modern distributed systems.",
        iconSvg: TECH_STACK_ICONS.go,
      },
      {
        label: "Hire Python Developers",
        description:
          "Bridge the AI skill gap in your team with our Python developers who specialize in building intelligent, data-driven, and backend solutions, supporting AI, automation, analytics, and scalable application development across diverse business use cases.",
        iconSvg: TECH_STACK_ICONS.python,
      },
      {
        label: "Hire C++ Developers",
        description:
          "Hire C++ developers to create performance-intensive and system-level applications, delivering optimized, reliable solutions for real-time systems, complex computations, and resource-critical software environments.",
        iconSvg: TECH_STACK_ICONS.cpp,
      },
      {
        label: "Hire React Native Developers",
        description:
          "Onboard React Native developers to build high-quality cross-platform mobile applications using a single codebase, ensuring faster development cycles, native-like performance, and consistent user experiences across devices.",
        iconSvg: TECH_STACK_ICONS.react,
      },
      {
        label: "Hire JavaScript Developers",
        description:
          "Choose from our top JavaScript developers to create fast, interactive, and scalable web applications, leveraging modern frameworks to support frontend and full-stack development for dynamic, user-centric digital experiences.",
        iconSvg: TECH_STACK_ICONS.javascript,
      },
      {
        label: "Hire Node.js Developers",
        description:
          "Hire Node.js developers from Shuru to build scalable, real-time backend applications designed for APIs, event-driven systems, and high-traffic platforms, enabling seamless performance under demanding workloads.",
        iconSvg: TECH_STACK_ICONS.node,
      },
      {
        label: "Hire iOS Developers",
        description:
          "Access the best iOS developers to build secure, high-performance mobile applications that meet Apple’s standards, delivering smooth user experiences, strong performance, and reliable App Store–ready solutions.",
        iconSvg: TECH_STACK_ICONS.ios,
      },
      {
        label: "Hire Xamarin Developers",
        description:
          "Onboard Xamarin developers create cross-platform mobile applications with native performance, using a single codebase to accelerate development while ensuring consistent functionality and user experience across platforms.",
        iconSvg: TECH_STACK_ICONS.xamarin,
      },
      {
        label: "Hire Android Developers",
        description:
          "Hire Android developers build feature-rich and scalable mobile applications optimized for performance, usability, and compatibility, helping businesses deliver high-quality experiences across a wide range of devices.",
        iconSvg: TECH_STACK_ICONS.android,
      },
    ],
  },

  industry: {
    title:
      "<center>Augment Your Team: Turn Talent Gaps into Growth Opportunities</center>",
    subtitle: "",
    body: "",
    cards: [
      {
        id: 1,
        title: "Web Developers",
        subtext:
          "Partner with the best IT staff augmentation services company to onboard web developers who can work on the latest frameworks and technologies to build you intuitive web apps.",
        image: "/images/placeholders/WebDevelopers.webp",
      },
      {
        id: 2,
        title: "UX/UI Designers",
        subtext:
          "Get our staff augmentation solutions to hire top UX/UI designers who can craft appealing and responsive interfaces that attract and impress users.",
        image: "/images/placeholders/UiUxDesigners.webp",
      },
      {
        id: 3,
        title: "DevOps Engineers",
        subtext:
          "Being a leading technology staff augmentation services company, we can get you the finest DevOps engineers to automate the development process and help you build and scale faster.",
        image: "/images/placeholders/DevOpsEngineers.webp",
      },
      {
        id: 4,
        title: "Mobile Developers",
        subtext:
          "Enhance your team's skills with dedicated IT staff augmentation solutions that provide access to pre-vetted mobile developers to build high-performance iOS and Android apps.",
        image: "/images/placeholders/MobileAppDevelopers.webp",
      },
      {
        id: 5,
        title: "Data Engineers",
        subtext:
          "Get IT staff augmentation services for enterprises to onboard quality data engineers who can use advanced analytics techniques to turn your raw data into actionable insights.",
        image: "/images/placeholders/DataEngineers.webp",
      },
      {
        id: 6,
        title: "Software Testers",
        subtext:
          "Bring in QA testers to meticulously test your applications for bugs and inconsistencies, ensuring your system performs uninterrupted and offers a quality customer experience.",
        image: "/images/placeholders/SoftwareTesters.webp",
      },
    ],
  },

  solutions: {
    title: "How To Hire Developers Through Our IT Staff Augmentation Company?",
    subtitle: "Build your team in days, not months.",
    cards: [
      {
        label: "Information Gathering",
        description:
          "We set up an initial round of meetings to understand your challenges, vision, goals, and needs. This helps us shortlist candidates that match your job descriptions, skills, and experience.",
        iconSvg: "/images/icons/logistics.svg",
      },
      {
        label: "Screening & Interviews",
        description:
          "In the next step, we screen developers based on technical assessment and multiple rounds of interviews. The shortlisted candidates' list is then shared with you for further selection.",
        iconSvg: "/images/icons/analytics.svg",
      },
      {
        label: "Talent Selection",
        description:
          "You can then have your interview rounds with the shortlisted candidates and hire the ones that seem the right fit for your project.",
        iconSvg: "/images/icons/badge-check.svg",
      },
      {
        label: "Onboarding",
        description:
          "Once you have selected the professionals to hire, we then start with the paperwork and onboarding process that includes agreements, contracts, and NDAs",
        iconSvg: "/images/icons/deal.svg",
      },
      {
        label: "Performance Monitoring",
        description:
          "Our leaders stay closely involved and consistently monitor the performance of the developers onboarded on your project to ensure desired efficiency and results.",
        iconSvg: "/images/icons/data-analysis.svg",
      },
    ],
  },

  cta: {
    title: "Looking to Fill Critical Tech Roles Faster?<br>Let’s Talk!",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },

  our_portfolio: {
    title: `Impact Our IT Staff Augmentation Services Have Brought to Businesses`,
    subtitle:
      "An insight into how our software staff augmentation services have helped our clients achieve their goals and overcome the tiring hiring constraints.",
  },

  portfolio: {
    title:
      "Impact Our IT Staff Augmentation Services Have Brought to Businesses",
    subtitle:
      "An insight into how our software staff augmentation services have helped our clients achieve their goals and overcome the tiring hiring constraints.",
    cards: [
      {
        label: "Kulu",
        description:
          "Enabled rapid product launches and regional expansion by augmenting their teams with approximately 15 professionals, including backend and frontend engineers, tech leads, and product managers, supporting both development velocity and delivery consistency.",
        image: "/images/client-logos/Kulu.svg",
      },
      {
        label: "Mosaic",
        description:
          "Engaged initially to resolve critical downtime and operational challenges. After stabilizing the platform, we transitioned into a long-term staff augmentation model, rebuilding their POS technology with a dedicated, embedded engineering team.",
        image: "/images/client-logos/Mosaic.webp",
      },
      {
        label: "Paper.id",
        description:
          "Partnered closely with Paper.id to support fintech product development and scaling initiatives. Senior engineers were embedded within internal teams, collaborating directly with stakeholders to address performance, scalability, and growth requirements.",
        image: "/images/client-logos/Paper.svg",
      },
      {
        label: "GoPay/Gojek",
        description:
          "Embedded backend-focused engineers directly within GoPay and Gojek product squads to support high-scale payment systems. Across engagements, approximately 10 engineers worked full-time alongside core teams, contributing to performance-critical and large-scale platform initiatives.",
        image: "/images/client-logos/Gojek.png",
      },
    ],
  },

  business_benefits: {
    title: "Business Benefits of Leveraging Our IT Staff Augmentation Services",
    cards: [
      {
        label: "Faster Team Scaling",
        description:
          "Quickly add skilled developers to your team without a long recruitment cycle. Our scalable IT staff augmentation services enable you to scale up or down as and when needed.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "Reduced Hiring Costs",
        description:
          "Stop wasting resources on bad hires, overpriced professionals, and talent retention. Shuru is here to offer skilled developers and engineers on-demand in your budget.",
        image: "/images/icons/transaction.svg",
      },
      {
        label: "Access to Specialized Expertise",
        description:
          "We don’t do average. With Shuru, you get access to an extensive talent pool of developers and engineers with niche technical and domain expertise across industries.",
        image: "/images/icons/badge-check.svg",
      },
      {
        label: "Faster Time to Market",
        description:
          "Accelerate your product development cycle to meet your milestones, release upgrades, and roll out new features quickly by extending your team with our developers.",
        image: "/images/icons/growth.svg",
      },
      {
        label: "Seamless Team Integration",
        description:
          "Our engineers work as an extension of your in-house team. Perfect for IT staff augmentation for remote developers operating within distributed or hybrid environments.",
        image: "/images/icons/code.svg",
      },
      {
        label: "Reduced Delivery Risk",
        description:
          "Minimize project delays and skill gaps with reliable, experienced professionals. Our model ensures continuity, accountability, and consistent output.",
        image: "/images/icons/danger.svg",
      },
    ],
  },

  industries: {
    title: "Hire Developers With Expertise Across Diverse Industries",
    subtitle:
      "As a trusted IT staff augmentation services provider, we help businesses hire developers with deep domain expertise across multiple industries. Our IT staff augmentation services for software development enable startups and enterprises to scale faster with skilled, remote-ready engineers who integrate seamlessly into agile teams.",
    items: [
      {
        id: "Healthcare",
        title: "Healthcare",
        body: "Hire developers experienced in building secure, compliant healthcare applications. Our teams support EHR systems, telemedicine platforms, healthcare analytics, and HIPAA-compliant solutions through a scalable IT staff augmentation model designed for reliability and security.",
        iconSvg: INDUSTRY_ICONS.healthcare,
      },
      {
        id: "Fintech",
        title: "Fintech",
        body: "Accelerate fintech product development with engineers skilled in high-scale, secure financial systems. As a global IT staff augmentation company, we help fintech startups and enterprises build payment platforms, lending solutions, and digital wallets with speed and compliance.",
        iconSvg: INDUSTRY_ICONS.finance,
      },

      {
        id: "Agritech",
        title: "Agritech",
        body: "Hire developers through IT staff augmentation to build smart agritech platforms. Our teams support precision farming, IoT-based solutions, data analytics, and scalable applications that drive efficiency across the agricultural value chain.",
        iconSvg: INDUSTRY_ICONS.agritech,
      },
      {
        id: "Real Estate",
        title: "Real Estate",
        body: "Build modern real estate platforms with experienced developers embedded into your product teams. We support property management systems, listing platforms, CRM integrations, and analytics using IT staff augmentation for product development.",
        iconSvg: INDUSTRY_ICONS.real_estate,
      },
      {
        id: "Retail & e-Commerce",
        title: "Retail & e-Commerce",
        body: "Scale your e-commerce operations with developers skilled in high-traffic, conversion-driven platforms. Our IT staff augmentation services for enterprises and startups support marketplaces, omnichannel retail systems, payment integrations, and performance optimization.",
        iconSvg: INDUSTRY_ICONS.retail,
      },
      {
        id: "Education",
        title: "Education",
        body: "Hire remote developers to build digital learning and education platforms. From LMS and virtual classrooms to assessment tools, our IT staff augmentation for agile teams helps education businesses innovate faster while maintaining scalability.",
        iconSvg: INDUSTRY_ICONS.on_demand,
      },
      {
        id: "Supply Chain & Logistics",
        title: "Supply Chain & Logistics",
        body: "Strengthen logistics and supply chain systems with experienced engineers. Our teams support warehouse management, real-time tracking, route optimization, and analytics using offshore IT staff augmentation services optimized for scale and efficiency.",
        iconSvg: INDUSTRY_ICONS.logistics,
      },
    ],
  },

  tech_stack: {
    // only this grid title should be changed
    grid_title: "Tech Stack Our Developers Have Experience In",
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
            iconSvg: TECH_STACK_ICONS.go,
            title: "Go",
          },
          {
            iconSvg: TECH_STACK_ICONS.java,
            title: "Java",
          },
        ],
      },
      {
        name: "API Frameworks",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.node,
            title: "Node",
          },
          {
            iconSvg: TECH_STACK_ICONS.fast_api,
            title: "FastAPI",
          },
          {
            iconSvg: TECH_STACK_ICONS.laravel,
            title: "Laravel",
          },
          {
            iconSvg: TECH_STACK_ICONS.django,
            title: "Django",
          },
          {
            iconSvg: TECH_STACK_ICONS.ror,
            title: "Ruby on Rails",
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
        name: "Cloud Data Platforms",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.ibm_cloud,
            title: "IBM Cloud",
          },
          {
            iconSvg: TECH_STACK_ICONS.azure,
            title: "Microsoft Azure",
          },
          {
            iconSvg: TECH_STACK_ICONS.google_cloud,
            title: "Google Cloud",
          },
          {
            iconSvg: TECH_STACK_ICONS.aws,
            title: "Amazon Web Services",
          },
          {
            iconSvg: TECH_STACK_ICONS.snowflake,
            title: "Snowflake",
          },
        ],
      },
      {
        name: `AI/ML & Generative AI`,
        data: [
          {
            iconSvg: TECH_STACK_ICONS.langchain,
            title: "LangChain",
          },
          {
            iconSvg: TECH_STACK_ICONS.llama,
            title: "LlamaIndex",
          },
          {
            iconSvg: TECH_STACK_ICONS.hugging_face,
            title: "HuggingFace",
          },
          {
            iconSvg: TECH_STACK_ICONS.tf,
            title: "TensorFlow",
          },
          {
            iconSvg: TECH_STACK_ICONS.py_torch,
            title: "PyTorch",
          },
        ],
      },
      {
        name: "Monitoring & Automation",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.prometheous,
            title: "Prometheus",
          },
          {
            iconSvg: TECH_STACK_ICONS.ot,
            title: "OpenTelemetry",
          },
          {
            iconSvg: TECH_STACK_ICONS.influx,
            title: "InfluxDB",
          },
          {
            iconSvg: TECH_STACK_ICONS.kibana,
            title: "Kibana",
          },
          {
            iconSvg: TECH_STACK_ICONS.grafana,
            title: "Grafana",
          },
        ],
      },
      {
        name: "Data-Science & Analytics",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.numpy,
            title: "NumPy",
          },
          {
            iconSvg: TECH_STACK_ICONS.pandas,
            title: "Pandas",
          },
          {
            iconSvg: TECH_STACK_ICONS.matplot,
            title: "Matplotlib",
          },
          {
            iconSvg: TECH_STACK_ICONS.jupyter,
            title: "Jupyter",
          },
          {
            iconSvg: TECH_STACK_ICONS.matlab,
            title: "MATLAB",
          },
        ],
      },
      {
        name: "MLOps & Deployment",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.docker,
            title: "Docker",
          },
          {
            iconSvg: TECH_STACK_ICONS.k8,
            title: "Kubernetes",
          },
          {
            iconSvg: TECH_STACK_ICONS.rancher,
            title: "Rancher",
          },
          {
            iconSvg: TECH_STACK_ICONS.terraform,
            title: "Terraform",
          },
          {
            iconSvg: TECH_STACK_ICONS.terraform,
            title: "Helm",
          },
        ],
      },
      {
        name: "AI Models",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.gpt,
            title: "GPT",
          },
          {
            iconSvg: TECH_STACK_ICONS.llama_model,
            title: "LLaMA",
          },
          {
            iconSvg: TECH_STACK_ICONS.claude,
            title: "Claude",
          },
          {
            iconSvg: TECH_STACK_ICONS.midjourney,
            title: "MidJourney",
          },
          {
            iconSvg: TECH_STACK_ICONS.gemini,
            title: "Gemini",
          },
        ],
      },
    ],
  },

  join_us: {
    title:
      "Dealing with High Hiring Costs and Long Recruitment Cycles?<br>We can help!",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },

  whyUs: {
    heading: "Why Choose Us As Your IT Staff Augmentation Services Company?",
    items: [
      {
        title: "Top Tech Talent",
        blurb:
          "Hire pre-vetted top 1% developers, engineers, and tech experts to augment or extend your team's skills, enabling you to meet your goals.",
        icon: <Award />,
      },
      {
        title: "Rigorous Team Curation",
        blurb:
          "Onboard developers who are handpicked by our founders, not only for their technical expertise but also for their experience, work ethic, and business acumen.",
        icon: <BadgeCheck />,
      },
      {
        title: "Founder-Led Engineering",
        blurb:
          "Get guidance from our founders, who are involved at every step of your team selection and delivery process, ensuring you get the right fit for your project.",
        icon: <Crown />,
      },
      {
        title: "Flexible Hiring Models",
        blurb:
          "Choose from our flexible hiring models, which give you the scope to scale your team as needed at your own terms, budget, and convenience. ",
        icon: <Puzzle />,
      },
      {
        title: "Faster Onboarding",
        blurb:
          "Assemble your dream team in days with the best IT staff augmentation services, shortlisting candidates on-demand who can quickly adapt to your work culture and needs.",
        icon: <Target />,
      },
      {
        title: "High Ownership",
        blurb:
          "Get guaranteed success with our developers who believe in meeting the project needs, resolving challenges, addressing uncertainties, and delivering measurable results.",
        icon: <Bot />,
      },
    ],
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let's talk.",
    items: [
      {
        q: "1. What are IT staff augmentation services?",
        a: "IT staff augmentation services allow you to extend your in-house team with skilled IT professionals on a flexible basis, helping you scale faster without the time and cost of traditional hiring.",
      },
      {
        q: "2. How is staff augmentation different from outsourcing?",
        a: "With staff augmentation, developers work as part of your internal team and follow your processes, tools, and timelines, giving you full control, unlike outsourcing, where projects are managed externally.",
      },
      {
        q: "3. How quickly can we onboard developers?",
        a: "Most developers can be onboarded within a few days, depending on role complexity and availability, enabling faster project execution and reduced time to market.",
      },
      {
        q: "4. What roles can we hire through IT staff augmentation?",
        a: "You can hire frontend, backend, full-stack, mobile developers, QA engineers, DevOps specialists, designers, and tech leads based on your project requirements.",
      },
      {
        q: "5. Are the developers dedicated to our project?",
        a: "Yes. All augmented developers work full-time and are fully dedicated to your project, functioning as an extension of your in-house team.",
      },
    ],
  },

  service_description: {
    title: "",
    body: "",
    subtitle: "",
    bgType: "",
  },

  metrics: [
    {
      number: 0,
      postfix: "+",
      title: "",
    },
  ],
  benefit_section: {
    img: "",
    data: [
      {
        title: "",
        subtitle: "",
      },
    ],
  },
  why_choose_us: {
    title: "",
    desc: "",
    img: "",
    list: [],
  },
};
