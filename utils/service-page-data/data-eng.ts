import { TECH_STACK_ICONS } from "../icons-svg";
import { Service } from "../types";

export const DATA_ENGINEERING: Service = {
  metadata: {
    title: "Data Engineering Services Company",
    description:
      "Unlock smarter analytics with trusted data engineering company, designing reliable data pipelines for faster decisions and stronger insights.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "Data Engineering Services",
    subtitle:
      "Build fast, flexible, and secure data workflows for smarter systems.",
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
    title: "Data-Ready Infrastructure for Tomorrow.",
    body: "Turn data chaos into clarity. Our data engineering consulting services and solutions are focused on helping you meet your data goals and get remarkable results for your business. From batch ETL pipelines to enterprise data strategy and architectures, we are experts in building top-notch data platforms that fuel your business intelligence.",
    subtitle: "",
    bgType: "dark",
  },
  // C3
  service_section: {
    data: [
      // each label in this is the card title and description for body
      // iconSvg : no change
      {
        label: "Data Architecture",
        description:
          "Our data engineering consulting services help you design cloud-native data ecosystems.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers2-icon lucide-layers-2"><path d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z"/><path d="m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845"/></svg>`,
      },
      {
        label: "Data Pipeline",
        description:
          "Build data pipelines that extract, transform, and deliver data to centralized destinations.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-left-icon lucide-arrow-right-left"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>`,
      },
      {
        label: "Data Integration Services",
        description:
          "Streamline the flow of data across CRMs, ERPs, and other apps for smooth sharing and interactions.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cable-icon lucide-cable"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`,
      },
      {
        label: "Big Data",
        description:
          "We architect and deploy scalable platforms to manage high-volume, high-velocity data.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database-icon lucide-database"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
      },
      {
        label: "Data Warehouse Services",
        description:
          "We optimize cloud data warehouses that enable fast and reliable analytics for better decision-making.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-warehouse-icon lucide-warehouse"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/></svg>`,
      },
      {
        label: "ETL Services",
        description:
          "Our engineers build high-performance ETL pipelines using tools like Airflow and Fivetran.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-workflow-icon lucide-workflow"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>`,
      },
      {
        label: "Customer Data Platform",
        description:
          "We enable real-time personalization and segmentation to improve user experience.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake-icon lucide-handshake"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
      },
      {
        label: "Data Lake Consulting",
        description:
          "Design and manage modern data lakes that scale across cloud environments seamlessly.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text-icon lucide-message-square-text"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg>`,
      },
      {
        label: "Data Migration Services",
        description:
          "Our data engineering services handle complex orchestration to ensure system compatibility.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hard-drive-upload-icon lucide-hard-drive-upload"><path d="m16 6-4-4-4 4"/><path d="M12 2v8"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 18h.01"/><path d="M10 18h.01"/></svg>`,
      },
    ],
    title: "Our Offerings",
  },
  // C4
  data_points: {
    // heading
    title: "Your Data. Engineered for Impact.",
    // the middle text
    subtitle:
      "Clean, reliable, and real-time data for smarter decision-making.",
    // body
    desc: "We are a data engineering company helping organizations turn fragmented, messy, and underutilized data into a strategic asset.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "60% Faster Data Processing",
        fill_value: "60%",
      },
      {
        text: "40% Reduced Data Infrastrcuture costs",
        fill_value: "40%",
      },
      {
        text: "99% Improved Data Quality",
        fill_value: "99%",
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
      "Explore how our IT solutions have helped clients meet their business goals.",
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
        title: "Smarter Decisions",
        subtitle: "Turn insights into faster business actions.",
      },
      {
        title: "Easy Access",
        subtitle: "Centralized systems enable smooth data flow.",
      },
      {
        title: "Secure Compliance",
        subtitle: "Strong governance ensures safety and trust.",
      },
      {
        title: "Higher Efficiency",
        subtitle: "Automation reduces waste and boosts productivity.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    title: "Modern Data Engineering, Built to Transform Industries",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "We architect future-ready data systems that power innovation across industries. Our data engineering services align your data infrastructure to your business goals so you get speed, clarity, accuracy, and efficiency.",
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
        name: "Data Integration & Orchestration",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.airflow,
            title: "Apache Airflow",
          },
          {
            iconSvg: TECH_STACK_ICONS.dataflow,
            title: "Google Dataflow",
          },
          {
            iconSvg: TECH_STACK_ICONS.azure_data_factory,
            title: "Azure Data Factory",
          },
          {
            iconSvg: TECH_STACK_ICONS.dbt,
            title: "Data Build Took (dbt)",
          },
          {
            iconSvg: TECH_STACK_ICONS.fivetran,
            title: "Fivetran",
          },
        ],
      },
      {
        name: "Data Analytics & Insights",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.redshift,
            title: "Amazon Redshift",
          },
          {
            iconSvg: TECH_STACK_ICONS.big_query,
            title: "Google BigQuery",
          },
          {
            iconSvg: TECH_STACK_ICONS.tableau,
            title: "Tableau",
          },
          {
            iconSvg: TECH_STACK_ICONS.bi,
            title: "Power BI",
          },
          {
            iconSvg: TECH_STACK_ICONS.looker,
            title: "Looker",
          },
        ],
      },
    ],
  },
  // C10
  our_approach: {
    // make changes if this agile section will change for every other page
    // title in center
    title: "Our Approach to Data Engineering",
    // add subtitle only if necessary, otherwise leave as it is
    subtitle: "",
    cards: [
      // header in each entry refers to card title and body is description
      // do not edit iconSvg
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package-plus-icon lucide-package-plus"><path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/></svg>`,
        title: "Data Generation",
        id: 1,
        subtext:
          "We start by understanding your objectives, identifying data sources, and assessing your requirements to create a roadmap proposing your data landscape.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database-icon lucide-database"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
        title: "Data Storage",
        id: 2,
        subtext:
          "Our engineers design scalable and secure infrastructure with authorized access and select the right tech stack to securely store and organize your data.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hard-drive-download-icon lucide-hard-drive-download"><path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 18h.01"/><path d="M10 18h.01"/></svg>`,
        title: "Data Ingestion",
        id: 3,
        subtext:
          "We build robust pipelines that ingest data from various sources while ensuring that it’s accurate and reliable for your data foundation.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-refresh-ccw-icon lucide-refresh-ccw"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
        title: "Data Transformation",
        id: 4,
        subtext:
          "Our team converts high-quality raw data into assets for your business, with access authorization, standardized structure, and machine learning capabilities.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-server-icon lucide-server"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>`,
        title: "Data Serving",
        id: 5,
        subtext:
          "We build and optimize secure data delivery layers, dashboards, APIs, and real-time access points, so teams can trust what they see and act on it fast.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // if same for all pages, do not make changes, otherise change only title, desc and list
    // do not edit img
    title: "Why choose Shuru as your Data Engineering Company?",
    desc: "Shuru is a leading data engineering company that helps businesses solve complex data challenges through data strategy, consulting, migration, and other data solutions. Our founders believe in accountability, so you get founder-curated team of vetted data engineers, analysts, and developers to reimagine your data infrastructure as per your business goals.",
    img: "/images/why-shuru-services.jpg",
    // this list will be rendered with a tick sign at the end, 4 items max
    // will work with more but might look out of place with image not being tall enough
    list: [
      "Top 1% Technical Talent",
      "Founder-Led Expertise",
      "Flexible Hiring Models",
      "Chaos to Engineered Clarity",
    ],
  },

  // C13
  join_us: {
    // only edit text
    title: "Got Data Problems?<br />Get Clean & Connected Data Infrastructure",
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
        q: "What does a data engineering services company do?",
        a: "A data engineering services company designs, builds, and manages data infrastructure that collects, processes, and delivers reliable data for analytics, AI, and business decision making. This includes data pipelines, storage systems, and modern data platforms.",
      },
      {
        q: "What is data engineering vs data science vs analytics?",
        a: "Data engineering focuses on building and maintaining data pipelines and platforms. Data science focuses on modeling and prediction. Data analytics focuses on reporting and insights. Data engineering provides the foundation for both.",
      },
      {
        q: "Do you build data pipelines data lakes and data warehouses?",
        a: "Yes. We design and build scalable data pipelines, centralized data lakes, and analytics ready data warehouses aligned with your business and data requirements.",
      },
      {
        q: "Do you design cloud native data architectures?",
        a: "Yes. We design cloud native data architectures on AWS, Azure, and GCP that are secure, scalable, and optimized for performance and cost.",
      },
      {
        q: "How do you ensure data quality and consistency?",
        a: "We implement automated validation checks, schema enforcement, monitoring, and data observability to maintain data accuracy, freshness, and consistency across systems.",
      },
      {
        q: "What is your data engineering delivery process?",
        a: "Our delivery process includes data discovery, architecture design, pipeline development, testing, deployment, and ongoing monitoring using Agile best practices.",
      },
      {
        q: "How much do data engineering services cost?",
        a: "Costs depend on data complexity, scale, tools, and timelines. Engagements range from small pilot projects to long term data platform implementations.",
      },
      {
        q: "Why outsource data engineering to Shuru instead of building in house?",
        a: "Outsourcing to Shuru provides access to experienced data engineers, proven architectures, and faster delivery without hiring overhead. We help reduce risk, cost, and time to value.",
      },
    ],
  },
};
