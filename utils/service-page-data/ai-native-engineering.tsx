import { Service } from "../types";
import {
  Crown,
  Award,
  Puzzle,
  BadgeCheck,
  FastForward,
  Bot,
} from "lucide-react";

export const AI_NATIVE_ENGINEERING: Service = {
  metadata: {
    title: "AI-Native Engineering Services | Shuru",
    description:
      "Discover how our AI-native engineering services help businesses build truly AI-native applications for high performance, improved ROI, and future-proof growth.",
  },

  landing: {
    title: "AI-Native Engineering Services",
    subtitle:
      "Build the next generation of intelligent products that are high-performing, self-evolving, and scalable with our AI-native engineering services. We engineer AI into the foundation to make models, memory, and evaluation loops replace rigid logic, so your product evolves continuously after deployment.",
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
    title: "AI-Native Systems. Engineered to Think Learn & Evolve",
    subtitle: "",
    desc: "Gone are the days of conventional software applications ruled by rigid logic, manual workflows, and bolted features. AI-native engineering is transforming the way you build and scale software. However, it is not about using AI tools or integrating AI features. It is more about how AI is woven into the entire software development process from the start. In practice, this means requirements and architecture are shaped by AI assistance, not just code. Autonomous AI agents handle SDLC activities such as testing, code review, and documentation. The software itself is designed to learn, adapt, and improve from real-world use. The key distinction is that AI-native companies build with AI at the foundation, while most companies are still retrofitting AI onto legacy processes.",
    bars: [
      {
        text: "46% faster cycle times",
        fill_value: "46%",
      },
      {
        text: "40% higher productivity",
        fill_value: "40%",
      },
      {
        text: "35% reduced engineering costs",
        fill_value: "35%",
      },
    ],
    img: "",
  },

  service_section: {
    title: "Our Suite of AI-Native Engineering Services",
    description:
      "Being a truly AI-native engineering company, our product development approach is to embed AI not just into your software’s architecture or design but also into how the team thinks, designs, builds, tests, and ships.",
    data: [
      {
        label: "AI-Native Product & System Design",
        description:
          "Design intelligent workflows that function collectively to achieve higher performance. Our AI-native engineering services help you architect AI-native products from the ground up, designing data flows, agent interactions, and system boundaries, built for intelligence from day one.",
      },
      {
        label: "AI Product Engineering",
        description:
          "Build cutting-edge products powered by AI for real-world use cases. Hire our AI-native developers to build sophisticated products with advanced functionalities backed by artificial intelligence, LLMs, RAG architecture, machine learning, and agentic automation at the core.",
      },
      {
        label: "AI-Native Application Development",
        description:
          "Develop high-end AI-native apps that offer intelligent user experiences and business value. Our AI-native development treats AI at the foundation layer of app designing, development, testing, and deployment context-aware features, real-time personalisation, and more.",
      },
      {
        label: "AI-Native Transformation & Consulting",
        description:
          "Move your AI ambition to an AI-native company and skyrocket your growth strategy. Our AI-native engineering consulting services help organizations assess their AI readiness, identify the highest-impact opportunities, and build a phased roadmap that aligns your technology, data, and team around measurable outcomes.",
      },
      {
        label: "AI Infrastructure & Deployment",
        description:
          "Ensure your architecture is as robust as your AI model. We design and deploy the infrastructure that keeps your AI systems reliable, scalable, and observable at scale, cloud-native architectures, MLOps pipelines, vector databases, model monitoring, and CI/CD workflows built specifically for AI workloads.",
      },
      {
        label: "AI SDLC Transformation",
        description:
          "Ship features 2x faster and accelerate your development cycle with AI-native engineering services. We transform your software development lifecycle from a traditional, linear process into an AI-native delivery system, embedding autonomous agents, intelligent code review, AI-assisted testing, and continuous model evaluation at every stage.",
      },
    ],
  },

  solutions: {
    title: "Problems We Solve",
    subtitle:
      "AI adoption for most businesses is failing because of their approach to identifying AI implementation opportunities and adoption strategies for long-term impact.",
    cards: [
      {
        label: "Dev Cycles Too Slow",
        description:
          "Your competitors are shipping in days. Your sprints are still measured in weeks. We rebuild your delivery pipeline around AI-native workflows, embedding autonomous agents into planning, coding, testing, and review, so your team ships faster without scaling headcount.",
        iconSvg: "/images/icons/event-management.svg",
      },
      {
        label: "Technical Debt Blocking AI Adoption",
        description:
          "Your legacy codebase isn't just slowing you down. It's making AI adoption almost impossible. Our AI-native engineering services help modernise your architecture with AI-native patterns from the ground up, turning debt-heavy systems into clean, scalable foundations that are built to support intelligent applications.",
        iconSvg: "/images/icons/resource-capacity.svg",
      },
      {
        label: "Can't Find or Afford Enough AI Engineers",
        description:
          "Senior AI talent is scarce, expensive, and takes months to hire, time most teams don't have. You get an on-demand AI-native engineering team with deep expertise in LLMs, agentic systems, and MLOps, ready to integrate into your workflows from day one, without the hiring overhead.",
        iconSvg: "/images/icons/workplace.svg",
      },
      {
        label: "AI Experiments Never Reach Production",
        description:
          "Your PoC worked beautifully in the demo. It never survived contact with the real world. Hire our AI-native team to build AI systems engineered for production from the start with robust data pipelines, monitoring, guardrails, and MLOps infrastructure that make deployment the beginning, not the end.",
        iconSvg: "/images/icons/wellness.svg",
      },
      {
        label: "Competitors Shipping AI Features Faster",
        description:
          "Every week without a shipped AI feature is a week your competitors pull further ahead. Our AI-native development approach accelerates your AI product roadmap with pre-built accelerators, battle-tested architectures, and an AI-native team that moves at the speed your market demands.",
        iconSvg: "/images/icons/supply-chain.svg",
      },
      {
        label: "AI Investment with No Measurable ROI",
        description:
          "You added the tools. You paid the bills. But the outcomes never changed. Our AI-native engineering services start with your business goals, not the technology. Every AI system we build is tied to a measurable outcome, reduced cost, faster processing, and higher conversion, so ROI is designed in, not hoped for.",
        iconSvg: "/images/icons/valuation.svg",
      },
      {
        label: "Inconsistent and Unreliable AI Outputs",
        description:
          "Your model works brilliantly one day and confidently gives wrong answers the next. We build reliability into your AI systems through structured prompt engineering, evaluation frameworks, and output guardrails. So your users get consistent, trustworthy responses every time.",
        iconSvg: "/images/icons/code.svg",
      },
      {
        label: "No Clear AI Roadmap or Starting Point",
        description:
          "The pressure to adopt AI is real. But every direction feels like a gamble without the right guide. Our AI-native engineering team begins with an AI readiness assessment that maps your data, infrastructure, and team against your goals, giving you a clear, prioritised roadmap so your first move is the right one.",
        iconSvg: "/images/icons/decision.svg",
      },
      {
        label: "Need to Build AI-Native From Day One",
        description:
          "You know the architecture decisions you make today will define how far you can scale tomorrow. Startups and scale-ups at the foundation stage partner with the best AI-native company like Shuru to design AI-native systems, data pipelines, and agent architectures that are built to grow with you from the very first sprint.",
        iconSvg: "/images/icons/startup.svg",
      },
      {
        label: "Siloed Data Blocking AI Performance",
        description:
          "Your LLM is only as good as the data it can reach. Right now, it can't reach most of it. We design and implement RAG systems and data infrastructure that connect your AI to your proprietary knowledge, so your models work with your business context, not just generic training data.",
        iconSvg: "/images/icons/trace.svg",
      },
    ],
  },

  join_us: {
    title:
      "Discover How AI-Native Engineering Can Transform the Way Your Products are Built & Scaled",
    cta: {
      action: "email",
      text: "hello@shurutech.com",
    },
  },

  business_benefits: {
    title:
      "Delivering Real Business Impact by Embedding Intelligence into Every Layer of Your Systems",
    subtitle: "\n",
    cards: [
      {
        label: "Ship 2× Faster",
        description:
          "AI-native development automates critical, manual, and repetitive SDLC processes like testing, documentation, and code generation, cutting down the development time and accelerating the process.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "Leaner Teams, Higher Output",
        description:
          "AI-native teams deliver more with less headcount as most of the SDLC processes are agentic, run by autonomous AI agents and assistants. This increases the overall team efficiency, productivity, and accuracy as compared to traditional teams.",
        image: "/images/icons/workplace.svg",
      },
      {
        label: "Production-Grade AI from Day One",
        description:
          "AI-native development does not patch the AI layer after the development. Instead, systems are built with monitoring, guardrails, and MLOps infrastructure baked in, which makes your applications learn, adapt, and evolve without rebuilding.",
        image: "/images/icons/badge-check.svg",
      },
      {
        label: "Scalability Without Proportional Hiring",
        description:
          "AI-native systems are built to scale without rebuilding from scratch through better workflows and agent orchestration, not by doubling the engineering team. This makes it easier for businesses to scale quickly with market trends and user preferences.",
        image: "/images/icons/code.svg",
      },
      {
        label: "Competitive Differentiation",
        description:
          "AI-native engineering capabilities make your business future-proof by enabling it to ship products faster, scale smoothly, and upgrade quickly without extra hiring or engineering costs. So, the companies can respond to market shifts strategically and faster, giving them a competitive edge.",
        image: "/images/icons/tenant.svg",
      },
      {
        label: "Compounding ROI Over Time",
        description:
          "AI-native engineering transforms your traditional products into intelligent systems that learn, adapt, improve, and evolve with time. Every interaction, development, dataset, deployment, and upgradation makes it smarter, capable enough to deliver long-term value for business.",
        image: "/images/icons/data-analysis.svg",
      },
    ],
  },

  industries: {
    title: "Who This Is For?",
    subtitle: "",
    items: [
      {
        id: "CTOs & Engineering Leaders",
        title: "CTOs & Engineering Leaders",
        body: "You are responsible for the technology decisions that will define your company's next three years. You know AI matters, but need a partner who can execute at the architectural level.",
        iconSvg: " ",
      },
      {
        id: "Product Leaders & Founders",
        title: "Product Leaders & Founders",
        body: "You have a clear vision for what your AI-native product should do. What you need is an engineering partner who can translate that vision into a system that actually works at scale.",
        iconSvg: " ",
      },

      {
        id: "Enterprise Transformation Teams",
        title: "Enterprise Transformation Teams",
        body: "Your organisation has the data, the budget, and the mandate to adopt AI. What it lacks is a clear path from pilot to production and a technical partner who understands the complexity of enterprise environments.",
        iconSvg: " ",
      },
      {
        id: "Scale-ups Ready to Accelerate",
        title: "Scale-ups Ready to Accelerate",
        body: "You have product-market fit. Now you need to scale intelligently, and AI-native engineering is how the fastest-growing companies are doing it without proportionally scaling their costs.",
        iconSvg: " ",
      },
      {
        id: "Startups Building AI-First",
        title: "Startups Building AI-First",
        body: "You are not adding AI to an existing product. You are building an entirely new category of intelligent software, and the engineering decisions you make in the first six months will compound for years.",
        iconSvg: " ",
      },
    ],
  },

  whyUs: {
    heading: "Why Choose Shuru as Your AI-Native Engineering Company?",
    subtitle:
      "Shuru is a purpose-built AI-native engineering company, meaning AI is not a service line we added to keep up with the market. It is the foundation of how we think, how we build, and how we deliver. Every system we engineer, every team we field, and every architectural decision we make is designed around one goal: turning AI into a measurable, compounding advantage for the businesses we partner with.",
    items: [
      {
        title: "AI-Native by Design, Not by Addition",
        blurb:
          "Built around AI-native engineering principles, which means every process, methodology, and team structure is optimised for delivering intelligent systems that work in the real world.",
        icon: <Puzzle />,
      },
      {
        title: "End-to-End Ownership",
        blurb:
          "Taking full ownership of the engineering journey, from system design and model selection to deployment, monitoring, and iteration.",
        icon: <BadgeCheck />,
      },
      {
        title: "Senior-Led, Outcome-Driven Teams",
        blurb:
          "Measuring success by the business outcomes your AI systems deliver, not by the hours we log or the features we ship.",
        icon: <Crown />,
      },
      {
        title: "Production-Grade Engineering as the Default",
        blurb:
          "Build with MLOps, observability, and scalability baked in from the first sprint, so your AI systems are reliable, maintainable, and built to handle the real world from day one.",
        icon: <Award />,
      },
      {
        title: "Deep Specialisation Across the Full AI Stack",
        blurb:
          "Have hands-on expertise across the full spectrum of modern AI engineering, from RAG systems and LLM integration to agentic AI, MLOps infrastructure, and AI-native SDLC transformation.",
        icon: <Bot />,
      },
      {
        title: "A Partner Who Moves at Your Speed",
        blurb:
          "Adapt our engagement model, team structure, and delivery pace to match your timeline, your budget, and the urgency of your market.",
        icon: <FastForward />,
      },
    ],
  },

  cta: {
    title:
      "Explore the Real Business Impact of Shifting to AI-Native Engineering with Shuru!",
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
        q: "1. What is AI-native engineering?",
        a: "AI-native engineering is a software development approach where artificial intelligence is embedded into the entire engineering process from the ground up, not added as a feature after the fact. Unlike traditional software engineering that uses AI as a supplementary tool, AI-native engineering integrates autonomous agents, LLMs, and machine learning into system design, development workflows, testing, and deployment. The result is software that is faster to build, more intelligent by default, and designed to improve continuously with use.",
      },
      {
        q: "2. What is the difference between AI-native engineering and traditional software engineering?",
        a: "Traditional software engineering treats AI as an add-on, a feature integrated into an otherwise conventional codebase and development process. AI-native engineering treats AI as the foundation. In an AI-native approach, autonomous agents handle parts of the SDLC, systems are architected to learn and adapt from real-world data, and engineering teams are structured to orchestrate AI rather than simply write code. The practical difference shows up in speed, scalability, and the compounding value the software delivers over time.",
      },
      {
        q: "3. What services does an AI-native engineering company offer?",
        a: "An AI-native engineering company typically offers end-to-end services across the full AI development lifecycle. This includes AI product engineering, LLM integration and fine-tuning, RAG system development, agentic AI development, MLOps and AI infrastructure setup, AI-native application development, AI SDLC transformation, and AI strategy and consulting. The defining characteristic is that these services are delivered by teams whose entire methodology is built around AI-native principles, not adapted from traditional software delivery models.",
      },
      {
        q: "4. What is an agentic AI system and why does it matter for engineering?",
        a: "An agentic AI system is an autonomous software agent capable of planning, reasoning, and executing multi-step tasks without constant human instruction. Unlike a basic AI model that responds to a single prompt, an agentic system can break down complex goals, use tools and APIs, make decisions across multiple steps, and course-correct based on feedback. For engineering teams, agentic AI systems are significant because they can automate large portions of the software development lifecycle, from writing and reviewing code to running tests, managing deployments, and generating documentation.",
      },
      {
        q: "5. What is RAG and why is it important for AI-native applications?",
        a: "RAG stands for Retrieval-Augmented Generation. It is an AI architecture that combines a large language model with a retrieval system that pulls relevant information from a defined knowledge base before generating a response. RAG is critical for AI-native applications because it allows LLMs to work with proprietary, domain-specific, or real-time data that was not part of their original training. For businesses, this means AI systems that give accurate, contextually relevant answers based on your actual data, rather than generic responses drawn from public training datasets alone.",
      },
      {
        q: "6. How long does it take to build an AI-native product?",
        a: "The timeline for building an AI-native product depends on scope, data readiness, and infrastructure complexity. A focused MVP with a defined use case, such as an LLM-powered internal tool or a RAG-based knowledge assistant, can typically be delivered in six to twelve weeks. A full AI-native product with custom model integration, agentic workflows, and production-grade MLOps infrastructure generally takes three to six months. The most significant factor affecting timelines is data readiness. Organisations with clean, accessible data move considerably faster than those that require data infrastructure work before AI development can begin.",
      },
      {
        q: "7. What industries benefit most from AI-native engineering services?",
        a: "AI-native engineering services deliver the highest impact in industries where large volumes of data, complex decision-making, and speed-to-insight are critical business requirements. These include fintech and financial services, healthcare and life sciences, SaaS and product companies, e-commerce and retail, logistics and supply chain, media and content platforms, and enterprise organisations undergoing digital transformation. That said, any industry generating significant operational data and facing competitive pressure to automate and personalise at scale is a strong candidate for AI-native engineering investment.",
      },
      {
        q: "8. What is MLOps and why is it essential for production AI systems?",
        a: "MLOps, short for Machine Learning Operations, is the set of practices, tools, and infrastructure that manages the full lifecycle of AI models in production. It covers model training, versioning, deployment, monitoring, retraining, and governance. MLOps is essential for production AI systems because a model that performs well in a controlled environment will degrade over time without systematic monitoring and retraining as real-world data changes. Without MLOps, organisations end up with AI systems that work in demos but become unreliable, inconsistent, or obsolete once deployed at scale.",
      },
      {
        q: "9. How is AI-native engineering different from hiring a data science team?",
        a: "A data science team is primarily focused on research, experimentation, and model development, producing insights and prototypes. An AI-native engineering team takes those capabilities further by building the full production system around the model, including APIs, agent orchestration, data pipelines, infrastructure, monitoring, and integration with existing software. The critical difference is that AI-native engineering teams are responsible for making AI work reliably in production environments, not just proving it works in a notebook. Most organisations need both disciplines, but AI-native engineering is what closes the gap between a promising model and a deployed, maintained, business-critical system.",
      },
      {
        q: "10. How do I know if my organisation is ready for AI-native engineering?",
        a: "Organisational readiness for AI-native engineering typically comes down to four factors: data availability, infrastructure maturity, strategic clarity, and leadership alignment. You are likely ready if you have accessible, reasonably clean data relevant to the problem you want to solve; existing cloud or on-premise infrastructure that can support AI workloads; a clearly defined business outcome you want AI to drive; and leadership willing to invest in iterative development rather than expecting a finished product overnight. If any of these factors are missing, a good AI-native engineering partner will begin with an assessment and readiness roadmap before moving into development.",
      },
    ],
  },
};
