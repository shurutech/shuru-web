import { Service } from "../types";
import { PROBLEMS_ICONS } from "../icons-svg";
import {
  BadgeCheck,
  Target,
  Puzzle,
  Zap,
  TrendingDown,
  Shield,
} from "lucide-react";

export const HIRE_SENIOR_ENGINEERS: Service = {
  metadata: {
    title: "Hire Senior Engineers On Demand | Pre-Vetted Talent for Startups",
    description:
      "Hire senior engineers for startups on demand to scale faster. Reduce hiring time, cut costs, and build high-quality products with experienced engineers.",
  },

  landing: {
    title: "Hire Senior Engineers On Demand for High-Growth Startups",
    subtitle:
      "Hire senior engineers instantly and eliminate hiring delays. Get pre-vetted experts who deliver from day one. Scale faster, ship quicker, and drive real product outcomes with senior engineers who take ownership immediately. We provide on-demand engineers for startups who need speed, ownership, and execution without compromise.",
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
    title: "Scale Faster with Senior Engineering Talent On Demand",
    subtitle: "",
    desc: "High-growth startups can't afford slow hiring cycles or junior mistakes. When you hire senior engineers on demand, you unlock immediate execution power, reduce time-to-market, and maintain product quality without long-term hiring risk. Whether you need to scale your engineering team quickly or fill critical gaps, on-demand talent gives you flexibility and speed. This model acts as an engineering talent on demand platform, helping startups adopt engineering staff augmentation strategies without long-term hiring risk.",
    bars: [
      {
        text: "80% faster hiring compared to traditional recruitment",
        fill_value: "80%",
      },
      {
        text: "40% reduction in hiring overhead costs",
        fill_value: "40%",
      },
      {
        text: "55% more productivity with pre-vetted senior developers",
        fill_value: "55%",
      },
    ],
    img: "",
  },

  service_section: {
    title: "Hire Senior Engineers On Demand",
    data: [
      {
        label: "Backend Engineering",
        description:
          "Hire senior backend engineers who design and build scalable, high-performance systems. From microservices architecture and REST/GraphQL APIs to database optimization and distributed systems, our engineers ensure your backend can handle rapid growth without breaking.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
      },
      {
        label: "Frontend Engineering",
        description:
          "Hire remote senior developers who craft fast, responsive, and intuitive user experiences. Experts in React, Vue, and modern frontend ecosystems, they focus on performance, scalability, and seamless UX that drives engagement and retention.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M2 9h20"/><path d="M8 4v5"/></svg>`,
      },
      {
        label: "Full-Stack Engineering",
        description:
          "Contract full-stack engineers who can own features end-to-end, from product ideation to deployment. Ideal for early-stage startups, they help you move from MVP to scale with speed, quality, and minimal coordination overhead.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      },
      {
        label: "DevOps & Cloud",
        description:
          "Hire senior DevOps engineers to build reliable, scalable infrastructure. Hire vetted remote engineers experienced in cloud infrastructure and DevOps best practices. From CI/CD pipelines and cloud architecture (AWS, GCP, Azure) to monitoring and automation, they ensure your systems are secure, efficient, and always production-ready.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
      },
      {
        label: "Mobile Development",
        description:
          "Hire senior mobile engineers who deliver high-quality iOS, Android, and cross-platform apps. They focus on performance, usability, and scalability, helping you launch faster and iterate based on real user feedback.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
      },
      {
        label: "Data & AI Engineering",
        description:
          "Access senior engineers who build robust data pipelines, analytics systems, and AI-driven features. From machine learning models to real-time data processing, they help you turn data into a competitive advantage.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/></svg>`,
      },
    ],
  },

  business_benefits: {
    title: "Who Is This For?",
    cards: [
      {
        label: "Early-Stage Startups",
        description:
          "Move from idea to MVP faster by hiring senior engineers who can own architecture, ship features end-to-end, and avoid costly rework, giving your startup a strong technical foundation from day one.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "High-Growth Startups",
        description:
          "Scale your product and team without bottlenecks by hiring senior engineers who bring structure, speed, and ownership, helping you handle rapid user growth, new features, and evolving infrastructure seamlessly.",
        image: "/images/icons/growth.svg",
      },
      {
        label: "SaaS Companies",
        description:
          "Accelerate product development with dedicated senior engineers who understand SaaS scalability, performance, and reliability, enabling faster releases, better uptime, and continuous delivery of high-impact features.",
        image: "/images/icons/code.svg",
      },
      {
        label: "Non-Tech Founders",
        description:
          "Hire senior engineers you can trust to make the right technical decisions, manage development independently, and translate your vision into a scalable product, without needing deep technical expertise yourself.",
        image: "/images/icons/decision.svg",
      },
      {
        label: "CTOs & Engineering Leaders",
        description:
          "Extend your team with senior engineers who integrate quickly, maintain high code standards, and execute complex projects, helping you deliver faster without overloading your internal team or compromising quality.",
        image: "/images/icons/badge-check.svg",
      },
      {
        label: "Product-Led Teams",
        description:
          "Support fast-moving product teams with senior engineers who can turn roadmap priorities into reliable features, collaborate closely with product and design, and keep development moving without constant hand-holding.",
        image: "/images/icons/analytics.svg",
      },
    ],
  },

  portfolio: {
    title: "How It Works",
    cards: [
      {
        label: "1. Share Your Requirements",
        description:
          "Share tech stack, timelines, goals, and constraints so we can match you with ideal engineers quickly.",
        image: "/images/icons/logistics.svg",
      },
      {
        label: "2. Get Matched with Talent",
        description:
          "We connect you with pre-vetted senior engineers aligned to your needs and start dates fast.",
        image: "/images/icons/analytics.svg",
      },
      {
        label: "3. Start Building",
        description:
          "Onboard quickly with minimal friction and start shipping production-ready features within days.",
        image: "/images/icons/code.svg",
      },
      {
        label: "4. Scale Flexibly",
        description:
          "Add or reduce engineers based on your growth stage, scaling up or down without long-term commitments.",
        image: "/images/icons/growth.svg",
      },
    ],
  },

  join_us: {
    title:
      "Ready to Hire Senior Engineers?<br>Get matched with pre-vetted talent in days, not months.",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },

  industries: {
    title: "Problems We Solve",
    subtitle:
      "Stop struggling with slow hiring, inconsistent quality, and scaling bottlenecks. Hire senior engineers without the traditional friction. This is a complete startup technical hiring solution designed for high-growth teams looking to contract senior engineers without traditional hiring friction. Get instant access to proven talent that accelerates delivery and removes execution risk.",
    items: [
      {
        id: "Slow Hiring Cycles",
        title: "Slow Hiring Cycles",
        iconSvg: PROBLEMS_ICONS.slow_hiring,
        body: "Startups wait months to hire senior engineers, slowing product releases and killing momentum. We help you hire senior engineers instantly so you can ship faster and stay ahead.",
        bullets: [
          "Hire senior engineers in days, not months",
          "Accelerate product releases and time-to-market",
          "Maintain momentum during critical growth phases",
          "Reduce founder and team hiring stress",
        ],
      },
      {
        id: "Talent Shortage",
        title: "Talent Shortage",
        iconSvg: PROBLEMS_ICONS.talent_shortage,
        body: "Access to experienced engineers is limited, and startups struggle to compete with big tech. We help you hire senior engineers globally, giving you instant access to top-tier talent.",
        bullets: [
          "Tap into a global pool of senior engineers",
          "Bypass competition with big tech companies",
          "Get pre-vetted, high-quality candidates only",
          "Build a strong team without long sourcing cycles",
        ],
      },
      {
        id: "Scaling Challenges",
        title: "Scaling Challenges",
        iconSvg: PROBLEMS_ICONS.scaling,
        body: "Scaling fast often leads to poor hires and technical debt. We help you hire senior engineers who bring structure, ownership, and scalability from day one.",
        bullets: [
          "Build scalable systems from the start",
          "Ensure consistent code quality and standards",
          "Add engineers without increasing coordination overhead",
          "Enable faster, cleaner team scaling",
        ],
      },
      {
        id: "Hiring Risk",
        title: "Hiring Risk",
        iconSvg: PROBLEMS_ICONS.hiring_risk,
        body: "A wrong senior hire can cost months of progress and thousands in lost resources. We reduce risk by helping you hire senior engineers who are already proven.",
        bullets: [
          "Work with pre-vetted, experienced engineers",
          "Minimize costly hiring mistakes",
          "Ensure strong technical and cultural fit",
          "Improve team productivity and confidence",
        ],
      },
      {
        id: "Cost Overruns",
        title: "Cost Overruns",
        iconSvg: PROBLEMS_ICONS.cost_overruns,
        body: "Hiring full-time engineers or agencies is expensive and inflexible. We help you hire senior engineers on demand with better cost control and ROI.",
        bullets: [
          "Avoid long-term salary commitments",
          "Reduce recruitment and agency fees",
          "Pay only for what you need",
          "Maximize ROI with senior-level output",
        ],
      },
    ],
  },

  cta: {
    title:
      "Stop waiting weeks to hire.<br>Get proven senior engineers who help you hit your next product milestone faster.",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },

  whyUs: {
    heading: "Why Choose Us?",
    items: [
      {
        title: "Pre-Vetted Talent Only",
        blurb:
          "Every engineer is rigorously screened for technical expertise, communication, and real-world startup experience, so you hire senior engineers who can contribute immediately without training or supervision.",
        icon: <BadgeCheck />,
      },
      {
        title: "Startup-Focused",
        blurb:
          "We understand startup speed, constraints, and growth challenges, helping you hire senior engineers who thrive in fast-paced environments and deliver outcomes, not just code.",
        icon: <Target />,
      },
      {
        title: "Flexible Engagement",
        blurb:
          "Hire senior engineers on-demand, hourly, or full-time, giving you complete flexibility to scale your team up or down based on product needs and growth stage.",
        icon: <Puzzle />,
      },
      {
        title: "Speed & Quality",
        blurb:
          "We combine rapid hiring with top-tier talent, ensuring you hire senior engineers who deliver high-quality code, take ownership, and accelerate your product roadmap.",
        icon: <Zap />,
      },
      {
        title: "Cost Efficiency",
        blurb:
          "Reduce hiring costs while maximizing output by choosing flexible, on-demand senior engineers instead of expensive full-time hires or traditional agencies.",
        icon: <TrendingDown />,
      },
      {
        title: "Long-Term Reliability",
        blurb:
          "Work with senior engineers who are not only technically strong but also dependable, accountable, and aligned with your business goals.",
        icon: <Shield />,
      },
    ],
  },

  faqs: {
    title: "Frequently Asked Questions",
    subtitle: "Still have questions? Let's talk.",
    items: [
      {
        q: "How fast can I hire senior engineers?",
        a: "You can hire senior engineers within 48–72 hours through our pre-vetted network. Unlike traditional hiring, which takes months, our process matches you with experienced engineers ready to contribute immediately, reducing delays and helping you ship faster without compromising on quality or technical expertise.",
      },
      {
        q: "What types of senior engineers can I hire?",
        a: "You can hire senior engineers across backend, frontend, full-stack, DevOps, mobile, and data engineering. Our network includes specialists in modern stacks like React, Node.js, Python, AWS, and AI/ML, ensuring you find the right expertise aligned with your product and scaling needs.",
      },
      {
        q: "How are senior engineers vetted?",
        a: "Every engineer goes through a rigorous multi-step vetting process, including technical assessments, real-world problem solving, and communication evaluation. This ensures you hire senior engineers who are not only technically strong but also capable of working effectively in fast-paced startup environments.",
      },
      {
        q: "Can I hire senior engineers on a flexible basis?",
        a: "Yes, you can hire senior engineers on-demand, hourly, part-time, or full-time. This flexibility allows startups to scale teams based on current needs, optimize costs, and avoid long-term commitments while still accessing high-quality engineering talent when it matters most.",
      },
      {
        q: "Is hiring senior engineers on demand better than full-time hiring?",
        a: "For startups, hiring senior engineers on demand reduces risk, speeds up delivery, and improves flexibility. You avoid long hiring cycles, reduce fixed costs, and gain immediate access to experienced professionals who can execute without onboarding delays or extensive training.",
      },
      {
        q: "Do you support remote senior engineers?",
        a: "Yes, you can hire senior engineers remotely from a global talent pool. This allows you to access top-tier talent regardless of location, reduce hiring limitations, and build a distributed engineering team that operates efficiently across time zones and markets.",
      },
      {
        q: "How do I choose the right senior engineer for my startup?",
        a: "We help you hire senior engineers based on your product stage, tech stack, and goals. Our matching process ensures alignment in skills, experience, and working style, so you get engineers who can contribute immediately and integrate seamlessly with your team.",
      },
      {
        q: "What are the benefits of hiring senior engineers for startups?",
        a: "Hiring senior engineers helps startups move faster, reduce technical debt, and build scalable systems from the start. Experienced engineers bring ownership, better decision-making, and higher code quality, enabling teams to focus on growth instead of fixing mistakes later.",
      },
      {
        q: "How much does it cost to hire senior engineers on demand?",
        a: "The cost varies based on expertise, engagement model, and duration. However, hiring senior engineers on demand is typically more cost-effective than full-time hiring, as you avoid recruitment fees, long-term salaries, and overhead while paying only for actual work delivered.",
      },
      {
        q: "Can senior engineers help with scaling and architecture?",
        a: "Yes, senior engineers are crucial for designing scalable architecture, optimizing performance, and handling growth challenges. They ensure your systems are built to scale, reduce bottlenecks, and support rapid product expansion without compromising stability or user experience.",
      },
    ],
  },

  service_description: {
    title: "",
    body: "",
    subtitle: "",
    bgType: "",
  },

  metrics: [],

  benefit_section: {
    img: "",
    data: [{ title: "", subtitle: "" }],
  },

  why_choose_us: {
    title: "",
    desc: "",
    img: "",
    list: [],
  },
};
