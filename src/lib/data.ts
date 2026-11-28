export const site = {
  // Change this to your real domain before deploying (used for canonical URLs, sitemap, OG tags).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alihasan.technifyzone.pk",
  name: "Ali Hasan",
  role: "Full-Stack Developer",
  title: "Ali Hasan — Full-Stack Developer | Node.js, React, Next.js & AI Integration",
  description:
    "Ali Hasan is a full-stack developer with 2+ years of experience building production web apps with Node.js, React, Next.js, TypeScript and PostgreSQL — specialising in API design, database optimisation and AI integration. Open to relocation.",
  location: "Gujranwala, Pakistan",
  email: "alihasan331229@gmail.com",
  phone: "+92 313 4309068",
  phoneHref: "tel:+923134309068",
  linkedin: "https://www.linkedin.com/in/ali-hasan-38230b19b",
  github: "https://github.com/Ali-Hasan3312",
  resume: "/Ali_Hasan_Resume.pdf",
  keywords: [
    "Ali Hasan",
    "Full-Stack Developer",
    "Full Stack Developer Pakistan",
    "Node.js Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "PostgreSQL",
    "MERN Stack Developer",
    "AI Integration",
    "Fastify",
    "Drizzle ORM",
    "Gujranwala",
    "Hire Full-Stack Developer",
  ],
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
];

export const stats = [
  { value: 80, suffix: "%", label: "Faster app performance via API & query optimisation" },
  { value: 2, suffix: "+", label: "Years shipping production web applications" },
  { value: 3, suffix: "", label: "Product companies I've built for" },
  { value: 6, suffix: "+", label: "Platforms designed & delivered end-to-end" },
];

export const services = [
  {
    title: "Full-Stack Web Apps",
    text: "Production-ready products with Next.js, React and TypeScript — from the first schema to a polished, responsive interface.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    title: "APIs & Backend Systems",
    text: "Fast, well-structured REST APIs and services on Node.js, Express and Fastify, designed to scale with your traffic.",
    tags: ["Node.js", "Fastify", "Express", "REST"],
  },
  {
    title: "Database Optimisation",
    text: "Schema design, query tuning and smarter routing across PostgreSQL, MySQL and MongoDB — the source of an 80% speed-up.",
    tags: ["PostgreSQL", "Drizzle", "Sequelize", "MongoDB"],
  },
  {
    title: "AI & Automation",
    text: "Integrating AI models and automation workflows into live backends so products do more with less manual work.",
    tags: ["LLM APIs", "Pipelines", "Workflows", "Data"],
  },
];

export type Project = {
  title: string;
  context: string;
  year: string;
  description: string;
  stack: string[];
  hue: [string, string];
  kind: "delivery" | "fleet" | "health" | "tracking" | "shop" | "jobs";
};

export const projects: Project[] = [
  {
    title: "Food Delivery Platform",
    context: "Devsoul",
    year: "2026",
    description:
      "A restaurant portal and customer ordering app — menus, live orders and fulfilment — built on a typed Fastify API with Drizzle ORM and PostgreSQL.",
    stack: ["Next.js", "Fastify", "TypeScript", "Drizzle", "PostgreSQL"],
    hue: ["#8b5cf6", "#22d3ee"],
    kind: "delivery",
  },
  {
    title: "Multi-Tenant Fleet Manager",
    context: "Devsoul",
    year: "2026",
    description:
      "A multi-tenant system for remote macOS device enrolment and management, letting organisations control their fleets from one dashboard.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "React"],
    hue: ["#3b82f6", "#a78bfa"],
    kind: "fleet",
  },
  {
    title: "Wearable Health Data Pipeline",
    context: "Growmify",
    year: "2025",
    description:
      "Terra API integration collecting and processing wearable health data, with scalable Node.js services powering analytics and AI workflows.",
    stack: ["Node.js", "Terra API", "AI Models", "Pipelines"],
    hue: ["#06b6d4", "#10b981"],
    kind: "health",
  },
  {
    title: "User Tracking & Analytics",
    context: "Hixol",
    year: "2025",
    description:
      "Built from scratch: an Express + MySQL backend with Sequelize and a React admin dashboard for real-time user analytics.",
    stack: ["Express", "MySQL", "Sequelize", "React"],
    hue: ["#f472b6", "#8b5cf6"],
    kind: "tracking",
  },
  {
    title: "E-Commerce Platform",
    context: "Personal project",
    year: "2024–25",
    description:
      "A deployed full-stack store with an admin dashboard — products, inventory, orders, secure authentication and REST APIs.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Tailwind"],
    hue: ["#f59e0b", "#ef4444"],
    kind: "shop",
  },
  {
    title: "Job Portal",
    context: "Personal project",
    year: "2024",
    description:
      "A MERN job board with REST APIs for job postings, applications and user authentication.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    hue: ["#22d3ee", "#3b82f6"],
    kind: "jobs",
  },
];

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Devsoul",
    period: "02/2026 — Present",
    points: [
      "Built a food delivery platform (restaurant portal + ordering app) with Next.js, Fastify, TypeScript, Drizzle ORM and PostgreSQL.",
      "Developed a multi-tenant fleet management system for remote macOS device enrolment and management.",
      "Improved application performance by 80% through API routing and database query optimisation.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Growmify — AI & e-commerce solutions",
    period: "07/2025 — 02/2026",
    points: [
      "Integrated AI models and automation workflows into production backend systems.",
      "Implemented the Terra API to collect and process wearable health data; built scalable Node.js services for analytics and data pipelines.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Hixol, Gujranwala",
    period: "12/2024 — 07/2025",
    points: [
      "Designed and built a user tracking system from scratch: Node.js, Express, MySQL and Sequelize with a React admin dashboard for real-time analytics.",
      "Maintained, debugged and optimised legacy web applications to improve reliability and efficiency.",
    ],
  },
];

export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
  Backend: ["Node.js", "Express.js", "Fastify", "REST APIs", "Sequelize", "Drizzle ORM"],
  Databases: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"],
  Tools: ["Git", "GitHub", "Codex", "Claude", "Cursor", "v0.dev", "Gemini"],
};

export const education = [
  { title: "BS Computer Science", place: "University of Sargodha, Pakistan", period: "2019 — 2023" },
  { title: "FSc Pre-Engineering", place: "Superior Science College, Gujranwala", period: "2017 — 2019" },
];

export const certifications = [
  "Certified MERN Stack Developer — London App Brewery, 2024",
  "React.js Developer — Internee.pk, 2024",
  "Introduction to Data Structures — Alison, 2024",
];
