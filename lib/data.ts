// All content lives here so each section component stays declarative.
// Em-dashes have been replaced with periods, colons, or restructured
// to keep the voice human and the rhythm editorial.

export const navLinks = [
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#approach", label: "AI Workflow" },
  { href: "#testimonials", label: "Testimonials" },
] as const;

export const socialLinks = [
  { href: "#", label: "Dribbble" },
  { href: "#", label: "Behance" },
  { href: "#", label: "LinkedIn" },
  { href: "#", label: "Figma Community" },
] as const;

export type ProcessStep = {
  num: string;
  title: string;
  body: string;
  tags: string[];
  ai?: boolean;
  annotation?: string;
};

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "User Research",
    body: "Stakeholder interviews, contextual inquiry, diary studies. I start by listening: to users, to the business, and to the silence between feature requests.",
    tags: ["Interviews", "Diary Studies", "Field Research"],
  },
  {
    num: "02",
    title: "UX Research & Synthesis",
    body: "Affinity mapping, personas, journey maps. Turning 30 hours of transcripts into 3 insights the team can actually act on. Strategy becomes visible here.",
    tags: ["Affinity Mapping", "Journey Maps", "FigJam"],
  },
  {
    num: "03",
    title: "Information Architecture & Flows",
    body: "Sitemaps, user flows, task flows. Before any pixel: who goes where, why, and what happens when they get stuck. AI helps generate flow variants; I cut and stitch the right one.",
    tags: ["Sitemaps", "User Flows", "ChatGPT"],
  },
  {
    num: "04",
    title: "Low-Fidelity Wireframes",
    body: "I use AI tools to rapidly generate dozens of low-fi variations, diverging fast to escape the obvious. Then I take the strongest references and manually refine the user flows, fixing the IA gaps and edge cases AI can't see.",
    tags: ["Uizard", "v0 sketches", "AI Ideation", "Manual Refinement"],
    ai: true,
    annotation: "AI steps in here →",
  },
  {
    num: "05",
    title: "High-Fidelity Design",
    body: "AI tools generate hi-fi starting points from the refined low-fi: component layouts, colour exploration. I then take over: fixing typographic rhythm, pressure-testing accessibility, and polishing micro-interactions.",
    tags: ["Figma Make", "Moonchild AI", "AI Generation", "Design Tokens"],
    ai: true,
  },
  {
    num: "06",
    title: "Prototyping, Testing & Handoff",
    body: "Interactive prototypes, usability testing via Maze, then a clean design-system handoff with specs and QA. The loop closes back to research, where every shipped feature becomes a hypothesis for the next round.",
    tags: ["Figma Prototypes", "Maze", "Design QA"],
  },
];

export type Work = {
  slug: string;
  size: "w1" | "w2" | "w3" | "w4" | "w5";
  mock: string;
  category: string;
  title: string;
  desc: string;
  tags: string[];
};

export const works: Work[] = [
  {
    slug: "mediflow",
    size: "w1",
    mock: "Mediflow",
    category: "Healthcare / SaaS",
    title: "Mediflow 360 / Clinic OS Redesign",
    desc: "Redesigned a dense clinical dashboard into a calm, role-based workspace. Cut task completion time by 41% for nurses through restructured IA and a token-driven design system.",
    tags: ["UX Research", "Design System"],
  },
  {
    slug: "revops",
    size: "w2",
    mock: "RevOps",
    category: "B2B SaaS / 2025",
    title: "RevOps Central / Marketing Site",
    desc: "End-to-end website redesign: research, IA, hi-fi, and a flexible component library the in-house team now maintains solo.",
    tags: ["Web Design", "Component Library"],
  },
  {
    slug: "pulse",
    size: "w3",
    mock: "Pulse",
    category: "Fintech / Mobile",
    title: "Pulse / Personal Finance App",
    desc: "A behaviour-first budgeting app. Onboarding redesigned around mental models, lifting 7-day retention by 28%.",
    tags: ["Mobile UX", "Onboarding"],
  },
  {
    slug: "cura",
    size: "w4",
    mock: "Cura",
    category: "Healthcare",
    title: "Cura / Patient App Redesign",
    desc: "A healthcare app overhaul focused on accessibility (WCAG AA) and emotional tone. Rebuilt the appointment flow end-to-end.",
    tags: ["UX Redesign", "Accessibility"],
  },
  {
    slug: "atelier",
    size: "w5",
    mock: "Atelier",
    category: "E-commerce",
    title: "Atelier / DTC Storefront",
    desc: "Conversion-led redesign of a boutique DTC storefront. New PDP lifted add-to-cart by 22%.",
    tags: ["UX", "CRO"],
  },
];

export type Testimonial = {
  initials: string;
  variant: "a1" | "a2" | "a3";
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    initials: "IA",
    variant: "a1",
    quote:
      "Naman redesigned our entire clinic OS from the ground up. His user research surfaced pain points our team had missed for two years, and the design system he delivered is still the backbone of our product.",
    name: "Ishika A.",
    role: "Product Lead / Healthcare SaaS",
  },
  {
    initials: "MD",
    variant: "a2",
    quote:
      "He redesigned our web app with a level of UX rigour I hadn't seen before. His grasp of component libraries, Tailwind, Bootstrap, and custom tokens accelerated our revamp dramatically.",
    name: "Mudit D.",
    role: "Founder / B2B SaaS",
  },
  {
    initials: "MV",
    variant: "a3",
    quote:
      "From day one till execution, Naman handled the UX redesign with precision and detail. His approach to understanding the vision and converting it into a live, accessible product is immaculate.",
    name: "Manoj V.",
    role: "CEO / Healthtech Startup",
  },
  {
    initials: "DR",
    variant: "a1",
    quote:
      "Extremely talented designer with great communication and a relentless eye for detail. He worked closely with our engineering team, carried the UX ownership end-to-end, and elevated every screen.",
    name: "Danny R.",
    role: "Product Manager / SaaS Platform",
  },
  {
    initials: "RS",
    variant: "a2",
    quote:
      "Naman is a great designer: responsive, flexible, and genuinely open to feedback. The Figma flows and design documentation he delivered were the cleanest handoff our dev team had ever received.",
    name: "Rishubh S.",
    role: "Co-founder / RevOps Central",
  },
  {
    initials: "P",
    variant: "a3",
    quote:
      "A true team player. He brainstormed, iterated, and delivered, with amazing character and dedication to the craft. The design system he left behind still scales with us a year later.",
    name: "Pratik",
    role: "CTO / SaaS Startup",
  },
];

export type AIFlowRow = {
  label: string;
  kind: "human" | "ai";
  step: string; // shown in the ico circle
};

export const aiFlows = {
  ideation: {
    title: "AI as a <em>divergence engine</em>.",
    description:
      "I prompt AI tools with the refined user flows to generate 15–20 low-fi wireframe variations in minutes. The goal isn't to use them; it's to escape my own defaults and surface layouts I wouldn't have sketched. Then I manually rebuild the user flows, fixing the IA gaps AI can't perceive.",
    rows: [
      { kind: "human", step: "1", label: "Refined user flows + IA" },
      { kind: "ai", step: "✦", label: "Generate 15–20 wireframe variants" },
      { kind: "ai", step: "✦", label: "Surface unexpected layouts" },
      { kind: "human", step: "2", label: "Curate, fix flows, rebuild low-fi" },
      { kind: "human", step: "3", label: "Heuristic review + edge cases" },
    ] satisfies AIFlowRow[],
  },
  generation: {
    title: "AI generates the <em>first 70%</em>.",
    description:
      "AI tools turn the refined low-fi into hi-fi starting points: component layouts, colour systems, spacing scales. I take the last 30%: typographic rhythm, accessibility pressure-tests, motion choreography, and the micro-details that separate 'good from afar' from genuinely good.",
    rows: [
      { kind: "human", step: "1", label: "Refined low-fi + design tokens" },
      { kind: "ai", step: "✦", label: "Generate hi-fi component layouts" },
      { kind: "ai", step: "✦", label: "Colour & spacing exploration" },
      { kind: "human", step: "2", label: "Polish typography & motion" },
      { kind: "human", step: "3", label: "Accessibility audit & QA" },
    ] satisfies AIFlowRow[],
  },
} as const;