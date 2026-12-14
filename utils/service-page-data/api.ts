import { TECH_STACK_ICONS } from "../icons-svg";
import { Service } from "../types";

export const API_DEVELOPMENT: Service = {
  metadata: {
    title: "Custom API Development & Integration Services",
    description:
      "Design, build, and scale custom APIs with Shuru's expert API development services for seamless system interoperability.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "API Development &<br />Integration",
    subtitle:
      "Fast, secure, and scalable API solutions tailored to your architecture.",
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
    title: "Interoperability Engineered",
    body: "Leverage our API development services to accelerate product development and eliminate technical silos. We engineer APIs for performance, reliability, and real-world usability tailored to your business needs.",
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
        label: "Custom API Development",
        description:
          "Delivering secure, scalable, and high-performance APIs that streamline operations, enable integrations, and drive digital transformation.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-columns3-cog-icon lucide-columns-3-cog"><path d="M10.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.5"/><path d="m14.3 19.6 1-.4"/><path d="M15 3v7.5"/><path d="m15.2 16.9-.9-.3"/><path d="m16.6 21.7.3-.9"/><path d="m16.8 15.3-.4-1"/><path d="m19.1 15.2.3-.9"/><path d="m19.6 21.7-.4-1"/><path d="m20.7 16.8 1-.4"/><path d="m21.7 19.4-.9-.3"/><path d="M9 3v18"/><circle cx="18" cy="18" r="3"/></svg>`,
      },
      {
        label: "Third-Party Integrations",
        description:
          "Connect your systems with third-party tools like CRMs, ERPs, and payment gateways, ensuring seamless data exchange and faster workflows.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cable-icon lucide-cable"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`,
      },
      {
        label: "API Management",
        description:
          "Manage traffic, enable rate limiting, enforce authentication, and ensure consistent performance, powering secure access to your APIs.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-split-icon lucide-split"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/></svg>`,
      },
      {
        label: "API Authentication",
        description:
          "Implement OAuth2, JWT, and encryption standards to safeguard your APIs, control access, and protect sensitive data.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe-lock-icon lucide-globe-lock"><path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13"/><path d="M2 12h8.5"/><path d="M20 6V4a2 2 0 1 0-4 0v2"/><rect width="8" height="5" x="14" y="6" rx="1"/></svg>`,
      },
      {
        label: "API Testing & Validation",
        description:
          "Ensure your APIs perform flawlessly, covering unit tests, integration tests, and stress tests with continuous monitoring for reliability.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-off-icon lucide-bug-off"><path d="M12 20v-8"/><path d="M14.12 3.88 16 2"/><path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2"/><path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3"/><path d="m2 2 20 20"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-3.34"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M6 13H2"/><path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13"/></svg>`,
      },
      {
        label: "API Documentation",
        description:
          "Get developer-friendly API documentation, helping teams integrate faster with sample code, test environments, and detailed specs.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-check-icon lucide-book-check"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m9 9.5 2 2 4-4"/></svg>`,
      },
    ],
  },
  // C4
  data_points: {
    // heading
    title: "Build APIs That Power Your Future",
    // the middle text
    subtitle: "Connect the dots between your apps, data, and users with APIs",
    // body
    desc: "We specialize in developing custom APIs that securely expose data, enable platform interoperability, and create new opportunities for innovation within your digital products.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "52% Accelerated Innovation",
        fill_value: "52%",
      },
      {
        text: "60% Less Manual Work",
        fill_value: "60%",
      },
      {
        text: "80% Secured Interactions",
        fill_value: "80%",
      },
    ],
    // ignore img
    img: "/images/api.jpg",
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
      "Explore how our scalable solutions have helped companies innovate, build, and grow faster.",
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
        title: "Faster Launch",
        subtitle: "Accelerate innovation and shorten development cycles.",
      },
      {
        title: "Smooth Integration",
        subtitle: "Unify platforms, reduce silos, boost productivity.",
      },
      {
        title: "Scalable Flexibility",
        subtitle: "Support growth with modular API architecture.",
      },
      {
        title: "Secure Access",
        subtitle: "Protect data with robust authentication controls.",
      },
      {
        title: "Process Automation",
        subtitle: "Eliminate manual work and streamline operations.",
      },
      {
        title: "Competitive Edge",
        subtitle: "Drive innovation and stay ahead of competition.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    // the left side heading is title
    title: "Custom API Development For Diverse Industry Use Cases",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "Our API development services are designed to turn your business logic into scalable, secure, and high-performance endpoints across all industries.",
    cards: [
      // in each card title, only change the title
      // we dont need subtext, leave it as it is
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
    grid_title: "Our Expertise in API Tech Stack",
    // skip stack data changes as it's going to be same as current website
    stack_data: [
      {
        name: "API Frameworks",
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
            iconSvg: TECH_STACK_ICONS.laravel,
            title: "Laravel",
          },
          {
            iconSvg: TECH_STACK_ICONS.flask,
            title: "Flask",
          },
          {
            iconSvg: TECH_STACK_ICONS.ror,
            title: "Ruby on Rails",
          },
        ],
      },
      {
        name: "Specs & Protocols",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.open_api,
            title: "OpenAPI",
          },
          {
            iconSvg: TECH_STACK_ICONS.swagger,
            title: "Swagger",
          },
          {
            iconSvg: TECH_STACK_ICONS.graphql,
            title: "GraphQL",
          },
          {
            iconSvg: TECH_STACK_ICONS.json,
            title: "JSON",
          },
          {
            iconSvg: TECH_STACK_ICONS.yaml,
            title: "YAML",
          },
        ],
      },
      {
        name: "Auth / Gateways",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.okta,
            title: "Okta",
          },
          {
            iconSvg: TECH_STACK_ICONS.firebase,
            title: "Firebase",
          },
          {
            iconSvg: TECH_STACK_ICONS.cloudflare,
            title: "Cloudflare",
          },
          {
            iconSvg: TECH_STACK_ICONS.vault,
            title: "HashiCorp Vault",
          },
          {
            iconSvg: TECH_STACK_ICONS.envoy,
            title: "Envoy",
          },
        ],
      },
      {
        name: "Testing & Automation",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.postman,
            title: "Postman",
          },
          {
            iconSvg: TECH_STACK_ICONS.insomnia,
            title: "Insomnia",
          },
          {
            iconSvg: TECH_STACK_ICONS.cypress,
            title: "Cypress",
          },
          {
            iconSvg: TECH_STACK_ICONS.junit,
            title: "JUnit",
          },
          {
            iconSvg: TECH_STACK_ICONS.karate_labs,
            title: "Karate Labs",
          },
        ],
      },
    ],
  },
  // C10
  our_approach: {
    // make changes if this agile section will change for every other page
    // title in center
    title: "Our Approach to API Development & Integration",
    // add subtitle only if necessary, otherwise leave as it is
    subtitle: "",
    cards: [
      // header in each entry refers to card title and body is description
      // do not edit iconSvg
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-binoculars-icon lucide-binoculars"><path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/></svg>`,
        title: "Discovery & Design",
        id: 1,
        subtext:
          "We start by understanding how your systems, data, and users need to interact. Our team also assesses your technical requirements and potential challenges.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code-xml-icon lucide-code-xml"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>`,
        title: "Custom API Development",
        id: 2,
        subtext:
          "Our team then uses tools like REST, GraphQL, gRPC, and others, depending on your needs, to build custom APIs that offer high functionality, reliability, and scalability.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cable-icon lucide-cable"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`,
        title: "Seamless Integration",
        id: 3,
        subtext:
          "We also specialize in integrating your systems with CRMs, ERPs, payment gateways, cloud services, legacy systems, and SaaS platforms as per your needs.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-off-icon lucide-bug-off"><path d="M12 20v-8"/><path d="M14.12 3.88 16 2"/><path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2"/><path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3"/><path d="m2 2 20 20"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-3.34"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M6 13H2"/><path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13"/></svg>`,
        title: "Testing & Monitoring",
        id: 4,
        subtext:
          "Every API undergoes unit, functional, and performance testing, ensuring it performs reliably across edge cases after launch without any downtime.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake-icon lucide-handshake"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
        title: "Post-Launch Support",
        id: 5,
        subtext:
          "We offer ongoing support, performance tuning, feature enhancements, and API lifecycle management (deprecation, upgrades, and transition) after launch.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // if same for all pages, do not make changes, otherise change only title, desc and list
    // do not edit img
    title: "Why Choose Shuru as your Custom API Development Company?",
    desc: "Shuru is a leading custom API development company that builds high-end APIs to automate your workflows, connect seamlessly, share securely, and empower teams to build and scale faster. When you hire us, you hire a team of highly skilled developers hand-picked by our founders who act like your own, supporting your vision with their skills.",
    img: "/images/why-shuru-services.jpg",
    // this list will be rendered with a tick sign at the end, 4 items max
    // will work with more but might look out of place with image not being tall enough
    list: [
      "Top 1% Technical Talent",
      "Founder-Led Expertise",
      "Flexible Hiring Models",
      "Rigorous Team Curation",
    ],
  },

  // C13
  join_us: {
    // only edit text
    title: "Explore the Right API Strategy for Your Business.",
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
        q: "What does an API development and integration services company do?",
        a: "An API development and integration services company designs, builds, and manages APIs that enable reliable communication between systems, applications, and services. This includes API architecture, development, integration, security, and lifecycle management.",
      },
      {
        q: "When should a company build custom APIs instead of using existing ones?",
        a: "Custom APIs are recommended when existing APIs do not meet performance, security, scalability, or workflow needs, or when working with proprietary systems and unique business logic.",
      },
      {
        q: "What types of APIs do you build REST GraphQL gRPC or webhooks?",
        a: "We build REST, GraphQL, gRPC, and event driven APIs including webhooks, based on system architecture, performance requirements, and use cases.",
      },
      {
        q: "Can you refactor or optimize existing APIs?",
        a: "Yes. We refactor and optimize APIs to improve performance, scalability, security, documentation quality, and maintainability while preserving backward compatibility.",
      },
      {
        q: "Do you build internal partner and public APIs?",
        a: "Yes. We build internal APIs for system integration, partner APIs for controlled external access, and public APIs designed for third party developers and platforms.",
      },
      {
        q: "Can you integrate third party APIs and SaaS platforms?",
        a: "Yes. We integrate third party APIs and SaaS platforms such as payment gateways, CRMs, analytics tools, and cloud services into existing systems.",
      },
      {
        q: "How much do API development and integration services cost?",
        a: "Costs vary based on API complexity, number of integrations, security requirements, and scale. Engagements range from small integrations to enterprise grade API platforms.",
      },
      {
        q: "How do you ensure long term maintainability of APIs?",
        a: "We ensure maintainability through clean architecture, API versioning, clear documentation, automated testing, monitoring, and adherence to API design best practices.",
      },
      {
        q: "Why outsource API development and integration to Shuru instead of building in house?",
        a: "Outsourcing to Shuru provides specialized API expertise, proven design patterns, and faster delivery without long hiring cycles. This reduces risk, cost, and time to production.",
      },
    ],
  },
};
