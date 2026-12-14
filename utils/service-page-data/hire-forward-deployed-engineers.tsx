import { Service } from "../types";
import {
  BadgeCheck,
  Cpu,
  Zap,
  BrainCircuit,
  Rocket,
  Layers,
  LightbulbIcon,
  Users,
} from "lucide-react";

export const HIRE_FORWARD_DEPLOYED_ENGINEERS: Service = {
  metadata: {
    title: "Hire Forward Deployed Engineers | Shuru",
    description:
      "Hire Forward Deployed Engineers to move AI and software from prototype to production, solve complex integrations, and support enterprise implementations. Contact today!",
  },

  landing: {
    title: "Hire Forward Deployed Engineers",
    subtitle:
      "Hire forward deployed engineers from Shuru, where we help you turn your aspiring demo into real-world market-fit products. We have pre-vetted FDE engineers experienced in resolving your most complex engineering bottlenecks and opening blocked doors for product implementations.",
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
    title: "What Is A Forward-Deployed Engineer?",
    subtitle:
      "A forward deployed engineer is a software engineer who works with the product engineering team to meet their complex requirements and resolve tricky technical issues for the product to function seamlessly.",
    desc: "The demo works in theory, but not in production. The internal engineering team doesn’t have the capacity to own integrations. The product is stuck in messy technical complexities. The prototype isn’t fit for real-world use cases. Or complex enterprise implementations need engineers who can work beyond traditional product development. These are some of the common scenarios where forward deployed engineers come in handy to pull you out of the crisis. Shuru has a team of 200+ AI-native engineers spanning modern apps, platforms, and software systems. Tell us what you’re building, your current technical bottleneck, and where your internal team needs additional ownership. We will help you navigate your challenges with the finest forward deployed software engineers. Discuss your FDE requirement today!",
    bars: [
      {
        text: "35% faster deployment cycles",
        fill_value: "35%",
      },
      {
        text: "40% increased engineering productivity",
        fill_value: "40%",
      },
      {
        text: "45% increase in ROI",
        fill_value: "45%",
      },
    ],
    img: "/images/fde-cover.png",
  },

  service_section: {
    title: "What Can You Ship with Our Forward-Deployed Engineers?",
    description:
      "When the challenge is extraordinary, you hire forward deployed engineers for the extra magic. They can understand the operating context, connect existing systems, resolve implementation blockers, and take ownership from technical discovery through production.",
    data: [
      {
        label: "AI Applications & Platforms",
        description:
          "Hire forward deployed AI engineers to turn your AI applications from mere prototypes to real-world use cases with real data, workflows, users, and business systems.",
        iconSvgPath: "/images/icons/ai-native.svg",
      },
      {
        label: "Complex Product and Platform Integrations",
        description:
          "Get our dedicated forward-deployed engineers to strategize the integration approach to connect products with APIs, databases, and systems they need to work with.",
        iconSvgPath: "/images/icons/code.svg",
      },
      {
        label: "Customer-Specific Product Implementations",
        description:
          "Hire FDE engineers who work closely with the product team to fulfill clients’ requests, understand business context, and solve deployment challenges without engaging the core team.",
        iconSvgPath: "/images/icons/legacy-to-modern.svg",
      },
      {
        label: "Data-Connected Software and AI Systems",
        description:
          "Embed a forward-deployed engineering team to turn fragmented or difficult-to-access data into something your applications can reliably use.",
        iconSvgPath: "/images/icons/database.svg",
      },
      {
        label: "Internal Tools and Workflow Automation",
        description:
          "Shuru’s forward deployed engineers work closely with your internal teams to understand the blockages and identify where technology can be used to automate/simplify processes aligned to how your business operates.",
        iconSvgPath: "/images/icons/product-catalog.svg",
      },
      {
        label: "Enterprise Deployment and Infrastructure Work",
        description:
          "Leverage our forward deployed engineer for enterprise integrations and deployment that may include cloud deployment, infrastructure changes, security-related integrations, CI/CD, observability, and performance troubleshooting with existing systems.",
        iconSvgPath: "/images/icons/workplace.svg",
      },
    ],
  },

  solutions: {
    title: "Engineering Problems Our Forward Deployed Engineers Solve",
    subtitle:
      "Shuru’s Forward-Deployed Engineers work on the engineering problems that are often hardest to solve.",
    cards: [
      {
        label: "AI Prototypes That Are Stuck Before Production",
        description:
          "A proof of concept may work in isolation but fail when it meets real data, users, infrastructure, security requirements, or business workflows. Shuru’s Forward-Deployed AI Engineers can help productionize AI applications by connecting models to enterprise systems, building the surrounding software, resolving data dependencies, implementing evaluation and observability, and preparing the application for real-world use.",
        iconSvg: "/images/icons/trace.svg",
      },
      {
        label:
          "Customer Implementations Pulling Engineers Off the Product Roadmap",
        description:
          "Enterprise customers frequently need more than standard configuration. A dedicated Forward-Deployed Engineer or FDE pod can take ownership of that implementation work while collaborating closely with your core product team. This gives customer-specific engineering the attention it needs without turning your central engineering organization into a permanent professional-services function.",
        iconSvg:
          "/images/icons/ai-native-engineering-fintech/business-person.svg",
      },
      {
        label: "Ambiguous Requirements That Cannot Be Handed Off as Tickets",
        description:
          "Some engineering problems cannot be fully specified before the work begins. This is where the Forward-Deployed Engineering model differs from conventional development outsourcing. FDEs combine technical discovery with hands-on software engineering so they can move from an unclear business problem to an implementable technical solution.",
        iconSvg: "/images/icons/ai-native-engineering-fintech/notes.svg",
      },
      {
        label:
          "Deployment Problems That Cross Multiple Engineering Disciplines",
        description:
          "Production problems rarely respect team boundaries. Shuru can provide an embedded engineering team or Forward-Deployed Engineering team with the right combination of AI, backend, data, product, and infrastructure expertise to solve the problem end to end.",
        iconSvg: "/images/icons/workplace.svg",
      },
      {
        label: "Legacy Systems Slowing Down New AI Initiatives",
        description:
          "Legacy applications, fragmented APIs, inconsistent data, older infrastructure, and security constraints can make otherwise straightforward AI initiatives difficult to deploy. Our AI Forward-Deployed Engineers can help bridge modern AI capabilities with existing enterprise systems by building the integration, orchestration, data, and infrastructure layers required to make the two work together.",
        iconSvg: "/images/icons/funnel.svg",
      },
      {
        label: "Production Systems That Need Continuous Iteration After Launch",
        description:
          "Real users expose new edge cases. Integrations behave differently under production load. AI applications need evaluation and tuning. Workflows evolve. New requirements appear. Forward-Deployed Engineers stay close to the operating environment so they can observe what happens after deployment, resolve emerging issues, and iterate until the solution works reliably in practice.",
        iconSvg: "/images/icons/ai-native-engineering-fintech/rating.svg",
      },
      {
        label: "Engineering Problems That Do Not Fit Neatly Into One Team",
        description:
          "Sometimes the problem is simply difficult to categorize. That is exactly where a Forward-Deployed Software Engineer can be most useful: owning the technical problem across boundaries rather than waiting for it to be passed from one specialist team to another.",
        iconSvg: "/images/icons/ai-native.svg",
      },
    ],
  },

  join_us: {
    title: "Turn Your Engineering Bottleneck Into a Seamless Production System",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },

  ways_of_engagement: {
    title: "Choose Your Engagement: Engineer, Pod or Embedded Team",
    cards: [
      {
        header: "Hire Forward Deployed Engineers",
        body: "Hire forward deployed engineers experienced in building robust applications, navigating technical complexities, resolving product challenges, automating workflows, and going beyond traditional engineering capabilities to fulfill out-of-the-box requirements.",
        icon: Users,
      },
      {
        header: "Get Forward Deployed Engineers Pod",
        body: "Add to your product team a forward deployed engineer pod to speed up production, implementation, integration, workflow automation, and other requirements without engaging your product developers so they can focus on high-priority tasks.",
        icon: Layers,
      },
      {
        header: "Onboard Forward Deployed Engineering Team",
        body: "Get a dedicated forward deployed engineering team to support your product development requirements, scale seamlessly, refine data infrastructure, deploy AI systems, meet customs client specifications, or just resolve highly complex integration or implementation issues.",
        icon: LightbulbIcon,
      },
    ],
  },

  target_audience: {
    title: "Who Is This For?",
    subtitle:
      "Discover who can benefit from our Forward Deployed Engineering Services.",
    cards: [
      {
        label: "Enterprise Innovation & Transformation Teams",
        image: "/images/icons/ai-native-engineering-fintech/startup.svg",
      },
      {
        label: "AI-Native Product Companies",
        image: "/images/icons/ai-native-engineering-fintech/ai-native.svg",
      },
      {
        label: "B2B SaaS Companies With Enterprise Customers",
        image: "/images/icons/badge-check.svg",
      },
      {
        label: "Companies Moving AI From Pilot to Production",
        image: "/images/icons/ai-native-engineering-fintech/trend.svg",
      },
      {
        label: "Enterprises With Complex Data & System Integrations",
        image: "/images/icons/ai-native-engineering-fintech/database.svg",
      },
      {
        label: "Companies Scaling Enterprise AI Deployments",
        image: "/images/icons/ai-native-engineering-fintech/analytics.svg",
      },
      {
        label: "Engineering Teams Supporting Complex Customer Environments",
        image: "/images/icons/ai-native-engineering-fintech/notes.svg",
      },
      {
        label: "Product Teams With Implementation Bottlenecks",
        image:
          "/images/icons/ai-native-engineering-fintech/legacy-to-modern.svg",
      },
      {
        label: "AI Companies Needing Productionization Support",
        image:
          "/images/icons/ai-native-engineering-fintech/business-person.svg",
      },
      {
        label: "Organizations Launching New Digital or AI Initiatives",
        image: "/images/icons/ai-native-engineering-fintech/smart-learning.svg",
      },
      {
        label: "Businesses With POCs Stuck Before Production",
        image: "/images/icons/ai-native-engineering-fintech/shield-alert.svg",
      },
      {
        label: "Companies Building AI Agents Into Existing Workflows",
        image: "/images/icons/ai-native-engineering-fintech/telescope.svg",
      },
    ],
  },

  whyUs: {
    heading: "Why Hire Forward Deployed Engineers from Shuru?",
    subtitle:
      "Hire forward deployed engineers from Shuru who can move beyond scoped tickets, understand the real operating environment, and take ownership of complex AI, integration, and product challenges from discovery through production.",
    items: [
      {
        title: "200+ AI-Native Engineers Across Multiple Disciplines",
        blurb:
          "Don’t depend on generalists. We have FDE engineers with experience across AI, product, backend, data, cloud, DevOps, and systems integration.",
        icon: <Cpu />,
      },
      {
        title: "Built for AI and Production Engineering",
        blurb:
          "Hire forward deployed AI Engineers from Shuru who have worked across modern software systems, LLM applications, AI agents, enterprise implementations, and more.",
        icon: <BadgeCheck />,
      },
      {
        title: "Cross-Functional Engineering Capability",
        blurb:
          "Our forward deployed engineering team can work across data, AI, infrastructure, product, and customer so you don’t have to look for specialists every time.",
        icon: <Zap />,
      },
      {
        title: "Flexible Hiring Models",
        blurb:
          "Choose from our flexible engagement models, which give you the flexibility to engage FDE engineers as and when required.",
        icon: <BrainCircuit />,
      },
      {
        title: "Faster Onboarding",
        blurb:
          "Onboard forward deployed engineers in days, not weeks, so your production timeline doesn’t delay or technical issues don’t ruin product experiences. ",
        icon: <Rocket />,
      },
      {
        title: "Rigorous Team Curation",
        blurb:
          "Shuru’s forward deployed engineers are handpicked by our CXOs, ensuring they are aligned to your business domain and project requirements.",
        icon: <Layers />,
      },
    ],
  },

  cta: {
    title:
      "Important implementation slowed down by technical complexity?<br>Bring us the problem and let’s map the path forward!",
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
        q: "What is an FDE?",
        a: "A Forward-Deployed Engineer (FDE) is a software engineer who works closely with customers, internal teams, and real operating environments to turn complex requirements into production-ready solutions. They combine hands-on engineering with technical discovery, integration, deployment, troubleshooting, and iteration across product, AI, data, and infrastructure.",
      },
      {
        q: "When should you hire forward deployed engineers?",
        a: "Hire Forward-Deployed Engineers when your team is dealing with complex implementations, enterprise integrations, AI productionization, ambiguous technical requirements, or customer-specific engineering work. They are especially useful when the problem spans multiple systems or teams and requires hands-on ownership from discovery through deployment.",
      },
      {
        q: "Will external engineers create technical debt?",
        a: "Strong Forward-Deployed Engineers reduce technical debt risks by working within your architecture, documenting decisions, building reusable components, and collaborating closely with internal teams. The goal should be to solve implementation problems without creating fragile one-off systems that are difficult to maintain.",
      },
      {
        q: "How well will forward deployed engineers integrate with my team?",
        a: "Forward-Deployed Engineers are designed to work as an extension of your existing engineering organization. They collaborate with product, data, AI, infrastructure, and business teams, use your established tools and workflows, and stay aligned with your architecture so implementation work remains connected to the broader product and engineering strategy.",
      },
      {
        q: "What problems do FDEs solve?",
        a: "FDEs solve engineering problems that sit between products, systems, teams, and customer environments. Common examples include AI prototypes stuck before production, complex enterprise integrations, fragmented data, customer-specific implementations, deployment blockers, legacy-system constraints, and technical challenges that cannot be fully defined before engineers begin working on them.",
      },
      {
        q: "Should I hire one FDE or an FDE pod?",
        a: "A single FDE works well when the problem has a clear technical owner and limited cross-functional complexity. An FDE pod is better when the engagement requires multiple disciplines, such as AI, backend, data, product, or infrastructure, or when several implementation workstreams need to move in parallel.",
      },
      {
        q: "How is a forward deployed engineer different from a software engineer?",
        a: "A traditional software engineer often focuses on a defined product roadmap or technical scope. A Forward-Deployed Engineer works closer to customers and real operating environments, combining software development with discovery, integration, deployment, and problem-solving across systems. The role typically involves more ambiguity, stakeholder interaction, and implementation ownership.",
      },
      {
        q: "Why do SaaS or product companies use Forward Deployed Engineers?",
        a: "SaaS and product companies use FDEs when enterprise customers require deeper technical implementation than standard onboarding can support. FDEs can own integrations, custom workflows, deployment challenges, and environment-specific requirements while helping core product engineers stay focused on the broader roadmap rather than becoming a permanent implementation team.",
      },
      {
        q: "What skills should an FDE have?",
        a: "A strong FDE needs solid software engineering fundamentals, systems thinking, communication skills, and the ability to work in ambiguous environments. Depending on the engagement, they may also need expertise in APIs, cloud infrastructure, data engineering, AI/ML systems, integration architecture, debugging, deployment, and customer-facing technical discovery.",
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
