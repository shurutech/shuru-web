import { TECH_STACK_ICONS } from "../icons-svg";
import { Service } from "../types";

export const CLOUD_DEVOPS: Service = {
  metadata: {
    title: "Cloud & DevOps Services Company",
    description:
      "Optimize infrastructure and streamline workflows with our Cloud & DevOps services ensuring business agility, sustainability, and resilience.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "Cloud & DevOps Services",
    subtitle:
      "Secure, efficient cloud architecture and DevOps practices that scale with your business.",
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
    title: "Intelligent Infrastructure Smarter Ops",
    body: "Unlock the full power of cloud computing and agile infrastructure with our Cloud and DevOps services. Manage scalable cloud environments, ship features faster, automate security audits, and keep your apps running smoothly with 24x7 DevOps support.",
    subtitle: "",
    bgType: "dark",
  },
  // C3
  service_section: {
    title: "Our Cloud and Devops Offerings",
    data: [
      // each label in this is the card title and description for body
      // iconSvg : no change
      {
        label: "Cloud Application Development",
        description:
          "Design and build scalable, resilient cloud-native applications tailored to your business goals.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
      },
      {
        label: "Cloud Migration Services",
        description:
          "Migrate with confidence and minimal downtime using our Cloud and DevOps services.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folder-sync-icon lucide-folder-sync"><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5"/><path d="M12 10v4h4"/><path d="m12 14 1.535-1.605a5 5 0 0 1 8 1.5"/><path d="M22 22v-4h-4"/><path d="m22 18-1.535 1.605a5 5 0 0 1-8-1.5"/></svg>`,
      },
      {
        label: "Azure Devops",
        description:
          "Achieve faster release cycles with integrated planning and operations on Microsoft’s cloud platform.",
        iconSvg: `<svg width="60" height="60" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="none"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" stroke-width="0.1"></g><g id="SVGRepo_iconCarrier"> <g fill="currentColor"> <path d="M7.47 12.412l3.348-.592.031-.007-1.722-2.049a291.474 291.474 0 01-1.723-2.058c0-.01 1.779-4.909 1.789-4.926a788.95 788.95 0 012.934 5.066l2.95 5.115.023.039-10.948-.001 3.317-.587zM.9 11.788c0-.003.811-1.412 1.803-3.131L4.507 5.53l2.102-1.764C7.765 2.797 8.714 2 8.717 2a.37.37 0 01-.033.085L6.4 6.981 4.16 11.789l-1.63.002c-.897.001-1.63 0-1.63-.003z"></path> </g> </g></svg>`,
      },
      {
        label: "AWS Devops",
        description:
          "Optimize delivery workflows and reduce manual overhead across your AWS stack.",
        iconSvg: `<svg width="60" height="60" viewBox="1 1 46 46" xmlns="http://www.w3.org/2000/svg" fill="currentColor" stroke="currentColor" stroke-width="1"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>aws</title> <g id="Layer_2" data-name="Layer 2"> <g id="invisible_box" data-name="invisible box"> <rect width="48" height="48" fill="none"></rect> <rect width="48" height="48" fill="none"></rect> </g> <g id="icons_Q2" data-name="icons Q2"> <g> <path d="M14.4,20.6a5.1,5.1,0,0,0,.2,1.3l.4,1a.4.4,0,0,1,.1.3c0,.2-.1.3-.2.5l-1,.6h-.3a.6.6,0,0,1-.5-.2,1.8,1.8,0,0,1-.5-.7,5.6,5.6,0,0,1-.5-.8,5.4,5.4,0,0,1-4.3,2,4,4,0,0,1-2.9-1.1,3.8,3.8,0,0,1-1.1-2.8,3.9,3.9,0,0,1,1.4-3,5.2,5.2,0,0,1,3.5-1.1h1.6l1.7.3V16a3.5,3.5,0,0,0-.7-2.3A3.8,3.8,0,0,0,8.9,13l-1.6.2-1.6.5-.5.2H5c-.2,0-.3-.2-.3-.5v-.7a.7.7,0,0,1,.1-.5l.4-.3A7.5,7.5,0,0,1,7,11.3,9.1,9.1,0,0,1,9.3,11a5.5,5.5,0,0,1,3.9,1.2,4.9,4.9,0,0,1,1.2,3.6v4.8ZM8.5,22.8l1.5-.3a4.2,4.2,0,0,0,1.4-.9,3.1,3.1,0,0,0,.5-1c0-.3.1-.7.1-1.2v-.6l-1.3-.3H9.3a3.4,3.4,0,0,0-2.2.6,2.1,2.1,0,0,0-.7,1.7,2.1,2.1,0,0,0,.5,1.5A2.1,2.1,0,0,0,8.5,22.8Zm11.7,1.6a.6.6,0,0,1-.5-.2.9.9,0,0,1-.4-.6L15.9,12.3a1.8,1.8,0,0,1-.1-.6.3.3,0,0,1,.3-.3h2a1.6,1.6,0,0,1,.3.6l2.5,9.7,2.3-9.7a.8.8,0,0,1,.2-.6h2.4l.3.6,2.3,9.8,2.5-9.8.3-.6h1.9c.3,0,.4.1.4.3V12c0,.1-.1.2-.1.3L29.8,23.7a.6.6,0,0,1-.3.5l-.5.2H27.7a.7.7,0,0,1-.8-.8l-2.3-9.4-2.3,9.4a.8.8,0,0,1-.2.6l-.6.2Zm18.8.4a8.3,8.3,0,0,1-2.2-.3l-1.7-.6a1.1,1.1,0,0,1-.5-.4c0-.1-.1-.3-.1-.4v-.8a.4.4,0,0,1,.4-.4h.2l.4.2,1.6.5,1.8.2a4.1,4.1,0,0,0,2.1-.5,1.6,1.6,0,0,0,.8-1.4,1.5,1.5,0,0,0-.4-1,3.5,3.5,0,0,0-1.5-.8l-2.1-.7A4.6,4.6,0,0,1,35.4,17a3.6,3.6,0,0,1-.7-2.2,2.9,2.9,0,0,1,.4-1.6,2.9,2.9,0,0,1,1-1.2l1.6-.8,1.8-.2h1.9l.9.3.6.2c.2.1.3.3.4.4a.7.7,0,0,1,.1.5v.7c0,.3-.1.4-.3.4a.6.6,0,0,1-.5-.2,8.8,8.8,0,0,0-2.9-.5,3.6,3.6,0,0,0-1.9.4,1.4,1.4,0,0,0-.7,1.3,1.4,1.4,0,0,0,.5,1,2.9,2.9,0,0,0,1.6.8l2,.7a4,4,0,0,1,2.3,1.4,3.1,3.1,0,0,1,.7,2,4.3,4.3,0,0,1-.4,1.7,3.5,3.5,0,0,1-1.1,1.3,3,3,0,0,1-1.6.8A4.9,4.9,0,0,1,39,24.8Z"></path> <path d="M41.8,31.9C37,35.4,30,37.3,24,37.3A32.1,32.1,0,0,1,2.2,29c-.5-.4,0-1,.5-.6a44,44,0,0,0,21.8,5.8,45.2,45.2,0,0,0,16.6-3.4C41.9,30.4,42.6,31.3,41.8,31.9Zm2-2.3c-.6-.8-4.1-.4-5.6-.2s-.6-.4-.2-.7c2.8-1.9,7.3-1.3,7.8-.7s-.1,5.2-2.7,7.4c-.4.3-.8.1-.6-.3S44.4,30.4,43.8,29.6Z"></path> </g> </g> </g> </g></svg>`,
      },
      {
        label: "Google Cloud DevOps",
        description:
          "Streamline development, testing, and deployment, combining Google's serverless technologies.",
        iconSvg: `<svg fill="currentColor" width="64px" height="64px" viewBox="0 0 256.00 256.00" id="Flat" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="25.6"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" stroke-width="8"> <path d="M128,220A92,92,0,1,1,193.05383,62.9458a4.00018,4.00018,0,1,1-5.657,5.65723A83.999,83.999,0,1,0,211.906,132H128a4,4,0,0,1,0-8h88a4.00012,4.00012,0,0,1,4,4A92.10416,92.10416,0,0,1,128,220Z"></path> </g><g id="SVGRepo_iconCarrier"> <path d="M128,220A92,92,0,1,1,193.05383,62.9458a4.00018,4.00018,0,1,1-5.657,5.65723A83.999,83.999,0,1,0,211.906,132H128a4,4,0,0,1,0-8h88a4.00012,4.00012,0,0,1,4,4A92.10416,92.10416,0,0,1,128,220Z"></path> </g></svg>`,
      },
      {
        label: "DevOps Services",
        description:
          "We deliver secure, scalable, and high-performing DevOps services tailored to your infrastructure needs.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-workflow-icon lucide-workflow"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>`,
      },
    ],
  },
  // C4
  data_points: {
    // heading
    title: "Faster Releases, Lower Downtime, Smarter Ops",
    // the middle text
    subtitle: "Build, Scale, and Evolve without hitting pause with Shuru.",
    // body
    desc: "We bring together development and operations with tools, automation, and collaboration that help you release more frequently, recover faster, and innovate with confidence.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "61% Delivery Quality Improvement",
        fill_value: "61%",
      },
      {
        text: "83% Increased Business Value",
        fill_value: "83%",
      },
      {
        text: "65% Faster time-to-market",
        fill_value: "65%",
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
      "Get a glimpse of our successfully delivered projects that have helped our clients achieve their business goals. Explore the saga of turning business challenges into stories of success.",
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
        title: "Faster Updates",
        subtitle: "Continuous integration enables quicker rollouts.",
      },
      {
        title: "Clean Code",
        subtitle: "Automation eliminates complexity and chaos.",
      },
      {
        title: "Secure Systems",
        subtitle: "Cloud protocols ensure safety and audits.",
      },
      {
        title: "Flexible Scaling",
        subtitle: "Easily expand or shrink infrastructure anytime.",
      },
      {
        title: "Auto Deployment",
        subtitle: "Less manual work, fewer errors, efficient releases.",
      },
      {
        title: "Quick Launch",
        subtitle: "Streamlined processes reduce time-to-market.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    title: "DevOps & Cloud Solutions for Industries",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "Our cloud and DevOps engineering services are here to transform businesses across multiple domains to help them meet the growing demands, stay agile to changing technology, achieve efficiency, and grow sustainably. Whether you are building a new product or migrating a legacy system, our Cloud & DevOps team can handle projects of all complexities, so you experience zero downtime and seamless functioning.",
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
    grid_title: "Our Expertise In Cloud & DevOps Tech Stack",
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
        name: "CI/CD & Automation",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.jenkins,
            title: "Jenkins",
          },
          {
            iconSvg: TECH_STACK_ICONS.gh_actions,
            title: "Github Actions",
          },
          {
            iconSvg: TECH_STACK_ICONS.gitlab,
            title: "GitLab CI/CD",
          },
          {
            iconSvg: TECH_STACK_ICONS.circle_ci,
            title: "CircleCI",
          },
          {
            iconSvg: TECH_STACK_ICONS.bamboo,
            title: "Bamboo",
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
      {
        name: "Infrastructure-as-Code",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.terraform,
            title: "Terraform",
          },
          {
            iconSvg: TECH_STACK_ICONS.ansible,
            title: "Ansible",
          },
          {
            iconSvg: TECH_STACK_ICONS.helm,
            title: "Helm",
          },
          {
            iconSvg: TECH_STACK_ICONS.packer,
            title: "Packer",
          },
          {
            iconSvg: TECH_STACK_ICONS.vagrant,
            title: "Vagrant",
          },
        ],
      },
      {
        name: "Monitoring & Observability",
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
    ],
  },
  // C10
  our_approach: {
    // make changes if this agile section will change for every other page
    // title in center
    title: "How We Work?",
    // add subtitle only if necessary, otherwise leave as it is
    subtitle: "",
    cards: [
      // header in each entry refers to card title and body is description
      // do not edit iconSvg
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#153580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-binoculars-icon lucide-binoculars"><path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/></svg>`,
        title: "Discovery Phase",
        id: 1,
        subtext:
          "We schedule meetings with you and your product team to understand the current state of your challenges, requirements, and functioning. We then analyze the current setup and come up with a roadmap for cloud migration and DevOps solutions.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#153580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-laptop-icon lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>`,
        title: "System Design",
        id: 2,
        subtext:
          "As a part of our cloud and DevOps services, we focus on improving the quality of the current network components. Our team starts by identifying the existing bottlenecks, optimizing the component functionalities, and activating fault tolerance.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#153580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hammer-icon lucide-hammer"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></svg>`,
        title: "Build",
        id: 3,
        subtext:
          "Our developers use tools like Kubernetes, Docker, Bitbucket, and others to build individual development and test environments. This creates replicas of the production environment and accelerates the process to build, test, and deploy faster.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#153580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-workflow-icon lucide-workflow"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>`,
        title: "CI/CD",
        id: 4,
        subtext:
          "We then work on enabling CI/CD pipelines that automatically build, test, and deploy changes to the application code. This ensures that you can easily add new features and updates to the application without affecting its performance.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"
viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-
linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-
cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5 17.743A7 7 0 1 1 15.71
10h1.79a4.5 4.5 0 0 1 1.5 8.742"/></svg>`,
        title: "Deployment",
        id: 5,
        subtext:
          "The next step is to configure cloud resources using automation tools and scripts. This automated deployment process ensures consistency, repeatability, and scalability while reducing errors and boosting your product’s time-to-market.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"
viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-
linecap="round" stroke-linejoin="round" class="lucide lucide-headset-icon lucide-
headset"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1
18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0
1-4 4h-5"/></svg>`,
        title: "Technical Team Support",
        id: 6,
        subtext:
          "Post-launch, our efforts are dedicated to bug fixes, performance optimization, license renewal, and feature additions. This ensures that your application runs smoothly, has zero downtime, and meets the demands of the dynamic customer or market sentiments.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // if same for all pages, do not make changes, otherise change only title, desc and list
    // do not edit img
    title: "Why Choose Shuru as Your Cloud & DevOps Services Company?",
    desc: "Shuru is a leading Cloud and DevOps service provider helping companies build quality software products faster, deploy in minutes, and set up an agile infrastructure to meet the growing demands. When you partner with us, you get a founder-curated team of experts with exceptional technical knowledge, experience working on complex projects, and high-grade work ethics. They quickly integrate into your working module, act like your own, and help you grow, scale, and succeed.",
    img: "/images/why-shuru-services.jpg",
    // this list will be rendered with a tick sign at the end, 4 items max
    // will work with more but might look out of place with image not being tall enough
    list: [
      "Top 1% Technical Talent",
      "Expert Disaster Recovery",
      "Flexible Hiring Models",
      "Core Expertise in Cloud Platforms",
    ],
  },

  // C13
  join_us: {
    // only edit text
    title:
      "Ready to future-proof your infrastructure with cloud-native architecture for agility and uptime?",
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
        q: "What does a cloud and DevOps services company do?",
        a: "A cloud and DevOps services company designs, manages, and migrates cloud infrastructure while automating software delivery. This includes cloud architecture, CI CD pipelines, infrastructure as code, monitoring, and security.",
      },
      {
        q: "Can you modernize legacy infrastructure and applications?",
        a: "Yes. We modernize legacy infrastructure and applications by improving architecture, migrating to the cloud, applying containerization, and introducing automated testing to improve scalability, performance, and efficiency.",
      },
      {
        q: "Why outsource cloud and DevOps services to Shuru instead of building in house?",
        a: "Building cloud and DevOps capabilities in house is costly and complex. Outsourcing to Shuru provides efficient systems, streamlined DevOps practices, effortless cloud management, and faster delivery without heavy investment.",
      },
      {
        q: "How long does a cloud migration or DevOps setup take?",
        a: "Timelines depend on complexity and scale. Most cloud migrations or DevOps setups take a few weeks to a few months, starting with assessment and planning.",
      },
      {
        q: "How do you automate testing deployments and rollbacks?",
        a: "We automate testing, deployments, and rollbacks using CI CD pipelines, infrastructure as code, and version controlled workflows to ensure reliable and repeatable releases.",
      },
      {
        q: "What DevOps tools and technologies do you use?",
        a: "We use AWS, Azure, GCP, Docker, Kubernetes, Terraform, Jenkins, GitHub Actions, GitLab CI, and modern monitoring platforms based on project requirements.",
      },
      {
        q: "Do you build CI CD pipelines?",
        a: "Yes. We build secure and efficient custom CI CD pipelines that automate testing, development, and deployment to streamline the SDLC and accelerate delivery.",
      },
    ],
  },
};
