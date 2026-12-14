import type { LocationLandingData } from "@/utils/location-landing-page-data/types";
import { INDUSTRY_ICONS, TECH_STACK_ICONS } from "../icons-svg";
import {
  UserPlus,
  Handshake,
  Rocket,
  Award,
  Blocks,
  LucideShare2,
  Users,
  Layers,
  LightbulbIcon,
} from "lucide-react";

export const staffAugmentationUAE: LocationLandingData = {
  slug: "it-staff-augmentation-company-uae",

  metadata: {
    title: "IT Staff Augmentation Services in UAE",
    description:
      "Shuru's IT staff augmentation services UAE businesses trust. Hire pre-vetted developers, engineers & designers in Dubai, Abu Dhabi & GCC.",
  },

  landing: {
    title: "IT Staff Augmentation Company in UAE",
    subtitle:
      "Skill gaps kill momentum. Shuru places senior developers, engineers, and designers inside your team fast, so your roadmap stays on track and your product keeps shipping.",
    bg: { type: "img", text: "/images/about-3.jpg" },
  },

  data_points: {
    title: "Scale Your Tech Team. On Demand. Without the Overhead.",
    subtitle: "",
    desc: "UAE businesses are moving fast. Digital transformation is no longer a roadmap item. It's a survival strategy. Yet hiring full-time IT talent in Dubai, Abu Dhabi, or across the GCC is slow, expensive, and risky. Shuru's IT staff augmentation services give you instant access to pre-vetted, senior-level developers, designers, and engineers who plug directly into your team with no long-term commitments, no recruitment overhead, just the right talent when you need it.",
    bars: [
      { text: "60% more productive team", fill_value: "60%" },
      { text: "70% better quality development", fill_value: "70%" },
      { text: "80% reduced hiring risks", fill_value: "80%" },
    ],
    img: "/images/ai.jpg",
  },

  service_section: {
    title: "Hire Developers Aligned To Your Tech Stack",
    data: [
      {
        label: "Hire React Developer",
        description:
          "Build dynamic, high-performance web interfaces with senior React developers who are fluent in modern state management, hooks, and component architecture.",
        iconSvg: TECH_STACK_ICONS.react,
      },
      {
        label: "Hire Node.js Developer",
        description:
          "Accelerate your backend development with experienced Node.js engineers capable of building scalable REST APIs and real-time server-side applications.",
        iconSvg: TECH_STACK_ICONS.node,
      },
      {
        label: "Hire Python Developer",
        description:
          "From data pipelines to AI models and backend systems, hire Python developers with deep expertise in Django, FastAPI, and machine learning frameworks.",
        iconSvg: TECH_STACK_ICONS.python,
      },
      {
        label: "Hire Flutter Developer",
        description:
          "Launch beautiful, performant cross-platform mobile apps with Flutter developers who deliver native-quality experiences on iOS and Android simultaneously.",
        iconSvg: TECH_STACK_ICONS.flutter,
      },
      {
        label: "Hire React Native Developer",
        description:
          "Build and scale mobile applications faster using shared codebases. Hire React Native developers who combine speed with native-level performance.",
        iconSvg: TECH_STACK_ICONS.react,
      },
      {
        label: "Hire DevOps Engineer",
        description:
          "Automate your deployments, streamline your CI/CD pipelines, and optimize cloud infrastructure with senior DevOps engineers proficient in AWS, Azure, and GCP.",
        iconSvg: TECH_STACK_ICONS.gh_actions,
      },
      {
        label: "Hire AI/ML Engineer",
        description:
          "Integrate intelligent automation and predictive capabilities into your product.  Hire AI/ML engineers experienced in LLMs, computer vision, and data modelling.",
        iconSvg: TECH_STACK_ICONS.tf,
      },
      {
        label: "Hire Cloud Architect",
        description:
          "Design and deploy resilient, cost-optimized cloud infrastructure on AWS, Azure, or Google Cloud with a certified cloud architect embedded in your team.",
        iconSvg: TECH_STACK_ICONS.azure,
      },
      {
        label: "Hire Cybersecurity Engineer",
        description:
          "Protect your UAE digital operations with security-focused engineers who specialize in threat detection, compliance frameworks, and secure software development.",
        iconSvg: TECH_STACK_ICONS.vault,
      },
    ],
  },

  our_process: {
    title: "IT Staff Augmentation Supporting Key Industries in UAE",
    subtitle:
      "UAE's most competitive sectors are scaling through smart talent strategies, and so should yours. From DIFC fintech firms to government-backed projects, the businesses driving the UAE's digital economy are augmenting their teams rather than over-hiring. IT augmentation services for digital transformation in UAE businesses have become the most reliable way to stay on the roadmap without ballooning headcount.",
    items: [
      {
        id: "Fintech & Financial Services",
        title: "Fintech & Financial Services",
        body: "Companies seeking IT team augmentation for fintech UAE operations trust Shuru to deliver the specialised engineering talent needed to thrive in the DIFC ecosystem and the UAE's fast-growing digital banking sector.",
        bullets: [
          "Blockchain and smart contract developers",
          "Core banking system integrators",
          "Compliance and RegTech engineers",
          "API and payment gateway specialists",
        ],
        iconSvg: INDUSTRY_ICONS.finance,
      },
      {
        id: "Real Estate & PropTech",
        title: "Real Estate & PropTech",
        body: "Power your property platforms with tech talent built for UAE's high-velocity real estate market and digital-first buyer expectations.",
        bullets: [
          "Property listing and CRM platform developers",
          "GIS and mapping integration engineers",
          "AR/VR experience developers",
          "Data analytics and valuation engineers",
        ],
        iconSvg: INDUSTRY_ICONS.real_estate,
      },
      {
        id: "Healthcare & MedTech",
        title: "Healthcare & MedTech",
        body: "Build reliable, compliant healthcare technology with experienced engineers who understand UAE regulatory standards and patient data requirements.",
        bullets: [
          "EMR and hospital management system developers",
          "Telemedicine and remote monitoring engineers",
          "HIPAA/UAE data compliance specialists",
          "Health analytics and AI model developers",
        ],
        iconSvg: INDUSTRY_ICONS.healthcare,
      },
      {
        id: "Retail & eCommerce",
        title: "Retail & eCommerce",
        body: "Accelerate your digital commerce ambitions with engineers who can build, scale, and optimise high-performance eCommerce platforms.",
        bullets: [
          "e-Commerce platform and marketplace developers",
          "Mobile commerce (iOS/Android) engineers",
          "CRM and personalisation integration specialists",
          "Inventory and supply chain tech developers",
        ],
        iconSvg: INDUSTRY_ICONS.retail,
      },
      {
        id: "Government & Smart City",
        title: "Government & Smart City",
        body: "Support UAE's Vision 2031 digital agenda with experienced engineers capable of delivering secure, scalable public-sector digital products.",
        bullets: [
          "Smart city platform and IoT engineers",
          "Government portal and service digitalisation developers",
          "Cybersecurity and data sovereignty specialists",
          "AI and predictive analytics engineers",
        ],
        iconSvg: INDUSTRY_ICONS.logistics,
      },
      {
        id: "Startups & Scale-Ups",
        title: "Startups & Scale-Ups",
        body: "If you need to hire remote developers for UAE startup growth, Shuru makes it simple. Build fast, iterate faster, and scale without the burden of permanent overheads.",
        bullets: [
          "Full-stack developers for MVP builds",
          "DevOps and cloud infrastructure engineers",
          "UX/UI designers for growth-stage products",
          "CTO advisory and technical co-founders",
        ],
        iconSvg: INDUSTRY_ICONS.on_demand,
      },
    ],
  },

  cta_block_1: {
    title: "Ready to Scale Your Development Team?<br>Let’s Talk",
    email: "hello@shurutech.com",
  },

  our_benefits: {
    title: "Benefits of Hiring an IT Staff Augmentation Company in Dubai",
    cards: [
      {
        label: "Scale Your Team in Days",
        description:
          "Skip weeks of recruitment cycles. Shuru places pre-vetted IT professionals directly into your team within 72 hours of finalising your brief.",
        image: "/images/icons/startup.svg",
      },
      {
        label: "Reduce Hiring Costs",
        description:
          "Eliminate recruiter fees, onboarding costs, benefits, and redundancy risk. Pay only for the talent and time you actually need, nothing more.",
        image: "/images/icons/moneybag.svg",
      },
      {
        label: "Zero Management Overhead",
        description:
          "Your augmented team works inside your tools, your processes, and your sprint, with you setting the direction and Shuru handling all HR and operational logistics.",
        image: "/images/icons/files.svg",
      },
      {
        label: "Flexible Engagement",
        description:
          "Scale your team up or down as project scope changes with no minimum commitments or long-term contractual obligations tying your hands.",
        image: "/images/icons/resource-capacity.svg",
      },
      {
        label: "Faster Time-to-Market",
        description:
          "More skilled hands mean faster sprint delivery. Augmented teams consistently help UAE businesses shorten their product development cycles by 30–50%.",
        image: "/images/icons/insights.svg",
      },
      {
        label: "Deep UAE Market Knowledge",
        description:
          "Our developers and engineers understand the UAE's regulatory environment, business culture, and technical infrastructure, with no ramp-up time wasted on local context.",
        image: "/images/icons/workplace.svg",
      },
    ],
  },

  ways_of_engagement: {
    title: "Ways of Engagement",
    cards: [
      {
        header: "Hire Developers",
        body: "Hire developers in UAE qualified, skilled, and vetted for their technical expertise and business acumen, who integrate into your teams swiftly",
        icon: Users,
      },
      {
        header: "Dedicated Development Teams",
        body: "Get your dedicated development team that acts like your own to build an app, software, or scale your tech product.",
        icon: Layers,
      },
      {
        header: "Consulting CTO & CPO",
        body: "Turn your ideas into viable and market-fit digital products with expert guidance from our technical specialists, founders, and CTO.",
        icon: LightbulbIcon,
      },
    ],
  },

  engagement_models: {
    title: "Augment Your Team: Turn Talent Gaps into Growth Opportunities",
    cards: [
      {
        label: "Web Developers",
        description:
          "Partner with the best IT staff augmentation services company to onboard web developers who can work on the latest frameworks and technologies to build you intuitive web apps.",
        iconSvg: "/images/placeholders/WebDev.webp",
      },
      {
        label: "UX/UI Designers",
        description:
          "Get our staff augmentation solutions to hire top UX/UI designers who can craft appealing and responsive interfaces that attract and impress users. ",
        iconSvg: "/images/placeholders/uiux.webp",
      },
      {
        label: "DevOps Engineers",
        description:
          "Being a leading technology staff augmentation services company, we can get you the finest DevOps engineers to automate the development process and help you build and scale faster.",
        iconSvg: "/images/placeholders/teamOps.webp",
      },
      {
        label: "Mobile Developers",
        description:
          "Enhance your team's skills with dedicated IT staff augmentation solutions that provide access to pre-vetted mobile developers to build high-performance iOS and Android apps.",
        iconSvg: "/images/placeholders/mobileDev.webp",
      },
      {
        label: "Data Engineers",
        description:
          "Get IT staff augmentation services for enterprises to onboard quality data engineers who can use advanced analytics techniques to turn your raw data into actionable insights.",
        iconSvg: "/images/placeholders/dataEng.webp",
      },
      {
        label: "Software Testers",
        description:
          "Bring in QA testers to meticulously test your applications for bugs and inconsistencies, ensuring your system performs uninterrupted and offers a quality customer experience.",
        iconSvg: "/images/placeholders/SoftwareTester.webp",
      },
    ],
  },

  cta_block_2: {
    title: "Build Your Dream Tech Team. Get Top Talent from #ShuruTribe",
    email: "hello@shurutech.com",
  },

  faqs: {
    title: "FAQs",
    subtitle: "Still have questions? Let’s talk",
    items: [
      {
        q: "What is IT staff augmentation, and how does it work in UAE?",
        a: "IT staff augmentation is a flexible hiring model where you temporarily extend your in-house team with external IT professionals, without taking them on as permanent employees. In the UAE, this means you can onboard pre-vetted developers, engineers, or designers from Shuru's talent network, working directly within your team and processes. You retain full management control while Shuru handles all HR, compliance, and operational logistics.",
      },
      {
        q: "What is the difference between staff augmentation vs outsourcing UAE businesses should know?",
        a: "Understanding staff augmentation vs outsourcing UAE is key to choosing the right model. With outsourcing, you hand a project or function entirely to an external vendor who delivers independently. With staff augmentation, skilled professionals join your existing team, working under your direction, inside your tools, and as part of your daily standups. Augmentation gives you control; outsourcing gives you delegation. Most UAE businesses growing their tech products prefer augmentation for core development work.",
      },
      {
        q: "What is the cost of IT staff augmentation in UAE?",
        a: "The cost of IT staff augmentation in UAE varies based on technology, seniority level, and engagement duration. As a benchmark, augmentation typically costs 30–40% less than hiring a full-time equivalent when you factor in recruitment fees, benefits, office space, and redundancy risk. Shuru provides transparent, role-specific pricing. Speak to our team for a tailored quote.",
      },
      {
        q: "How quickly can Shuru place an IT resource in my team?",
        a: "Shuru's average time-to-onboard is 72 hours from brief finalisation. For standard technology roles, React, Node.js, Python, mobile, and DevOps, we typically have qualified candidates ready within the first 24 hours of receiving your requirements.",
      },
      {
        q: "Can I augment my team without hiring anyone permanently in Dubai?",
        a: "Yes, that's the core value of IT staff augmentation. You access the skills you need for exactly as long as you need them, with no permanent employment obligations. This is particularly valuable for UAE startups and project-driven businesses that need to scale fast without taking on long-term headcount risk.",
      },
      {
        q: "Does Shuru support Emiratisation compliance in its staffing model?",
        a: "Yes. Shuru understands the UAE's Emiratisation (Nationalisation) policy and builds talent strategies that help clients balance their technical hiring needs with their regulatory obligations. We advise on how staff augmentation fits within your broader workforce compliance framework.",
      },
      {
        q: "What technologies and roles does Shuru cover?",
        a: "Shuru covers the full spectrum of modern software development, from frontend (React, Vue, Angular) and backend (Node.js, Python, Java) to mobile (Flutter, React Native), DevOps (AWS, Azure, Kubernetes), data engineering, AI/ML, cybersecurity, and UX/UI design. If you need it built, we can find you the talent to build it.",
      },
      {
        q: "Do your developers work in our time zone and follow our processes?",
        a: "Yes. All Shuru-placed professionals work within your defined hours, use your project management tools (Jira, Linear, Notion, etc.), and participate fully in your sprint ceremonies, standups, retrospectives, planning sessions, and reviews. The goal is seamless integration, not a separate workstream.",
      },
    ],
  },

  whyUs: {
    heading: "Why Choose Shuru as Your IT Staff Augmentation Company in UAE?",
    items: [
      {
        title: "We Hire For You",
        blurb:
          "Every resource we place is matched specifically to your tech stack, team culture, and project context, not assigned because they're available on our roster.",
        icon: <UserPlus />,
      },
      {
        title: "Pre-Vetted. Ready to Ship.",
        blurb:
          "Every developer, designer, and engineer in the #ShuruTribe goes through a rigorous technical and behavioural vetting process before they ever join a client team.",
        icon: <Handshake />,
      },
      {
        title: "GCC-Wide Talent Network",
        blurb:
          "With professionals across Dubai, Abu Dhabi, Sharjah, and the broader Gulf Cooperation Council, we give you geographic flexibility without compromising on quality.",
        icon: <LucideShare2 />,
      },
      {
        title: "Speed that Matches UAE's Business Pace",
        blurb:
          "Dubai doesn't wait. Neither do we. From brief to first developer onboarded in a few days, across any technology or seniority level.",
        icon: <Rocket />,
      },
      {
        title: "True Team Integration, Not Just Outsourcing",
        blurb:
          "Our talent works inside your systems, attends your standups, and operates fully within your agile workflows, making them indistinguishable from your in-house team.",
        icon: <Blocks />,
      },

      {
        title: "Founders & CTOs in Your Corner",
        blurb:
          "Shuru's leadership team includes experienced founders and technical executives. When you need more than a developer, we bring strategic technology thinking to the table.",
        icon: <Award />,
      },
    ],
  },
};
