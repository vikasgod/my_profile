export const skills = [
  ["React.js", "Frontend"],
  ["Next.js", "Frontend"],
  ["JavaScript", "Frontend"],
  ["TypeScript", "Frontend"],
  ["Node.js", "Backend"],
  ["Express.js", "Backend"],
  ["Strapi", "Backend/CMS"],
  ["MongoDB", "Database"],
  ["MySQL", "Database"],
  ["PostgreSQL", "Database"],
  ["AWS Lambda", "Cloud"],
  ["Amazon S3", "Cloud"],
  ["REST APIs", "Backend"],
  ["RBAC", "Security"],
  ["Git / GitHub", "Tools"],
  ["Postman", "Tools"],
];

export const experience = [
  {
    company: "Freelance | Self-Employed",
    role: "Full Stack Developer",
    period: "Present · 8 Months",
    points: [
      "Developing full-stack web applications using Next.js and MongoDB.",
      "Built a multi-channel inventory and marketplace management system for Amazon, Flipkart, Meesho, and e-commerce websites.",
      "Developed a pest control CRM and CMS platform with lead, customer, staff, service, and booking management.",
      "Implemented administrative dashboards, access control, dynamic content management, and service filtering.",
      "Managing end-to-end development, including frontend, backend, APIs, and database integration.",
    ],
  },
  {
    company: "Fortune4 Technologies",
    role: "MERN Stack Developer",
    period: "March 2022 – April 2026",
    points: [
      "Built scalable web applications using React.js, Next.js and Node.js.",
      "Developed REST APIs, authentication and role-based access control.",
      "Worked with MongoDB, MySQL, Strapi and third-party APIs.",
      "Built responsive reusable UI components and business-focused workflows.",
    ],
  },
  {
    company: "Plotsify (Startup Company)",
    role: "Full Stack Developer",
    period: "September 2021 – February 2022",
    points: [
      "Worked on Tender Bharo using Next.js, Payload CMS and PostgreSQL.",
      "Built dashboard modules, authentication, search and PDF downloads.",
      "Integrated REST APIs for dynamic tender data.",
    ],
  },
];

export const projects = [
  {
    title: "Multi-Channel Inventory & Marketplace Management System",
    slug: "inventory-management",
    stack: "Next.js • MongoDB",
    description:
      "A full-stack freelance CMS application designed to manage product inventory, multi-channel marketplace listings, pricing, promotions, warehouses, delivery schedules, and operator access from a centralized dashboard.",

    overview:
      "Developed a centralized inventory and marketplace management system using Next.js for both frontend and backend development, with MongoDB as the database. The platform enables administrators to create, update, and delete products, manage product listings across Amazon, Flipkart, Meesho, and their own e-commerce website. Administrators can publish products across all marketplaces or selectively control individual marketplace listings. The system also supports product pricing, promotional offers, discount coupons, warehouse management, delivery timelines, and operator access management.",

    highlights: [
      "Centralized CMS for product and inventory management",
      "Multi-channel marketplace listing management for Amazon, Flipkart, Meesho, and e-commerce website",
      "Selective and bulk product publishing across marketplaces",
      "Product creation, modification, and deletion",
      "Product pricing and promotional offer management",
      "Discount coupon creation and management",
      "Warehouse creation and management",
      "Delivery timeline and schedule management",
      "Operator creation and access control",
      "Centralized administrative dashboard",
      "Full-stack development using Next.js",
      "MongoDB integration for centralized data management",
    ],
  },
  {
    title: "Pest Control CRM & Service Management System",
    slug: "pest-control",
    stack: "Next.js • MongoDB",

    description:
      "A full-stack freelance CRM and CMS platform designed for a pest control business, enabling centralized management of leads, customers, staff, services, bookings, reports, and website content.",

    overview:
      "Developed a comprehensive pest control business management platform using Next.js for both frontend and backend development, with MongoDB for database management. The platform includes a centralized administrative dashboard that allows administrators to manage leads, customers, staff, services, bookings, reports, and blog content. Implemented access control functionality to manage operator permissions and restrict access to administrative modules. The system also includes a customer-facing website that dynamically displays service listings and CMS-managed content, with filtering functionality to help users find relevant pest control services.",

    highlights: [
      "Centralized CRM and CMS administration dashboard",
      "Lead management and tracking",
      "Customer information and record management",
      "Staff management",
      "Pest control service creation and management",
      "Service booking management",
      "Business reporting dashboard",
      "Blog and website content management",
      "User access control and permission management",
      "Dynamic service listings on the customer-facing website",
      "Service filtering functionality for improved user experience",
      "Dynamic CMS content integration with the frontend",
      "Full-stack application development using Next.js",
      "MongoDB integration for centralized data management",
    ],
  },
  {
    title: "ConnectWell",
    slug: "connectwell",
    stack: "Node.js • React.js • Strapi",
    description:
      "E-commerce platform with customized Strapi CMS, enquiry workflow, PDF quotation generation, multilingual functionality and responsive reusable components.",
    overview:
      "An e-commerce platform designed to make product content and customer enquiries easier to manage. The solution combines a React.js storefront with a customized Strapi CMS and Node.js services.",
    highlights: [
      "Customized Strapi CMS for managing content",
      "Customer enquiry workflow",
      "PDF quotation generation",
      "Multilingual functionality",
      "Responsive, reusable UI components",
    ],
  },
  {
    title: "RBL NR",
    slug: "rbl-nr",
    stack: "Node.js • AngularJS • MySQL",
    description:
      "Digital NRI account opening workflow with admin panel, RBAC, secure role-based workflows and Node.js APIs.",
    overview:
      "A digital NRI account opening application with a customer-facing workflow and an administrative panel. Role-based access control supports distinct permissions across the application.",
    highlights: [
      "Digital NRI account opening workflow",
      "Administrative panel",
      "Role-based access control (RBAC)",
      "Node.js APIs",
      "MySQL-backed application data",
    ],
  },
  {
    title: "Nex-Robotic",
    slug: "nex-robotic",
    stack: "Next.js • Strapi • MySQL",
    description:
      "Responsive e-commerce platform with product management, search, cart, order tracking and REST APIs.",
    overview:
      "A responsive online store built around product discovery and order management. The platform brings together a Next.js frontend, Strapi content management and REST APIs.",
    highlights: [
      "Product management",
      "Product search",
      "Shopping cart",
      "Order tracking",
      "REST API integrations",
    ],
  },
  {
    title: "FWD Insurance",
    slug: "fwd-insurance",
    stack: "Next.js • React.js • Hume AI • Spotify API",
    description:
      "Interactive mental-wellness campaign portal with emotion analysis, AI-generated responses and mood-based music recommendations.",
    overview:
      "An interactive mental-wellness campaign experience that combines emotion analysis with AI-generated responses and music recommendations tailored to a user's mood.",
    highlights: [
      "Interactive campaign portal",
      "Emotion analysis using Hume AI",
      "AI-generated responses",
      "Mood-based music recommendations through Spotify API",
    ],
  },
  {
    title: "Property Management Portal",
    slug: "property-management-portal",
    stack: "WordPress",
    description:
      "Property listing platform supporting sale and rent, property management, inquiries and buyer browsing workflows.",
    overview:
      "A WordPress property portal for browsing real estate listings and managing enquiries, supporting properties available for both sale and rent.",
    highlights: [
      "Property listings for sale and rent",
      "Property management",
      "Buyer browsing workflows",
      "Property enquiry support",
    ],
  },
  {
    title: "Mizzen Digital",
    slug: "mizzen-digital",
    stack: "React.js",
    description:
      "Transaction and internal fund-transfer frontend with role-based workflows, partial payments and interactive ledger reports.",
    overview:
      "A React.js transaction frontend focused on internal fund transfers and ledger visibility, with role-based workflows and support for partial payments.",
    highlights: [
      "Transaction workflows",
      "Internal fund transfers",
      "Role-based access",
      "Partial payments",
      "Interactive ledger reports",
    ],
  },
  {
    title: "HT School",
    slug: "ht-school",
    stack: "Next.js • Node.js",
    description:
      "Gaming section, reusable components, API integrations and optimized marketing landing pages focused on performance and SEO.",
    overview:
      "A school-focused web experience that includes a gaming section and marketing pages, built with reusable components and API integrations.",
    highlights: [
      "Gaming section",
      "Reusable UI components",
      "API integrations",
      "Marketing landing pages optimized for performance and SEO",
    ],
  },
  {
    title: "Tender Bharo",
    slug: "tender-bharo",
    stack: "Next.js • Payload CMS • PostgreSQL",
    description:
      "Client dashboard for tender creation, modification, QC updates, bulk upload, reporting, search and PDF downloads.",
    overview:
      "A client dashboard for managing tender information and related updates. It supports tender workflows, bulk data handling and document downloads.",
    highlights: [
      "Tender creation and modification",
      "Quality-control updates",
      "Bulk upload",
      "Reporting and search",
      "PDF downloads",
    ],
  },
];

export const education = [
  ["BSC-IT", "Mumbai University — KES Shroff College", "2019"],
  ["HSC", "Maharashtra State Board — Anudtt College", "2016"],
  [
    "SSC",
    "Maharashtra State Board — Shree Raghuveer Madhyamik Vidyalaya",
    "2014",
  ],
];
