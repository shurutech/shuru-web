import { TECH_STACK_ICONS } from "../icons-svg";
import { Service } from "../types";

export const PRODCUCT_ENGINEERING: Service = {
  metadata: {
    title: "Product Engineering Services Company",
    description:
      "Build secure and scalable products with our expert product engineering services that turns great ideas into high-impact products.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "Product Engineering Services",
    subtitle:
      "Full-cycle product engineering that blends innovation with execution.",
    cta: {
      route: "/contact-us",
      text: "Book a meeting",
    },
    bg: {
      type: "img",
      text: "/images/about-3.jpg",
    },
  }, // C2
  service_description: {
    // title on the left
    // body on the right
    // subtitle is the small text above title if needed otherwise leave empty
    // do not change bgType
    title: "Engineering Vision Into Reality",
    body: "We are a product engineering services company that excels in resilient, scalable, and future-proof products. The products we build drive your business growth, delight users, and adapt to evolving market needs.",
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
        label: "Product Development Services",
        description:
          "Our product engineering services are dedicated to building custom apps and software products.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-panel-left-icon lucide-layout-panel-left"><rect width="7" height="18" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/></svg>`,
      },
      {
        label: "Product Engineering Consulting",
        description:
          "We guide you to choose the best tech stack, product architecture, and modernization options.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text-icon lucide-message-square-text"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg>`,
      },
      {
        label: "Mobile Product Development",
        description:
          "Build apps with rich features, secure infrastructure, and high functionality tailored to your business needs.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone-icon lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
      },
      {
        label: "Product Modernization Services",
        description:
          "Employ new-age technologies to re-engineer your product architecture, UX/UI, and database.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevrons-left-right-ellipsis-icon lucide-chevrons-left-right-ellipsis"><path d="M12 12h.01"/><path d="M16 12h.01"/><path d="m17 7 5 5-5 5"/><path d="m7 7-5 5 5 5"/><path d="M8 12h.01"/></svg>`,
      },
      {
        label: "End-to-End Product Testing Services",
        description:
          "We ensure that every release is reliable, secure, and ready for real-world conditions.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-off-icon lucide-bug-off"><path d="M12 20v-8"/><path d="M14.12 3.88 16 2"/><path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2"/><path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3"/><path d="m2 2 20 20"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-3.34"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M6 13H2"/><path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13"/></svg>`,
      },
      {
        label: "Product Maintenance & Support",
        description:
          "Keep your product performing, improving, and evolving long after go-live.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake-icon lucide-handshake"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
      },
    ],
  },
  // C4
  data_points: {
    // heading
    title: "Build Products that Perform, Scale, and Inspire",
    // the middle text
    subtitle:
      "Design, build, and scale digital products that deliver real business impact from day one",
    // body
    desc: "Our full-cycle product engineering, design thinking, and technical excellence accelerate innovation in your business.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "40% Faster time-to-market",
        fill_value: "40%",
      },
      {
        text: "50% Improved customer experience",
        fill_value: "50%",
      },
      {
        text: "35% Development cost reduction",
        fill_value: "35%",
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
      "Our software product engineering services company boasts the top 1% of engineers and developers who use scalable architecture, modern tech stacks, and DevOps best practices to build robust products.",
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
        subtitle: "Agile cycles speed up market readiness.",
      },
      {
        title: "Lower Overhead",
        subtitle: "End-to-end support reduces development burden.",
      },
      {
        title: "Seamless Scaling",
        subtitle: "Cloud-native design grows with demand.",
      },
      {
        title: "Smart Strategy",
        subtitle: "Balanced sprints align tech and market.",
      },
      {
        title: "Secure Build",
        subtitle: "Compliance ensures safety and reliability.",
      },
      {
        title: "Ongoing Support",
        subtitle: "Post-launch growth through continuous improvement.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    title: "Our Expertise in Product Engineering Across Diverse Industries",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "With a product-first mindset and engineering rigor at our core, we help companies across diverse industries craft digital experiences that create real value for users and sustainable success for businesses.",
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
    grid_title: "Tech Stack to Build, Modernize & Scale Digital Products",
    // skip stack data changes as it's going to be same as current website
    stack_data: [
      {
        name: "Mobile & Cross Platform",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.android,
            title: "Android",
          },
          {
            iconSvg: TECH_STACK_ICONS.flutter,
            title: "Flutter",
          },
          {
            iconSvg: TECH_STACK_ICONS.react,
            title: "React Native",
          },
          {
            iconSvg: TECH_STACK_ICONS.kotlin,
            title: "Kotlin Multiplatform",
          },
          {
            iconSvg: TECH_STACK_ICONS.swift,
            title: "Swift/SwiftUI",
          },
        ],
      },
      {
        name: `Front-End Web Development`,
        data: [
          {
            iconSvg: TECH_STACK_ICONS.react,
            title: "React",
          },
          {
            iconSvg: TECH_STACK_ICONS.next,
            title: "Next.js",
          },
          {
            iconSvg: TECH_STACK_ICONS.angular,
            title: "Angular",
          },
          {
            iconSvg: TECH_STACK_ICONS.tailwind,
            title: "Tailwind CSS",
          },
          {
            iconSvg: TECH_STACK_ICONS.solid,
            title: "SolidStart",
          },
        ],
      },
      {
        name: "Back-End and APIs",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.fast_api,
            title: "FastAPI",
          },
          {
            iconSvg: TECH_STACK_ICONS.nest,
            title: "NestJS",
          },
          {
            iconSvg: TECH_STACK_ICONS.node,
            title: "NodeJS",
          },
          {
            iconSvg: TECH_STACK_ICONS.go,
            title: "Go Fiber",
          },
          {
            iconSvg: TECH_STACK_ICONS.ruby,
            title: "Ruby",
          },
        ],
      },
      {
        name: "Containerization & Orchestration",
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
            iconSvg: TECH_STACK_ICONS.red_hat_openshift,
            title: "Red Hat OpenShift",
          },
          {
            iconSvg: TECH_STACK_ICONS.podman,
            title: "Podman",
          },
          {
            iconSvg: TECH_STACK_ICONS.rancher,
            title: "Rancher",
          },
        ],
      },
    ],
  },
  // C10
  our_approach: {
    // make changes if this agile section will change for every other page
    // title in center
    title: "Our Approach to Product Engineering",
    // add subtitle only if necessary, otherwise leave as it is
    subtitle: "",
    cards: [
      // header in each entry refers to card title and body is description
      // do not edit iconSvg
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"
viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-
linecap="round" stroke-linejoin="round" class="lucide lucide-chart-spline-icon lucide-
chart-spline"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4
3 2.5 0 4.5-5 5-7"/></svg>`,
        title: "Gather Requirements",
        id: 1,
        subtext:
          "Our team schedules initial meetings where we understand your business goals and product idea. Then our founders bring together a team of engineers, developers, designers, and QA experts as per your needs.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hammer-icon lucide-hammer"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></svg>`,
        title: "Develop Product",
        id: 2,
        subtext:
          "The designer starts creating the prototype of the product, which, after your approval, goes to the development phase. Then the developers start building the product and you can track progress milestones.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-off-icon lucide-bug-off"><path d="M12 20v-8"/><path d="M14.12 3.88 16 2"/><path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2"/><path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3"/><path d="m2 2 20 20"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-3.34"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M6 13H2"/><path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13"/></svg>`,
        title: "QA & Testing",
        id: 3,
        subtext:
          "In the next stage, we assign QA specialists to test the product for bugs, errors, and other inefficiencies. Our rigorous testing and monitoring process ensures your app is always up and running.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
        title: "Deployment",
        id: 4,
        subtext:
          "Our deployment process is structured, secure, and built for scale, for fast, stable rollouts. We apply the best DevOps practices to make the transition from code to production effortless.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"
viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-
linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-
cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71
10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
        title: "Maintenance & Support",
        id: 5,
        subtext:
          "We seamlessly integrate the AI solution into your existing environment and oversee a smooth, secure deployment for immediate operational impact.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // if same for all pages, do not make changes, otherise change only title, desc and list
    // do not edit img
    title: "Why Choose Shuru as Your Product Engineering Services Company?",
    desc: "We are a product engineering services company that doesn’t just write code. We own the accountability from product ideation to prototyping, development, and deployment, till you get what you expected. Shuru is led by founders who handpick your team, focusing not just on job roles but also on expertise, experience, and work ethic, so you get a tech team that works like your own.",
    img: "/images/why-shuru-services.jpg",
    // this list will be rendered with a tick sign at the end, 4 items max
    // will work with more but might look out of place with image not being tall enough
    list: [
      "Top 1% Technical Talent",
      "Secure & Scalable Design",
      "Flexible Hiring Models",
      "Founder-Curated Teams",
    ],
  },

  // C13
  join_us: {
    // only edit text
    title: "Ready to build high-end digital products and scale faster?",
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
        q: "What does a product engineering services company do?",
        a: "A product engineering services company builds, deploys, and scales digital products. This includes product ideation and validation, roadmap creation, architecture design, development, testing, deployment, and ongoing support and maintenance.",
      },
      {
        q: "What is product engineering vs software development?",
        a: "Product engineering covers the full product lifecycle from ideation and design to development, performance monitoring, and maintenance. Software development focuses mainly on building and delivering the application code.",
      },
      {
        q: "What types of products can you help build SaaS mobile platforms or APIs?",
        a: "We build SaaS products, mobile applications, web applications, AI powered apps, cloud native systems, developer platforms, APIs, and other digital products for B2B and B2C businesses.",
      },
      {
        q: "Can you modernize or re engineer an existing product?",
        a: "Yes. We modernize legacy or underperforming products by improving architecture, performance, scalability, security, and user experience, including cloud migration and technology upgrades.",
      },
      {
        q: "Do you provide post launch support and maintenance?",
        a: "Yes. We offer post launch support such as monitoring, performance optimization, bug fixes, feature enhancements, and long term maintenance to ensure stability and growth.",
      },
      {
        q: "How do you collaborate with internal product and business teams?",
        a: "We work as an extension of your team using Agile practices, shared tools, regular check ins, and clear communication with product, engineering, and business stakeholders.",
      },
      {
        q: "How do you manage scope changes and evolving requirements?",
        a: "We manage change through Agile delivery, backlog prioritization, impact analysis, and transparent communication to adapt quickly while controlling timelines and costs.",
      },
      {
        q: "How much do product engineering services cost?",
        a: "Costs depend on product complexity, team size, timeline, and engagement model. Projects typically range from tens of thousands of dollars for MVPs to larger investments for full scale products.",
      },
      {
        q: "What industries do you specialize in?",
        a: "We work across SaaS, fintech, healthcare, ecommerce, logistics, education, and enterprise technology, tailoring product engineering best practices to each industry.",
      },
    ],
  },
};
