import { Service } from "../types";
import { TECH_STACK_ICONS } from "../icons-svg";

export const AI_AND_AUTOMATION: Service = {
  metadata: {
    title: "AI Development Services Company",
    description:
      "Design & deploy smart automation systems tailored to bring real business value with our trusted AI development services company.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "AI & Automation Services",
    subtitle:
      "Accelerate growth, scale faster, and maximize ROI with the power of AI.",
    cta: {
      route: "/contact-us",
      text: "Book a meeting",
    },
    bg: {
      type: "img",
      text: "/images/about-3.jpg",
    },
  },
  // C2
  service_description: {
    // title on the left
    // body on the right
    // subtitle is the small text above title if needed otherwise leave empty
    // do not change bgType
    title: "AI Engineered for Your Business.",
    body: "Our AI software development services enable businesses to leverage the power of AI in accelerating business transformation, expansion, and ROI. From automating workflows to optimizing operations, building AI agents, and developing new AI products, we turn your business challenges into achievements with artificial intelligence services.",
    subtitle: "",
    bgType: "dark",
  },
  // C3
  service_section: {
    title: "Our Offerings",
    data: [
      // each label in this is the card title and description for body
      // iconSvg : no change
      {
        label: "AI Agent Development",
        description:
          "Develop AI agents that enable superior automation in your business.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hat-glasses-icon lucide-hat-glasses"><path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/></svg>`,
      },
      {
        label: "AI Development Services",
        description:
          "Build AI software that resolves your business challenges and brings innovations.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box-icon lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
      },
      {
        label: "Gen AI Development",
        description:
          "Harness the potential of our Generative AI development services to build Gen AI apps and copilots.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
      },
      {
        label: "Conversational AI",
        description:
          "Develop virtual assistants and chatbots that understand, engage, and assist in real-time.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-icon lucide-message-square"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/></svg>`,
      },
      {
        label: "AI Chatbot Development",
        description:
          "Build AI chatbot for your customers and teams to boost experience and information access.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot-icon lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`,
      },
      {
        label: "AI Consulting Services",
        description:
          "Identify AI possibilities in your business with our AI consulting services to enhance your product and operations.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-circuit-icon lucide-brain-circuit"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/></svg>`,
      },
      {
        label: "AI Model Development",
        description:
          "Develop, train, and fine-tune AI models tailored to your business needs and market.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hammer-icon lucide-hammer"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></svg>`,
      },
      {
        label: "Agentic AI Development",
        description:
          "Build Agentic AI system that can execute tasks autonomously, making your workflows intelligently automated.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hat-glasses-icon lucide-hat-glasses"><path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/></svg>`,
      },
      {
        label: "AI App Development",
        description:
          "Transform ideas into intelligent applications with our AI app development company.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-cog-icon lucide-brain-cog"><path d="m10.852 14.772-.383.923"/><path d="m10.852 9.228-.383-.923"/><path d="m13.148 14.772.382.924"/><path d="m13.531 8.305-.383.923"/><path d="m14.772 10.852.923-.383"/><path d="m14.772 13.148.923.383"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 0 0-5.63-1.446 3 3 0 0 0-.368 1.571 4 4 0 0 0-2.525 5.771"/><path d="M17.998 5.125a4 4 0 0 1 2.525 5.771"/><path d="M19.505 10.294a4 4 0 0 1-1.5 7.706"/><path d="M4.032 17.483A4 4 0 0 0 11.464 20c.18-.311.892-.311 1.072 0a4 4 0 0 0 7.432-2.516"/><path d="M4.5 10.291A4 4 0 0 0 6 18"/><path d="M6.002 5.125a3 3 0 0 0 .4 1.375"/><path d="m9.228 10.852-.923-.383"/><path d="m9.228 13.148-.923.383"/><circle cx="12" cy="12" r="3"/></svg>`,
      },
    ],
  },
  // C4
  data_points: {
    title: "AI-Native Delivery For Business Transformations",
    // the middle text
    subtitle:
      "Leverage AI to cut costs, save time, and scale faster than ever before.",
    // body
    desc: "We help enterprises embrace AI-first strategies by building scalable automation platforms that integrate seamlessly into operations, empowering teams to focus on creativity and higher-value outcomes.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "40% Cost Reduction",
        fill_value: "40%",
      },
      {
        text: "40% Boost in Productivity",
        fill_value: "40%",
      },
      {
        text: "55% Faster Decision-Making",
        fill_value: "55%",
      },
    ],
    // ignore img
    img: "/images/ai.jpg",
  },
  // C5
  // no change in this
  metrics: [
    {
      number: 100,
      postfix: "+",
      title: "AI Native Engineers",
    },
    {
      number: 4,
      postfix: "",
      title: "Global Locations",
    },
    {
      number: 100,
      postfix: "%",
      title: "Remote Organization",
    },
    {
      number: 30,
      postfix: "+",
      title: "Tech Stacks",
    },
  ],
  // C6
  our_portfolio: {
    // only change title and subtitle in this
    // Portfolio data is now fetched dynamically from Strapi via PortfolioSection component
    title: "Our Portfolio",
    subtitle:
      "Explore our proven track record of AI-driven success for startups, companies, and enterprises.",
    // data: PORTFOLIO_DATA.slice(0, 6), // No longer used - switched to Strapi
  },
  // C7
  benefit_section: {
    // skip image
    img: "/images/our-benefits.jpg",
    // change both title and subtitle according to type of service page
    // keep the number of entries even, if odd, then last entry would be skipped
    data: [
      {
        title: "Better Decision Making",
        subtitle: "Take data-driven decisions with valuable insights.",
      },
      {
        title: "Personalized Experiences",
        subtitle:
          "Enhance customer experiences by analysing their preferences.",
      },
      {
        title: "High Efficiency",
        subtitle: "Reduce errors, delays, and inefficiencies in your workflows",
      },
      {
        title: "Lower Operational Costs",
        subtitle: "Smartly automate and streamline complex tasks",
      },
      {
        title: "Smart Automation",
        subtitle: "Enable AI agents and multi-agent systems in your workflows.",
      },
      {
        title: "Enhanced Innovation",
        subtitle:
          "Build innovative features in your product to gain competitive edge.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    title: "AI-Powered Development for the Future of Business",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "Our AI development services are designed to solve complex challenges across industries, whether it’s optimizing supply chains, enhancing customer experiences in e-commerce, unlocking new product capabilities in finance, or facilitating faster & accurate diagnosis in healthcare and more.",
    cards: [
      // in each card title, only change the title and subtext
      {
        title: "Supply Chain & Logistics",
        image: "/images/logistics-1.jpg",
        id: 1,
        subtext: "",
      },
      {
        title: "Retail & E-commerce",
        image: "/images/retail-1.jpg",
        id: 2,
        subtext: "",
      },
      {
        title: "Fintech",
        image: "/images/fintech-1.jpg",
        id: 3,
        subtext: "",
      },
      {
        title: "Healthcare",
        image: "/images/healthcare-1.jpg",
        id: 4,
        subtext: "",
      },
      {
        title: "Insurance",
        image: "/images/insurance-1.jpg",
        id: 5,
        subtext: "",
      },
      {
        title: "On-Demand Apps",
        image: "/images/apps-1.jpg",
        id: 6,
        subtext: "",
      },
      {
        title: "Real Estate",
        image: "/images/real-estate-1.jpg",
        id: 7,
        subtext: "",
      },
      {
        title: "AgriTech",
        image: "/images/agri-1.jpg",
        id: 8,
        subtext: "",
      },
    ],
  },
  // C9
  tech_stack: {
    // only this grid title should be changed
    grid_title: "Our Tech Stack",
    // skip stack data changes as it's going to be same as current website
    stack_data: [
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
  // C10
  our_approach: {
    // title in center
    title: "Our Agile Approach to AI Development",
    // add subtitle only if necessary, otherwise leave as it is
    subtitle: "",
    cards: [
      // header in each entry refers to card title and body is description
      // do not edit iconSvg
      {
        id: 0,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-spline-icon lucide-chart-spline"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7"/></svg>`,
        title: "Requirement Analysis",
        subtext:
          "We begin with a comprehensive assessment of your business goals, technical needs, and success metrics to define a clear roadmap for AI implementation.",
      },
      {
        id: 1,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-binoculars-icon lucide-binoculars"><path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/></svg>`,
        title: "Data Preparation",
        subtext:
          "Our data specialists identify, collect, and prepare relevant datasets, ensuring quality, consistency, and readiness for effective model training.",
      },
      {
        id: 2,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-laptop-icon lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>`,
        title: "Architecture Design",
        subtext:
          "Based on your objectives, we design a customized AI solution architecture that aligns with your workflows, infrastructure, and scalability requirements.",
      },
      {
        id: 3,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot-icon lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`,
        title: "AI Model Development",
        subtext:
          "Using advanced machine learning techniques, our engineers develop, train, and fine-tune AI models to deliver accurate, reliable, and explainable outcomes.",
      },
      {
        id: 4,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
        title: "System Deployment",
        subtext:
          "We seamlessly integrate the AI solution into your existing environment and oversee a smooth, secure deployment for immediate operational impact.",
      },
      {
        id: 5,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-headset-icon lucide-headset"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>`,
        title: "Ongoing Maintenance",
        subtext:
          "Post-deployment, we provide continuous monitoring, performance tuning, and technical support to ensure sustained value and system evolution over time.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // do not edit img
    title: "Why Choose Shuru as your AI Development Company?",
    desc: "At Shuru, we pride ourselves as a credible AI development company led by founders who have core expertise in AI technology and business acumen. Partnering with us ensures that you get a Founder-curated AI team that works like your own, accountability from ideation to implementation, and access to the top 1% of AI developers.",
    img: "/images/why-shuru-services.jpg",
    // this list will be rendered with a tick sign at the end, 4 items max
    // will work with more but might look out of place with image not being tall enought
    list: [
      "Top 1% AI Talent",
      "Founder-Led Expertise",
      "Flexible Engagement Models",
      "AI-Native Delivery",
    ],
  },
  // C13
  join_us: {
    // only edit text
    title: "What could intelligent automation unlock for your team?",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },
  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let's talk.",
    items: [
      {
        q: "What does an AI development services company do?",
        a: "An AI development services company designs, builds, and deploys custom AI solutions to solve business problems using machine learning, generative AI, and data engineering. Services include use case discovery, model development, system integration, deployment, and ongoing optimization.",
      },
      {
        q: "What business problems can AI solve fastest in 60 to 90 days?",
        a: "AI delivers the fastest results for problems with clear data and repeatable decisions such as customer support automation, document processing, internal search, demand forecasting, fraud detection, and workflow optimization.",
      },
      {
        q: "What deliverables do you provide prototype MVP or production system?",
        a: "We deliver prototypes for validation, MVPs for real world testing, and fully production ready AI systems with security, monitoring, and scalability based on your goals, timeline, and risk tolerance.",
      },
      {
        q: "Should we build custom AI or use off the shelf tools?",
        a: "Off the shelf tools are effective for standard use cases and fast deployment. Custom AI is better for proprietary data, differentiated workflows, and long term competitive advantage. We often combine both approaches.",
      },
      {
        q: "Can you build AI features on top of our existing product or app?",
        a: "Yes. We integrate AI features into existing web, mobile, and enterprise applications using APIs, microservices, and cloud or on premise architectures without disrupting current systems.",
      },
      {
        q: "How do you handle security reviews SOC 2 GDPR HIPAA or ISO requirements?",
        a: "We follow secure by design practices including data isolation, encryption, access controls, audit logs, and compliant model usage. Our solutions align with SOC 2, GDPR, HIPAA, and ISO requirements.",
      },
      {
        q: "Who owns the IP and the models or artifacts you build?",
        a: "You own the intellectual property, models, code, and AI artifacts we build unless otherwise agreed. Clear IP ownership terms are defined in contracts.",
      },
      {
        q: "Do you provide AI consulting strategy and training for internal teams?",
        a: "Yes. We provide AI consulting, roadmap planning, architecture design, and hands on training to help teams adopt, scale, and maintain AI solutions.",
      },
      {
        q: "What is the cost of AI development?",
        a: "AI development costs depend on use case complexity, data readiness, integrations, and scale. Projects typically range from a few thousand dollars for prototypes to six figures for production grade systems.",
      },
      {
        q: "How much time does it take to build an AI application from scratch?",
        a: "A basic prototype takes about 2 to 4 weeks, an MVP takes 6 to 10 weeks, and a production ready AI application takes 3 to 6 months depending on scope, data, and compliance needs.",
      },
    ],
  },
};
