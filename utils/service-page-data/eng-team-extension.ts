import { Service } from "../types";

export const ENGINEERING_TEAM_EXTENSION: Service = {
  metadata: {
    title: "Engineering Team Extension Services",
    description:
      "Hire top developers and engineers on demand. Scale your development team effortlessly to bridge tech talent, innovate, and launch faster.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "Engineering Team <br />Extension",
    subtitle: "On-demand teams built around your product, stack, and timeline.",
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
    title: "Hire Vetted Elite Engineers",
    body: "Need to roll out new features faster or speed up your development timeline? We will match you with elite engineers ready to join your team when and how you need them.",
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
        label: "Staff Augmentation Solutions",
        description:
          "Access pre-vetted developers who integrate seamlessly into your workflows, boosting velocity without the overhead of full-time hiring.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users-round-icon lucide-users-round"><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>`,
      },
      {
        label: "Technology Pods Solutions",
        description:
          "Ideal for fast-moving projects or scaling delivery, our software team extension model ensures end-to-end ownership, speed, and flexibility.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package-icon lucide-package"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/></svg>`,
      },
      {
        label: "Dedicated Development Teams",
        description:
          "Scale confidently with dedicated development teams that function as an extension of your in-house engineering.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-blocks-icon lucide-blocks"><path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/></svg>`,
      },
      {
        label: "QA & Testing Team Extension",
        description:
          "From manual to automated testing, our specialists ensure every release is stable and secure, without slowing down your development cycles.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-off-icon lucide-bug-off"><path d="M12 20v-8"/><path d="M14.12 3.88 16 2"/><path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2"/><path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3"/><path d="m2 2 20 20"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-3.34"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M6 13H2"/><path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13"/></svg>`,
      },
      {
        label: "Full-Stack Engineering Support",
        description:
          "Accelerate delivery with full-stack engineering support tailored to your tech stack with frontend polish to backend scalability.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code-xml-icon lucide-code-xml"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>`,
      },
      {
        label: "Frontend & UI Engineering Support",
        description:
          "Our frontend engineers specialize in responsive design and performance optimization, ready to integrate via our software team extension model.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-ruler-icon lucide-pencil-ruler"><path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>`,
      },
      {
        label: "API Development Support Services",
        description:
          "Our API developers bring expertise in cloud integrations and data security, delivered through flexible team extension services.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-unplug-icon lucide-unplug"><path d="m19 5 3-3"/><path d="m2 22 3-3"/><path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="M7.5 13.5 10 11"/><path d="M10.5 16.5 13 14"/><path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"/></svg>`,
      },
      {
        label: "Expert IT Outsourcing Services",
        description:
          "We provide end-to-end tech talent, from infrastructure to development, so you can focus on business growth while we handle the delivery.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake-icon lucide-handshake"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
      },
      {
        label: "Hire Software Developers & Experts",
        description:
          "We match you with vetted talent across stacks and time zones, ready to join your team and contribute from day one with zero onboarding friction.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase-business-icon lucide-briefcase-business"><path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>`,
      },
    ],
  },
  // C4
  // no data points section in this page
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
      "Explore how we have helped businesses turn their challenges into success stories.",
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
        title: "Cost-Effective",
        subtitle:
          "Save up to 60% on the cost of in-house tech teams by utilizing our staff augmentation solutions.",
      },
      {
        title: "Top 1% Talent",
        subtitle:
          "Access the top 1% of tech talent and leverage their expertise to build high-end products and bring in new innovations.",
      },
      {
        title: "Focus On Strategy",
        subtitle:
          "Outsource development activities to quality remote teams like us so you can focus on strategic business operations.",
      },
      {
        title: "Flexibility & Scalability",
        subtitle:
          "Scale your team up or down depending on your project needs with our flexible engagement models.",
      },
      {
        title: "Latest Tech Advantage",
        subtitle:
          "Leverage the expertise of our developers in the latest technologies to build sophisticated products and features.",
      },
      {
        title: "Faster Time-To-Market",
        subtitle:
          "Accelerate your project development cycle to deliver products or introduce new features more quickly, capturing market opportunities.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    title: "<center>We have Got Answers to Your Challenges</center>",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "",
    cards: [
      // in each card title, only change the title and subtext
      {
        title: "Do you need to scale your team quickly?",
        image: "/images/logistics-1.jpg",
        id: 1,
        subtext:
          "Our development team extension will provide certified developers without hiring hassles.",
      },
      {
        title: "Struggling to meet your development deadlines?",
        image: "/images/retail-1.jpg",
        id: 2,
        subtext:
          "We have vetted developers who quickly adapt to your team, bring in new perspectives, and deliver results.",
      },
      {
        title: "Do you need to introduce new features faster?",
        image: "/images/fintech-1.jpg",
        id: 3,
        subtext:
          "Our engineering team extension offers experienced developers to help you upgrade and add new features faster.",
      },
      {
        title: "Do you need to launch your app quickly?",
        image: "/images/healthcare-1.jpg",
        id: 4,
        subtext:
          "Hire a dedicated development team to build a custom app from scratch, tailored to your business goals and market demands.",
      },
      {
        title: "Missing a critical tech expert on your team?",
        image: "/images/insurance-1.jpg",
        id: 5,
        subtext:
          "At Shuru, we have core tech experts having experience in frontend, backend, UX, UI, cloud, and database tech stack.",
      },
      {
        title: "Is finding and hiring talent stressful?",
        image: "/images/insurance-1.jpg",
        id: 6,
        subtext:
          "We have experienced developers, engineers, and tech experts who have worked on complex projects.",
      },
    ],
  },
  // C9
  // tech stack removed
  our_approach: {
    // title in center
    title: "Our Process of Team Integration",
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
          "We set up an introduction call and follow-up meetings to understand your requirements and challenges.",
      },
      {
        id: 1,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-binoculars-icon lucide-binoculars"><path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/></svg>`,
        title: "Candidate Screening",
        subtext:
          "The next step is to find the right candidates from our talent pool who fit your project needs and business model.",
      },
      {
        id: 2,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-laptop-icon lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>`,
        title: "Onboarding",
        subtext:
          "We shortlist candidates for you to assess their skills, expertise, and experience, and choose the one that fits your needs.",
      },
      {
        id: 3,
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code-xml-icon lucide-code-xml"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>`,
        title: "Management",
        subtext:
          "Our team quickly onboards the developers to your team and continuously monitors them throughout the project lifecycle.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // do not edit img
    title: "Why Choose Shuru for Software Team Extension?",
    desc: "Take a flexible approach to growth that keeps you in control. Technical hiring bottlenecks shouldn’t slow down your project needs or hamper your vision. Build the business you aspire to with an engineering team that acts and feels like your own. At Shuru, our founders handpick developers who don’t just match your job roles but also the tech and business skills your project needs. So you can scale and succeed without worrying about the costs or finding quality developers.",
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
  fixed_grid: {
    title: "Our Flexible Engagement Models",
    subtitle: "",
    cards: [
      {
        header: "Hire Developers",
        body: "Hire developers qualified, skilled, and vetted for their technical expertise and business acumen, who integrate into your teams swiftly",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users-icon lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>`,
      },
      {
        header: "Dedicated Development Teams",
        body: "Get your dedicated development teams that acts like your own to build an app, a software, or scale your tech product.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code-xml-icon lucide-code-xml"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>`,
      },
      {
        header: "Consulting CTO & CPO",
        body: "Turn your ideas into viable and market-fit digital products with expert guidance from our technical specialists, founders, and CTO.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-headset-icon lucide-headset"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>`,
      },
    ],
  },

  // C13
  join_us: {
    // only edit text
    title: "Want high-performance engineers without the hiring hassle?",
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
        q: "What is an engineering team extension?",
        a: "Engineering team extension is a model where dedicated engineers join your existing team and work under your processes, tools, and direction to help achieve project milestones. Shuru provides access to top tier engineers aligned with your technical needs and work culture.",
      },
      {
        q: "How is team extension different from staff augmentation or outsourcing?",
        a: "Team extension is a long term engagement where engineers become part of your core team. Staff augmentation is typically short term and on demand. Outsourcing involves handing over full project ownership to an external team with limited internal control.",
      },
      {
        q: "Who should use engineering team extension services?",
        a: "These services are ideal for startups, SMBs, and enterprises that need to scale quickly, fill skill gaps, or accelerate delivery without spending time and resources on hiring.",
      },
      {
        q: "Can team extension help scale engineering teams quickly?",
        a: "Yes. Team extension enables rapid scaling by adding experienced engineers who can onboard quickly, adapt to your workflow, and start delivering value with minimal ramp up time.",
      },
      {
        q: "What roles can be added through the engineering team extension?",
        a: "You can add AI engineers, data scientists, project managers, tech leads, UX UI designers, frontend and backend developers, QA engineers, consultants, and more based on your requirements.",
      },
      {
        q: "Can we scale the team up or down as needed?",
        a: "Yes. Engineering team extension offers flexibility to scale resources up or down based on project needs without long term overhead or hiring risk.",
      },
      {
        q: "How do you select and vet engineers for team extension?",
        a: "We follow a rigorous vetting process including technical interviews, founder and CTO reviews, practical assignments, and credibility checks to ensure strong skill fit and reliability.",
      },
      {
        q: "Who manages the extended team us or you?",
        a: "You manage the extended team directly. We focus on staffing, onboarding support, and ensuring the right talent fit for your project.",
      },
      {
        q: "How do you handle performance management and accountability?",
        a: "We track performance using regular feedback, KPIs, and review cycles while working closely with you to resolve issues and maintain accountability. Our founders stay actively involved from day one.",
      },
    ],
  },
};
