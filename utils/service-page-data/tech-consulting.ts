import { Service } from "../types";

export const TECH_CONSULTING: Service = {
  metadata: {
    title: "Technology Consulting Services Company",
    description:
      "Our technology consulting services brings COO and CTO insights on product, technology, and business to align your strategies with goals.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "Tech Consulting Services",
    subtitle:
      "We help you choose the right path, stack, and strategy for success.",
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
    title: "Strategic Tech Guidance That Moves You Forward",
    body: "Transition from chaos to technical clarity. Shuru offers technology consulting services for businesses looking for a smooth digital transformation. We act as a catalyst, helping you ideate, develop, and launch scalable and future-ready applications.",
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
        label: "IT Consulting Services",
        description:
          "Our tech consulting services help businesses declutter technology to streamline and automate IT infrastructure, applications, and data.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-headset-icon lucide-headset"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>`,
      },
      {
        label: "Digital Transformation",
        description:
          "Get our technology consulting services to rethink processes, digitize operations, and build a culture of continuous innovation.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lightbulb-icon lucide-lightbulb"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
      },
      {
        label: "Cloud Consulting",
        description:
          "Our Cloud Consulting Services help you make smart decisions about cloud adoption, migration, and optimization for cost efficiency and business agility.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
      },
      {
        label: "Software Consulting",
        description:
          "From System design and technical architecture to microservices, API-first architecture, and CI/CD pipeline integration, we do it all.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
      },
      {
        label: "Enterprise IT Consulting",
        description:
          "Our Enterprise IT Consulting services provide the strategic insight and operational support to align IT environments with business goals.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building2-icon lucide-building-2"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>`,
      },
    ],
  },
  // C4
  data_points: {
    title: "Results Our Tech Consultancy Services Have Brought",
    // the middle text
    subtitle: "Bridging the gap between business and IT.",
    // body
    desc: "Our technology consulting services have helped businesses reduce scaling bottlenecks, boost ROI, improve efficiency, adopt smart automation, optimize operations, increase operational accuracy, reduce time-to-market, and cut costs significantly.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "35% Operational Cost Reduction",
        fill_value: "35%",
      },
      {
        text: "40% Faster Time-To-Market",
        fill_value: "40%",
      },
      {
        text: "30% Revenue Increase",
        fill_value: "30%",
      },
    ],
    // ignore img
    img: "",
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
    // any change in data which is acutal portfolio needs to be checked as images need to be in a fixed manner
    title: "Our Portfolio",
    subtitle:
      "Explore how we have successfully delivered projects spanning AI & automation, data engineering, cloud, DevOps, and custom software development for businesses to smoothly adapt to digital transformation.",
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
        title: "Get Core Expertise",
        subtitle:
          "We have software engineers, developers, UX/UI designers, AI experts, cybersecurity consultants, and more, who will help you navigate your business challenges.",
      },
      {
        title: "Save Time & Costs",
        subtitle:
          "Stop wasting time hiring individual tech stack experts. Access our top 1% talent to fill the tech gap in your project faster and innovate rapidly.",
      },
      {
        title: "Take Better Decisions",
        subtitle:
          "Leverage the expertise of our CTO, COO, and other tech experts to turn your business visions into value and make decisions confidently.",
      },
      {
        title: "Mitigate Risks",
        subtitle:
          "Identify and address potential risks before they impact your operations and prevent system failures, while also equipping yourself with a robust response plan.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    title: "Tech Consultancy Expertise Across Various Industries",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "We cut through the noise to help you focus on what matters. Whether you are struggling with tool sprawl, integration issues, or scaling bottlenecks, we provide crystal-clear consulting that simplifies your path to performance.",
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
  // no need for tech stack section
  // C10
  // no need for our approach section
  // c11
  why_choose_us: {
    // do not edit img
    title: "Why Choose Shuru as Your Tech Consulting Company?",
    desc: "Shuru is a technology consulting company that helps businesses achieve their tech and product goals through strategic consulting, full-cycle product development, and curated staff augmentation. Led by founders who have been part of tech teams in ruptured companies like Snapdeal, Microsoft, Gojek, and Flipkart, they are committed to bringing the same critical thinking, expertise, and quality results to you.",
    img: "/images/why-shuru-services.jpg",
    // this list will be rendered with a tick sign at the end, 4 items max
    // will work with more but might look out of place with image not being tall enought
    list: [
      "Top 1% Technical Talent",
      "Founder-Led Expertise",
      "Flexible Hiring Models",
      "AI-Native Delivery",
    ],
  },

  // C13
  join_us: {
    // only edit text
    title: "Ready to take control of your business with the right technology?",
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
        q: "What does a technology consulting company do?",
        a: "A technology consulting company helps organizations define clear objectives, product vision, and business strategies. It provides guidance across strategy, development planning, roadmaps, architecture, and technology selection to align business and technology decisions.",
      },
      {
        q: "When should a company engage a technology consultant?",
        a: "Companies should engage technology consultants during digital transformation, AI adoption, complex technical challenges, or risk management situations, especially when decision making around technology becomes unclear.",
      },
      {
        q: "How does technology consulting support digital transformation?",
        a: "Technology consulting evaluates current systems, identifies transformation challenges, and defines a clear roadmap to manage risk, optimize resources, ensure security, and deliver long term business value.",
      },
      {
        q: "Do you create technology roadmaps and architecture blueprints?",
        a: "Yes. We create tailored technology roadmaps and architecture blueprints outlining target systems, milestones, dependencies, and investment priorities.",
      },
      {
        q: "Can you help select tools platforms and vendors?",
        a: "Yes. We evaluate and recommend tools, platforms, and vendors based on technical fit, scalability, cost efficiency, and alignment with business goals.",
      },
      {
        q: "Do you support implementation after the consulting phase?",
        a: "Yes. Our engineers and developers support implementation of recommended solutions to ensure strategies translate into real outcomes.",
      },
      {
        q: "Do you advise on cloud data AI and cybersecurity initiatives?",
        a: "Yes. We advise on cloud, data, AI, cybersecurity, and other emerging technologies to improve agility, resilience, and long term sustainability.",
      },
      {
        q: "How do you evaluate and recommend emerging technologies?",
        a: "We assess emerging technologies based on maturity, business value, risk, integration effort, and long term viability before making recommendations.",
      },
      {
        q: "What is your technology consulting process?",
        a: "Our process includes discovery, current state assessment, strategy and roadmap definition, architecture design, and execution planning through close stakeholder collaboration.",
      },
      {
        q: "How do you ensure recommendations are practical and actionable?",
        a: "We prioritize initiatives with clear timelines, cost estimates, and implementation steps to ensure recommendations can be executed with available resources.",
      },
      {
        q: "Why outsource technology consulting to Shuru instead of building in house expertise?",
        a: "Outsourcing to Shuru provides direct access to experienced COO and CTO leadership, cross industry expertise, and knowledge of emerging technologies while reducing cost, risk, and time to value.",
      },
    ],
  },
};
