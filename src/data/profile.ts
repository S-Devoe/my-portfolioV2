/**
 * Single source of truth for the portfolio: page copy, metadata and structured
 * data all read from here. Keep every statement true and checkable, and keep
 * project descriptions general (no client-confidential figures or incidents).
 */
const START_YEAR = 2021;

export const profile = {
  name: "Lagbalu Lateef",
  alias: "Deevoe",
  role: "Full-Stack Software Engineer",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dev.deevoe.com").replace(/\/$/, ""),
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos",
  startYear: START_YEAR,
  yearsOfExperience: new Date().getFullYear() - START_YEAR,
  email: "mail@deevoe.com",
  headline: "I build backends that hold up and interfaces that feel right.",
  intro:
    "Full-stack software engineer in Lagos, Nigeria. I design and ship web apps, APIs and realtime systems with TypeScript and Go, from the first commit to production.",
  description:
    "Lagbalu Lateef (Deevoe) is a full-stack software engineer in Lagos, Nigeria, building web apps, APIs, microservices and realtime systems with TypeScript, Go, Next.js, NestJS and PostgreSQL.",
  about: [
    "I am a full-stack engineer who is most at home where the frontend meets the backend. I have spent my career turning ideas and Figma files into products people use every day: marketplaces, payment flows, chat, admin consoles and the APIs underneath them.",
    "On the backend I work in Go and NestJS, with PostgreSQL, Redis and RabbitMQ, and I care about the unglamorous parts: data integrity, idempotent payments, safe concurrency and systems that are easy to operate. I usually handle deployment too, setting up infrastructure and CI/CD on AWS and DigitalOcean. On the frontend I build with Next.js and React, and I sweat the details that make an interface feel fast and considered.",
    "I also take on client work through DeeVoe, a software agency, carrying products from first version to launch for founders and partner agencies.",
  ],
  links: {
    /** Set to the full profile address to show LinkedIn in the contact links. */
    linkedin: "https://www.linkedin.com/in/lagbalu-lateef-426263198/",
    github: "https://github.com/S-Devoe",
    x: "https://x.com/hol_segun",
    agency: "https://www.deevoe.com",
  },
  xHandle: "@hol_segun",
} as const;

export type Work = {
  slug: string;
  name: string;
  kind: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  logo: { src: string; width: number; height: number };
  /** Case study on the agency site. */
  caseStudy: string;
  partner?: string;
};

const caseStudy = (slug: string) => `${profile.links.agency}/work/${slug}`;

export const work: Work[] = [
  {
    slug: "cbinsures",
    name: "CBInsures",
    kind: "Insurtech platform",
    role: "Full-stack engineer",
    period: "2025 to 2026",
    summary:
      "A digital insurance marketplace with portals for policyholders, insurers and administrators, backed by gRPC microservices and realtime support chat, deployed on AWS.",
    stack: ["Next.js", "NestJS", "gRPC", "PostgreSQL", "Redis", "AWS"],
    logo: { src: "/images/work/cbinsures.png", width: 512, height: 512 },
    caseStudy: caseStudy("cbinsures"),
    partner: "SleekX Tech Solutions",
  },
  {
    slug: "monlooq",
    name: "MonlooQ",
    kind: "AI fashion app",
    role: "Backend and web engineer",
    period: "2026",
    summary:
      "The Go API, Super Admin console and marketing site behind an AI stylist and fashion community app for iPhone and Android.",
    stack: ["Go", "Fiber", "PostgreSQL", "Redis", "RabbitMQ", "Next.js"],
    logo: { src: "/images/work/monlooq.png", width: 512, height: 512 },
    caseStudy: caseStudy("monlooq"),
    partner: "SleekX Tech Solutions",
  },
  {
    slug: "autovogue",
    name: "AutoVogue",
    kind: "Car rental marketplace",
    role: "Co-founder, lead engineer",
    period: "2025 to present",
    summary:
      "One Go API serving a renter app, a vendor dashboard and an admin platform, with bookings, wallets, payouts and geospatial search.",
    stack: ["Go", "PostgreSQL", "PostGIS", "Redis", "RabbitMQ", "React"],
    logo: { src: "/images/work/autovogue.png", width: 512, height: 512 },
    caseStudy: caseStudy("autovogue"),
  },
  {
    slug: "oybs",
    name: "OYBS",
    kind: "Bible study app",
    role: "Backend engineer",
    period: "2025 to 2026",
    summary:
      "Backend for the One Year Bible Study app: study plans, certificates, communities, payments and admin tooling for a global community.",
    stack: ["NestJS", "TypeScript", "MongoDB", "Firebase", "Docker"],
    logo: { src: "/images/work/oybs.png", width: 608, height: 168 },
    caseStudy: caseStudy("oybs"),
  },
  {
    slug: "kulipal",
    name: "Kulipal",
    kind: "Food ordering and reservations",
    role: "Frontend developer",
    period: "2023 to 2026",
    summary:
      "Customer and vendor web app and super admin console for a three-sided food marketplace, plus deployment and supporting work on its gRPC microservices.",
    stack: ["React", "TanStack Router", "NestJS", "gRPC", "PostgreSQL"],
    logo: { src: "/images/work/kulipal.png", width: 512, height: 512 },
    caseStudy: caseStudy("kulipal"),
  },
  {
    slug: "witpeek",
    name: "WitPeek",
    kind: "Realtime social backend",
    role: "Backend engineer",
    period: "2025 to 2026",
    summary:
      "The complete Go backend for a location-aware social app: live streams, realtime chat, geospatial alerts and prioritised background jobs.",
    stack: ["Go", "Fiber", "PostGIS", "Redis", "WebSockets"],
    logo: { src: "/images/work/witpeek.png", width: 594, height: 520 },
    caseStudy: caseStudy("witpeek"),
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Go", "JavaScript", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "TanStack Query", "TanStack Router", "Tailwind CSS", "GSAP"],
  },
  {
    group: "Backend",
    items: ["NestJS", "Node.js", "Fiber", "gRPC", "WebSockets", "REST and OpenAPI"],
  },
  {
    group: "Data and messaging",
    items: ["PostgreSQL", "PostGIS", "MongoDB", "Redis", "RabbitMQ", "Firebase"],
  },
  {
    group: "Cloud and DevOps",
    items: ["AWS (ECS, RDS, S3, CloudFront)", "DigitalOcean", "Docker", "GitHub Actions", "CI/CD pipelines"],
  },
];

export const strengths: { title: string; body: string }[] = [
  {
    title: "Systems that scale out",
    body: "Realtime messaging across multiple servers, queue-backed workers, caching with safe invalidation and cursor-based pagination.",
  },
  {
    title: "Money handled correctly",
    body: "Payment gateway integrations, wallets and payouts with idempotent crediting, reconciliation jobs and integer-based amounts.",
  },
  {
    title: "Interfaces with care",
    body: "Dashboards, admin consoles and marketing sites in Next.js and React that are fast, accessible and faithful to the design.",
  },
  {
    title: "Ownership end to end",
    body: "From schema and API design to CI pipelines and production deployments on AWS and DigitalOcean. I stay with a product after it ships.",
  },
];

export type Experience = {
  company: string;
  title: string;
  type: "Full-time" | "Contract" | "Agency" | "Co-founder";
  /** For example "2024 to present". */
  period: string;
  summary: string;
  highlights?: string[];
  url?: string;
};

/**
 * Work history in display order (current roles first). The Experience section hides itself if this is
 * empty. Only add roles, titles and dates that are accurate, and keep the
 * descriptions general (no client-confidential details).
 */
export const experience: Experience[] = [
  {
    company: "AgroMall Discovery and Extension Limited",
    title: "Frontend Engineer",
    type: "Contract",
    period: "Feb 2025 to present",
    summary:
      "Building and maintaining the TAO (The Agricultural Option) web applications for an agriculture technology company, across both its internal tools and its customer-facing apps.",
    highlights: [
      "Next.js and TypeScript interfaces with data tables, forms and maps.",
      "Framework upgrades, security headers and ongoing performance work.",
    ],
  },
  {
    company: "Mosnest",
    title: "Full-Stack Engineer",
    type: "Contract",
    period: "Jun 2026 to Feb 2027",
    summary:
      "Building the landlord web app and backend services for a property management platform, covering properties, payments, messaging and artisan services.",
    highlights: [
      "Deployment on DigitalOcean with Docker and GitHub Actions pipelines.",
    ],
  },
  {
    company: "DeeVoe",
    title: "Lead Engineer",
    type: "Agency",
    period: "Present",
    url: "https://www.deevoe.com",
    summary:
      "Leading engineering on client projects, taking web apps, mobile backends and APIs from first version to launch for founders and partner agencies. I also founded the agency.",
  },
  {
    company: "SleekX Tech Solutions",
    title: "Full-Stack Engineer",
    type: "Contract",
    period: "2025 to 2026",
    summary:
      "Engineering partner on two products: CBInsures, a digital insurance marketplace, and MonlooQ, an AI fashion app for iPhone and Android.",
    highlights: [
      "gRPC microservices and three web portals for CBInsures.",
      "The Go API, Super Admin console and marketing site for MonlooQ.",
      "AWS infrastructure and deployments for CBInsures: containerised services on ECS, managed PostgreSQL, load balancing, secrets management and CI/CD with GitHub Actions.",
    ],
  },
  {
    company: "AutoVogue",
    title: "Co-founder and Lead Engineer",
    type: "Co-founder",
    period: "2025 to present",
    url: "https://autovogue.app",
    summary:
      "Designed and built the Go API behind a car rental marketplace, along with the vendor dashboard, admin console and landing site.",
    highlights: [
      "Bookings, wallets, vendor payouts and payment reconciliation.",
      "Geospatial search, caching, observability and automated tests in CI.",
      "Production deployment on DigitalOcean, with CI pipelines for tests, migrations and releases.",
    ],
  },
  {
    company: "Bible Height Mission (OYBS)",
    title: "Backend Engineer",
    type: "Contract",
    period: "2025 to 2026",
    summary:
      "Extended the NestJS backend of the One Year Bible Study app, used by a global community, with study plans, certificates, communities and admin tooling.",
    highlights: [
      "Production deployments on DigitalOcean through GitHub Actions.",
    ],
  },
  {
    company: "Kulipa Mega Global (Kulipal)",
    title: "Frontend Developer",
    type: "Full-time",
    period: "Aug 2023 to Jul 2026",
    url: "https://www.kulipal.com",
    summary:
      "Built the customer and vendor web app and the super admin console for a food ordering and reservations marketplace, and supported the backend where deployments needed it.",
    highlights: [
      "Ordering, checkout, reservations and the vendor dashboard on the web.",
      "Set up and ran staging and production deployments on DigitalOcean through GitHub Actions.",
      "Backend contributions to the gRPC microservices alongside the deployment work.",
    ],
  },
  {
    company: "FarmsGate",
    title: "Software Engineer",
    type: "Contract",
    period: "2024 to 2025",
    summary:
      "Built the web app and admin console for an agriculture marketplace, covering farmer orders, service requests and transactions.",
  },
  {
    company: "NativeBrands",
    title: "Frontend Developer",
    type: "Full-time",
    period: "Nov 2022 to Apr 2023",
    summary: "Frontend development for the company's web products, building interfaces with React.",
  },
];
