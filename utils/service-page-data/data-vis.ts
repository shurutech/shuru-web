import { TECH_STACK_ICONS } from "../icons-svg";
import { Service } from "../types";

export const DATA_VISULISATION: Service = {
  metadata: {
    title: "Data Analytics Services Company",
    description:
      "Unlock insights with Shuru, a top data analytics company delivering AI-driven solutions for smarter business growth.",
  },
  // C1
  landing: {
    // only title and subtitle have to be changed
    title: "Data Analytics & Visualization Services",
    subtitle:
      "Analytics that uncover trends, spot risks, and drive smarterstrategies.",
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
    title: "Insights That Inspire Action.",
    body: "Our data analytics & visualization services help businesses identify trends, spot market shifts, and monitor product performance, all to stay ahead of their competitors. Get insights that create business impact.",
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
        label: "Data Analytics Services",
        description:
          "Gather, clean, and analyze data from multiple sources to drive smarter decisions and optimize operations.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-no-axes-combined-icon lucide-chart-no-axes-combined"><path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/></svg>`,
      },
      {
        label: "Data Visualization",
        description:
          "Turn complex information into intuitive dashboards to spot patterns and communicate insights with clarity.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-pie-icon lucide-chart-pie"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/></svg>`,
      },
      {
        label: "Business Intelligence (BI)",
        description:
          "Get a 360° view of your operations to identify your weak spots and make decisions backed by data.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-binoculars-icon lucide-binoculars"><path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/></svg>`,
      },
      {
        label: "Descriptive Analytics",
        description:
          "Track past performance and uncover the root causes of trends, so you’re always learning from your data and making better-informed decisions.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-notebook-pen-icon lucide-notebook-pen"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>`,
      },
      {
        label: "Predictive Analytics",
        description:
          "Forecast outcomes, spot risks, and seize opportunities, so your business is always prepared for what’s next, not just reacting to what’s now.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up-down-icon lucide-trending-up-down"><path d="M14.828 14.828 21 21"/><path d="M21 16v5h-5"/><path d="m21 3-9 9-4-4-6 6"/><path d="M21 8V3h-5"/></svg>`,
      },
    ],
  },
  // C4
  data_points: {
    // heading
    title: "Data Analytics Tailored to Your Business KPIs",
    // the middle text
    subtitle:
      "Empowering decisions with real-time analytics and intuitive reports.",
    // body
    desc: "We help reveal critical, complex data to business stakeholders in easy-to-understand language to align strategies towards achieving goals.",
    bars: [
      // text is the text that goes in the bar
      // fill value is what percent of bar is blue
      {
        text: "77% Enhanced Decision Making",
        fill_value: "77%",
      },
      {
        text: "65% Analysis Time Reduction",
        fill_value: "65%",
      },
      {
        text: "75% Better Data Visibility",
        fill_value: "75%",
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
      "Explore how our teams have helped businesses across the globe turn their visions into successful tech products and brands.",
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
        title: "Unified View",
        subtitle: "Combine data from multiple sources.",
      },
      {
        title: "Smart Decisions",
        subtitle: "Make faster, more informed choices.",
      },
      {
        title: "Cost Efficiency",
        subtitle: "Reduce spend via process improvements.",
      },
      {
        title: "Customer Insights",
        subtitle: "Understand behaviors and preferences deeply.",
      },
      {
        title: "Data Innovation",
        subtitle: "Drive products with marketing intelligence.",
      },
      {
        title: "Risk Management",
        subtitle: "Strengthen detection and mitigation strategies.",
      },
    ],
  },
  // C8
  industry: {
    // the left side heading is title
    // the left side heading is title
    title: "Data Analytics Services Tailored for Your Industry Use Case",
    // leave empty as we dont want a small subtext above the title
    subtitle: "",
    // the right side body
    body: "Our data visualization consulting services turn overwhelming data into clear, actionable insights with custom dashboards, interactive reports, and analytics tools designed for different industry use cases.",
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
    grid_title: "Our Expertise In Data Analytics Tech Stack",
    // skip stack data changes as it's going to be same as current website
    stack_data: [
      {
        name: "Warehouses & Data Lakes",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.big_query,
            title: "Google BigQuery",
          },
          {
            iconSvg: TECH_STACK_ICONS.google_cloud,
            title: "Google Cloud",
          },
          {
            iconSvg: TECH_STACK_ICONS.mysql,
            title: "MySQL",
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
        name: "ETL/Orchestration",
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
        name: "Visualisation Libraries",
        data: [
          {
            iconSvg: TECH_STACK_ICONS.numpy,
            title: "NumPy",
          },
          {
            iconSvg: TECH_STACK_ICONS.pandas,
            title: "Pandas",
          },
          {
            iconSvg: TECH_STACK_ICONS.matplot,
            title: "Matplotlib",
          },
          {
            iconSvg: TECH_STACK_ICONS.jupyter,
            title: "Jupyter",
          },
          {
            iconSvg: TECH_STACK_ICONS.matlab,
            title: "MATLAB",
          },
        ],
      },
      {
        name: "Dashboards & Observability",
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
            iconSvg: TECH_STACK_ICONS.streamlit,
            title: "StreamLit",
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
    title: "Our Data Visualization & Analytics Process",
    // add subtitle only if necessary, otherwise leave as it is
    subtitle: "",
    cards: [
      // header in each entry refers to card title and body is description
      // do not edit iconSvg
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>`,
        title: "Identify Objectives",
        id: 1,
        subtext:
          "Our data visualization consultants understand your business challenges and goals to ensure that the data solutions align with your needs.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-group-icon lucide-group"><path d="M3 7V5c0-1.1.9-2 2-2h2"/><path d="M17 3h2c1.1 0 2 .9 2 2v2"/><path d="M21 17v2c0 1.1-.9 2-2 2h-2"/><path d="M7 21H5c-1.1 0-2-.9-2-2v-2"/><rect width="7" height="5" x="7" y="7" rx="1"/><rect width="7" height="5" x="10" y="12" rx="1"/></svg>`,
        title: "Gather Relevant Data",
        id: 2,
        subtext:
          "Our team collects relevant data from multiple sources while ensuring that the data is reliable and up-to-date as per your business domain.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"
viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.2" stroke-
linecap="round" stroke-linejoin="round" class="lucide lucide-laptop-icon lucide-laptop">
<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9
1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path
d="M20.054 15.987H3.946"/></svg>`,
        title: "Study Data Insights",
        id: 3,
        subtext:
          "In the next step, our data analysts will review the data to extract key insights, patterns, and trends relevant to your business use case so you can take strategic decisions better.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-tool-case-icon lucide-tool-case"><path d="M10 15h4"/><path d="m14.817 10.995-.971-1.45 1.034-1.232a2 2 0 0 0-2.025-3.238l-1.82.364L9.91 3.885a2 2 0 0 0-3.625.748L6.141 6.55l-1.725.426a2 2 0 0 0-.19 3.756l.657.27"/><path d="m18.822 10.995 2.26-5.38a1 1 0 0 0-.557-1.318L16.954 2.9a1 1 0 0 0-1.281.533l-.924 2.122"/><path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>`,
        title: "Select The Right Tools",
        id: 4,
        subtext:
          "Our team selects the best tools, tech stack, technologies, and methods applicable to refine and reorganize the data for effective analysis.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-down-az-icon lucide-arrow-down-a-z"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/><path d="M15 14h5l-5 6h5"/></svg>`,
        title: "Refine Data",
        id: 5,
        subtext:
          "We start with cleaning, processing, and structuring the data to achievebetter visibility and clarity, which facilitates easy interpretation for decision-makers.",
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#154580" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-pen-icon lucide-clipboard-pen"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5.5"/><path d="M4 13.5V6a2 2 0 0 1 2-2h2"/><path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>`,
        title: "Create Dashboard",
        id: 6,
        subtext:
          "Our data visualization solutions bring to light key trends, patterns, and facts from raw data, helping executives plan the best course of action for the business.",
      },
    ],
  },
  // c11
  why_choose_us: {
    // if same for all pages, do not make changes, otherise change only title, desc and list
    // do not edit img
    title: "Why Choose Shuru as Your Data Visualization & Analytics Company?",
    desc: "Shuru stands as a leading provider of data analytics & visualization services, helping you make faster and smarter decisions with data you can trust and understand. When you partner with us, you get a vetted team handpicked by our founders who believe in being accountable, credible, and of integrity.",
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
    title: "Let’s make some sense out of your data.",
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
        q: "What does a data analytics and visualization services company do?",
        a: "A data analytics and visualization services company collects, processes, and analyzes raw data into actionable insights using dashboards and reports. This enables faster and more effective business decision making.",
      },
      {
        q: "What is data analytics vs business intelligence vs data visualization?",
        a: "Data analytics focuses on discovering patterns and insights in data. Business intelligence focuses on reporting and performance tracking. Data visualization focuses on presenting insights visually for easier understanding.",
      },
      {
        q: "When should a company invest in data analytics and dashboards?",
        a: "Companies should invest when data grows faster than decision making, reports become inconsistent, or teams lack real time visibility into performance and outcomes.",
      },
      {
        q: "What types of data can you analyze structured semi structured or unstructured?",
        a: "We build systems that collect, categorize, and analyze structured, semi structured, and unstructured data from multiple sources to generate meaningful insights.",
      },
      {
        q: "How do dashboards support executives and operational teams differently?",
        a: "Dashboards give executives high level views of KPIs and trends for strategic decisions, while operational teams get granular and real time metrics to monitor performance and take immediate action.",
      },
      {
        q: "What KPIs or metrics do you help organizations track?",
        a: "We help track financial performance, customer support, marketing, sales, product growth, team efficiency, and operational metrics to identify strengths, gaps, and growth opportunities.",
      },
      {
        q: "Do you build real time and interactive dashboards?",
        a: "Yes. We build real time and interactive dashboards that allow filtering, drill downs, and continuous performance monitoring as data changes.",
      },
      {
        q: "Can you customize dashboards for different roles and teams?",
        a: "Yes. We tailor dashboards by role and team so users only see data relevant to their responsibilities, improving focus and decision quality.",
      },
      {
        q: "Why outsource data analytics and visualization services to Shuru instead of building in house?",
        a: "Outsourcing to Shuru avoids the high cost and complexity of building analytics teams in house. You get faster access to reliable insights, scalable dashboards, and expert execution without heavy investment.",
      },
    ],
  },
};
