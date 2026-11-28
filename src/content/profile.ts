/**
 * Every word and link on the site lives in this file. Edit here, not in the components.
 *
 * Sources: Dinesh's resume (public/Dinesh_K_Resume.pdf), the v1 portfolio at
 * dineshkrishnank.github.io/portfolio-website, and his commits on LeadAtoZ.
 */
import type { StaticImageData } from "next/image";
import type { SimpleIcon } from "simple-icons";
import {
  siCss,
  siGit,
  siGithub,
  siGoogleanalytics,
  siHtml5,
  siJavascript,
  siLaravel,
  siMui,
  siMysql,
  siNextdotjs,
  siPandas,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
} from "simple-icons";

import photo from "@/assets/dinesh.jpeg";
import leadatozShot from "@/assets/work/leadatoz.jpg";

/** Fallback glyphs (Phosphor) for tools that have no brand mark in simple-icons. */
export type Glyph =
  | "api"
  | "push"
  | "shield"
  | "brain"
  | "chart"
  | "sheet"
  | "editor"
  | "e2e"
  | "unit"
  | "sql";

export type Tech = { name: string; icon?: SimpleIcon; glyph?: Glyph };

/** One registry so a tool's name and mark are written once. */
export const tech = {
  next: { name: "Next.js", icon: siNextdotjs },
  react: { name: "React", icon: siReact },
  typescript: { name: "TypeScript", icon: siTypescript },
  javascript: { name: "JavaScript", icon: siJavascript },
  tailwind: { name: "Tailwind CSS", icon: siTailwindcss },
  mui: { name: "MUI", icon: siMui },
  html: { name: "HTML5", icon: siHtml5 },
  css: { name: "CSS3", icon: siCss },
  three: { name: "Three.js", icon: siThreedotjs },
  laravel: { name: "Laravel", icon: siLaravel },
  php: { name: "PHP", icon: siPhp },
  postgres: { name: "PostgreSQL", icon: siPostgresql },
  mysql: { name: "MySQL", icon: siMysql },
  redis: { name: "Redis", icon: siRedis },
  rest: { name: "REST APIs", glyph: "api" },
  webpush: { name: "Web Push", glyph: "push" },
  auth: { name: "2FA / Auth", glyph: "shield" },
  python: { name: "Python", icon: siPython },
  pandas: { name: "Pandas", icon: siPandas },
  sql: { name: "SQL", glyph: "sql" },
  powerbi: { name: "Power BI", glyph: "chart" },
  excel: { name: "Excel", glyph: "sheet" },
  ml: { name: "Machine Learning", glyph: "brain" },
  git: { name: "Git", icon: siGit },
  github: { name: "GitHub", icon: siGithub },
  vscode: { name: "VS Code", glyph: "editor" },
  playwright: { name: "Playwright", glyph: "e2e" },
  phpunit: { name: "PHPUnit", glyph: "unit" },
  ga4: { name: "GA4", icon: siGoogleanalytics },
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof tech;

export type ContributionIcon =
  | "rfq"
  | "seller"
  | "fileSearch"
  | "languages"
  | "security"
  | "admin"
  | "mobile"
  | "reach"
  | "quality";

export type Contribution = { icon: ContributionIcon; title: string; body: string; wide?: boolean };

export type Project = {
  title: string;
  kind: string;
  description: string;
  stack: string[];
  url?: string;
  linkLabel?: string;
  image?: StaticImageData;
  imageAlt?: string;
  /** Shown instead of an image when a project has no screenshot. */
  visual?: "chart" | "music";
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  name: "Dinesh K",
  initials: "DK",
  title: "Full Stack Developer & Data Analyst",
  /** Rotates in the hero pill. */
  roles: ["Full-stack developer", "Next.js and Laravel engineer", "Data analyst", "Problem solver"],
  location: "Madurai, Tamil Nadu",
  availability: "Open to opportunities",
  openToWork: true,
  photo,
  photoAlt: "Dinesh K, full-stack developer",
  email: "dineshkrishnan002@gmail.com",
  resume: `${basePath}/Dinesh_K_Resume.pdf`,
  links: {
    linkedin: "https://www.linkedin.com/in/dineshkrishnan-k/",
    github: "https://github.com/DineshkrishnanK",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dineshkrishnank.github.io/portfolio-website",
  metaDescription:
    "Dinesh K is a full-stack developer in Madurai building LeadAtoZ, a live B2B marketplace, with Next.js, React, Laravel and PostgreSQL. Also a data analyst working in Python, SQL and Power BI.",

  intro:
    "Full-stack developer shipping LeadAtoZ at Laabam One with Next.js, React and Laravel, plus data dashboards in Power BI.",

  about: {
    heading: "Developer by craft, analyst by mindset.",
    statement:
      "I build LeadAtoZ end to end, from Laravel APIs and PostgreSQL models to the Next.js screens buyers and sellers use every day. I care about clean code, secure systems and data that helps people decide.",
    facts: [
      { label: "Based in", value: "Madurai, Tamil Nadu" },
      { label: "Studied", value: "B.Sc. Information Technology, 2025" },
      { label: "Speaks", value: "Tamil and English" },
    ],
    stats: [
      { value: 1150, suffix: "+", label: "Tracked tasks and bug fixes shipped on LeadAtoZ" },
      { value: 9, suffix: "", label: "Languages the LeadAtoZ website now speaks" },
      { value: 4, suffix: "", label: "Professional certifications" },
      { value: 25, suffix: "+", label: "Tools and technologies in daily use" },
    ],
  },

  /** The scrolling logo strip under the hero. */
  marquee: [
    "next",
    "react",
    "typescript",
    "laravel",
    "php",
    "postgres",
    "redis",
    "tailwind",
    "three",
    "python",
    "pandas",
    "git",
    "mui",
  ] satisfies TechKey[],

  services: {
    heading: "From idea to production.",
    lead: "Three things I do well, and do every week.",
    items: [
      {
        title: "Full-stack web apps",
        body: "Multilingual interfaces in Next.js, React and TypeScript, backed by Laravel APIs that are fast and easy to change.",
        stack: ["next", "react", "typescript", "tailwind"] satisfies TechKey[],
      },
      {
        title: "Secure APIs and backends",
        body: "REST APIs, two-factor sign-in, privacy-first data rules, push notifications and tested business logic.",
        stack: ["laravel", "php", "postgres", "redis"] satisfies TechKey[],
      },
      {
        title: "Data and dashboards",
        body: "Cleaning, analysing and visualising data, then shipping it as Power BI dashboards people can act on.",
        stack: ["python", "pandas", "sql", "powerbi"] satisfies TechKey[],
      },
    ],
  },

  experience: {
    heading: "Where I'm building.",
    role: "Full Stack Developer",
    company: "Laabam One Business Solutions",
    product: { name: "LeadAtoZ", url: "https://leadatoz.com" },
    period: "Jul 2026 - Present",
    meta: "Madurai, Tamil Nadu. Full-time, on-site.",
    summary:
      "I build LeadAtoZ, a live B2B marketplace that connects Indian buyers with verified manufacturers, wholesalers and service providers, across the website, the Laravel API and the admin panel.",
    stack: ["next", "react", "typescript", "tailwind", "mui", "laravel", "php", "postgres", "redis", "three", "playwright"] satisfies TechKey[],
    contributions: [
      {
        icon: "rfq",
        title: "RFQs and quotations",
        body: "The buyer request-for-quotation flow, end to end: post a requirement, receive quotations from verified suppliers, compare them and choose one.",
      },
      {
        icon: "seller",
        title: "Seller tools",
        body: "Seller onboarding, the seller dashboard, storefront pages and product listings with variants and a 360° product view.",
      },
      {
        icon: "fileSearch",
        title: "Search with File",
        body: "Buyers upload a PDF, Word file, spreadsheet or photo of a requirement list and get matching suppliers for every item. Plus search suggestions, reviews and buyer-seller chat.",
      },
      {
        icon: "languages",
        title: "Nine languages",
        body: "Made the entire website multilingual: English plus 8 Indian languages, from navigation to category names.",
      },
      {
        icon: "security",
        title: "Security",
        body: "Authenticator-app two-factor sign-in for the website and the admin panel, stricter API privacy for seller contact details, and a full review of sign-in and sign-up.",
      },
      {
        icon: "admin",
        title: "Admin panel",
        body: "Built the admin panel foundation, user management, moderation and reporting tools, and the overview dashboard the team works from.",
      },
      {
        icon: "mobile",
        title: "Parity with the mobile app",
        body: "A map-based location picker, multi-photo camera capture, a walkable 3D showroom in Three.js and category hubs.",
      },
      {
        icon: "reach",
        title: "Reach and monitoring",
        body: "Browser push notifications with our own VAPID keys (no third-party service), GA4 campaign tracking and error monitoring.",
      },
      {
        icon: "quality",
        title: "Quality, every release",
        body: "1,150+ tracked tasks and bug fixes completed, including QA reports, covered by Playwright end-to-end and PHPUnit tests.",
        wide: true,
      },
    ] satisfies Contribution[],
  },

  work: {
    heading: "Things I've shipped.",
    lead: "Production work first, then dashboards and side projects.",
    projects: [
      {
        title: "LeadAtoZ",
        kind: "B2B marketplace, live",
        description:
          "A lead and enquiry marketplace where buyers post requirements and get quotations from verified suppliers across India. I work across the website, the Laravel API and the admin panel.",
        stack: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Three.js"],
        url: "https://leadatoz.com",
        linkLabel: "Visit live site",
        image: leadatozShot,
        imageAlt: "LeadAtoZ home page: search for products, services or worldwide suppliers, with a category carousel",
      },
      {
        title: "Airline Performance Dashboard",
        kind: "Power BI",
        description: "An interactive dashboard tracking passenger trends, revenue and delays, built with DAX, data modelling and slicers.",
        stack: ["Power BI", "DAX", "Data modelling"],
        visual: "chart",
      },
      {
        title: "Music Player",
        kind: "Desktop app",
        description: "A desktop music player with a clean GUI and play, pause, stop and playlist handling.",
        stack: ["Python", "Tkinter"],
        visual: "music",
      },
    ] satisfies Project[],
  },

  skills: {
    heading: "Tools I reach for.",
    groups: [
      {
        id: "frontend",
        label: "Frontend",
        items: [
          { key: "next", note: "React framework" },
          { key: "react", note: "UI library" },
          { key: "typescript", note: "Typed JavaScript" },
          { key: "javascript", note: "ES2023+" },
          { key: "tailwind", note: "Utility CSS" },
          { key: "mui", note: "Components" },
          { key: "html", note: "Markup" },
          { key: "css", note: "Styling" },
          { key: "three", note: "3D on the web" },
        ],
      },
      {
        id: "backend",
        label: "Backend",
        items: [
          { key: "laravel", note: "PHP framework" },
          { key: "php", note: "Server-side" },
          { key: "postgres", note: "Database" },
          { key: "mysql", note: "Database" },
          { key: "redis", note: "Cache and queues" },
          { key: "rest", note: "API design" },
          { key: "webpush", note: "VAPID alerts" },
          { key: "auth", note: "Security" },
        ],
      },
      {
        id: "data",
        label: "Data",
        items: [
          { key: "python", note: "Scripting and analysis" },
          { key: "pandas", note: "Data wrangling" },
          { key: "sql", note: "Joins and aggregates" },
          { key: "powerbi", note: "DAX and modelling" },
          { key: "excel", note: "Pivot tables" },
          { key: "ml", note: "Certified" },
        ],
      },
      {
        id: "tools",
        label: "Tools",
        items: [
          { key: "git", note: "Version control" },
          { key: "github", note: "Collaboration" },
          { key: "vscode", note: "Editor" },
          { key: "playwright", note: "End-to-end tests" },
          { key: "phpunit", note: "Unit tests" },
          { key: "ga4", note: "Analytics" },
        ],
      },
    ] satisfies { id: string; label: string; items: { key: TechKey; note: string }[] }[],
  },

  credentials: {
    heading: "Certified and educated.",
    education: {
      degree: "B.Sc. Information Technology",
      school: "Ultra Arts and Science College, Othakadai, Madurai",
      years: "2022 - 2025",
      body: "Foundations in programming, databases, networking and software engineering, with academic projects in data analysis and application development.",
    },
    certifications: [
      { name: "Full Stack Developer", issuer: "Innovel Institute" },
      { name: "Python", issuer: "Innovel Institute" },
      { name: "Power BI", issuer: "Innovel Institute" },
      { name: "Machine Learning", issuer: "Innovel Institute" },
    ],
    languages: [
      { name: "Tamil", level: "Native" },
      { name: "English", level: "Professional working" },
    ],
  },

  contact: {
    heading: "Let's build something great.",
    body: "Open to Full Stack, PHP and Data Analyst roles in Madurai, Chennai or Bengaluru. On-site, hybrid or remote.",
  },
};

export type Profile = typeof profile;
