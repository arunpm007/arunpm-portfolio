import { careerExperience, careerLookingFor, careerProfile, careerProjects } from "./career.generated";

// ------------------------------------------------------------------
//  Facts (titles, dates, bullets, projects, links) come from
//  career.generated.ts, which job-hunt/career/build.mjs writes from the one
//  career source shared with the resume and LinkedIn. This file adds the
//  portfolio-only presentation: statement, strengths, capabilities, images.
//
//  Portfolio content. Follows DESIGN.md:
//  one claim per block, with its proof. No team sizes, no employer
//  product names, no invented numbers.
// ------------------------------------------------------------------

// Resolve the public site URL (used for metadataBase, sitemap, robots, and
// link previews). Prefer an explicit NEXT_PUBLIC_SITE_URL; fall back to
// Vercel's own production domain, then localhost for dev. An empty string
// counts as unset — Vercel passes "" when the variable is added but left
// blank, and `??` would not catch that, which breaks `new URL()` at build.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit;
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelDomain) return `https://${vercelDomain}`;
  return "http://localhost:3050";
}

export const siteUrl = resolveSiteUrl();

export const profile = {
  name: careerProfile.name,
  role: careerProfile.role,
  headline: careerProfile.headline,
  location: careerProfile.location,
  email: careerProfile.email,
  github: careerProfile.github,
  linkedin: careerProfile.linkedin,
  resumeUrl: "/arunpm_resume.pdf",
  intro: careerProfile.intro,
};

/** Three facts in the hero's bottom bar — the 10-second read. */
export const heroFacts = [
  { label: "Role", value: careerProfile.role },
  { label: "Craft", value: "UI architecture · Design systems · 3D · Mobile" },
  { label: "Status", value: careerProfile.status },
];

/** The scroll statement. **Bold** words get the signal colour. */
export const statement =
  "Great frontend is **invisible engineering**. I care most about the parts people never see — architecture, accessibility, performance, security — so the parts they do see feel **effortless on any screen**.";

/** What I bring — four strengths, each true across every job and project. */
export const strengths = [
  { word: "Architecture", line: "Systems teams extend instead of rewrite — clear boundaries, typed data, migrations that never stop shipping." },
  { word: "Craft", line: "Motion, 3D and the last 10% of detail that makes a product feel premium — without costing performance." },
  { word: "Range", line: "React and Next.js on the web, Flutter on iOS and Android, WebGL for 3D, LLM agents for AI." },
  { word: "Ownership", line: "Frontend first, full-stack when it matters — auth, payments and APIs included, through to production." },
];

export type Capability = {
  id: "architecture" | "systems" | "3d" | "mobile" | "fullstack" | "ai";
  title: string;
  claim: string;
  built: string[];
  /** Where this was proven — across jobs and own projects. */
  evidence: string[];
  stack: string;
};

export const capabilities: Capability[] = [
  {
    id: "systems",
    title: "Design systems & UI",
    claim: "Token-driven systems that theme any brand, with accessibility built into the foundation.",
    built: [
      "Layered tokens → materials → primitives; screens own zero visual values",
      "Runtime theming per brand, dark mode, WCAG AA baseline",
      "Component APIs, a live style guide and design review loops",
    ],
    evidence: ["Etta Global", "This portfolio"],
    stack: "Design tokens · CSS variables · Tailwind · MUI",
  },
  {
    id: "architecture",
    title: "Frontend architecture",
    claim: "Application structure that scales with the team: clear module boundaries, typed data and incremental migrations.",
    built: [
      "Multi-product app shells with registries and clear ownership boundaries",
      "Server vs client vs URL state, typed end to end in TypeScript",
      "Migrations behind compatibility layers, so nothing stops shipping",
    ],
    evidence: ["Etta Global", "AnimeMind"],
    stack: "React · Next.js · TypeScript",
  },
  {
    id: "3d",
    title: "Real-time 3D & motion",
    claim: "Cinematic WebGL and motion that ship to production and still run on a mid-range phone.",
    built: [
      "Custom GLSL shaders, shared-canvas scenes, holographic and pack-opening effects",
      "GPU-aware quality tiers and asset budgets",
      "Scroll and route choreography with GSAP — always with a reduced-motion path",
    ],
    evidence: ["Etta Global", "Finish", "This portfolio"],
    stack: "Three.js · React Three Fiber · GLSL · GSAP",
  },
  {
    id: "mobile",
    title: "Mobile & native apps",
    claim: "Native iOS and Android apps owned end to end, and mobile web designed for thumbs.",
    built: [
      "Sole engineer of an enterprise CRM app — architecture to store releases",
      "Offline-capable data, background push, deep links, camera scanning, geo-fencing",
      "Touch-first mobile web: swipe navigation, bottom sheets, safe areas",
    ],
    evidence: ["Vtiger CRM", "Etta Global", "Coorg Car Point"],
    stack: "Flutter · Dart · Riverpod · Mobile web",
  },
  {
    id: "ai",
    title: "AI-powered products",
    claim: "LLM features engineered like real software: tools, permissions and validation in code, not in the prompt.",
    built: [
      "Agent loops with tool use, streamed to the UI step by step",
      "Role-based permissions enforced in code; every tool call validated",
      "Model output treated as untrusted input, with graceful failure",
    ],
    evidence: ["IT Support Desk"],
    stack: "Claude API · Tool use · Zod · Next.js",
  },
  {
    id: "fullstack",
    title: "Full-stack depth",
    claim: "A frontend engineer who can own the backend it depends on — auth, payments and APIs, done securely.",
    built: [
      "Single sign-on on OAuth 2.0 / OIDC, MFA, device sessions, step-up auth",
      "Server-authoritative checkout and payment flows",
      "REST APIs, PostgreSQL, Redis and row-level security",
    ],
    evidence: ["Etta Global", "AnimeMind", "Coorg Car Point"],
    stack: "Node · NestJS · PostgreSQL · Redis · Supabase",
  },

];

export type Experience = {
  company: string;
  role: string;
  period: string;
  /** One readable, powerful line — the brief a hiring manager reads at a glance. */
  brief: string;
  lines: string[];
  stack: string;
};

export const experience: Experience[] = careerExperience;

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  status: "Live" | "Built" | "Open source" | "In progress" | "Planned";
  featured?: boolean;
  href?: string;
  repo?: string;
  /** Screenshots in /public/projects — first one is the card image. */
  images?: string[];
  /** "theme": the hover image is the same screen in dark mode — label it. */
  hoverHint?: "theme";
};

/** Display-only extras per project; the text comes from career.generated.ts. */
const projectDisplay: Record<string, Pick<Project, "featured" | "images" | "hoverHint">> = {
  "IT Support Desk": {
    featured: true,
    images: ["/projects/it-support-desk-light.jpg", "/projects/it-support-desk-dark.jpg"],
    hoverHint: "theme",
  },
  AnimeMind: { featured: true, images: ["/projects/animemind-dash.jpg", "/projects/animemind-shelf.jpg"] },
  "Coorg Car Point": { featured: true, images: ["/projects/coorg-car-point-1.jpg", "/projects/coorg-car-point-2.jpg"] },
  "Finish: 3D Material Studio": { images: ["/projects/material-studio-1.jpg", "/projects/material-studio-2.png"] },
};

export const projects: Project[] = careerProjects.map((p) => ({
  ...p,
  status: p.status as Project["status"],
  ...projectDisplay[p.title],
}));

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

/** Scannable scope chips in the hero — confirmed, scope over task metrics. */
export const heroScope = [
  "Frontend & UI ownership",
  "Multi-product ecosystem",
  "Web · iOS · Android · 3D",
];

/** What I'm looking for next, shown in Contact. */
export const lookingFor = careerLookingFor;
