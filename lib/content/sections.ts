export const site = {
  name: "David Beauchamp",
  role: "Full-stack developer",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

/** Text with optional serif-italic accent runs. */
export type RichSegment = { text: string; accent?: boolean };

export const hero = {
  firstName: "David",
  lastName: "Beauchamp",
  lede: [
    { text: "Builds fast, " },
    { text: "expressive", accent: true },
    { text: " web apps with motion at the core." },
  ] satisfies RichSegment[],
  stackLine: "React / Next.js / TypeScript / GSAP / Three.js",
};

export const about = {
  eyebrow: "About",
  statement: [
    { text: "I design and build full-stack products for startups and small teams. Most projects start as a " },
    { text: "rough idea", accent: true },
    { text: " and ship as a " },
    { text: "production app", accent: true },
    { text: " with accounts, payments and the kind of motion that makes people stay." },
  ] satisfies RichSegment[],
  columns: [
    { label: "Core stack", body: "React, Next.js, TypeScript and Node.js on Vercel and Netlify, with Prisma, Postgres, Supabase and Neon for data." },
    { label: "Motion", body: "GSAP, Three.js and Framer Motion, tuned for 60fps on real phones." },
    { label: "Ships to", body: "The web, plus native iOS and Android builds through Capacitor." },
  ],
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string;
  url: string;
  image: string;
};

export const projects: readonly Project[] = [
  {
    slug: "greeting-card-fun",
    title: "Greeting Card Fun",
    summary: "AI photo e-cards with accounts, scheduling and Stripe credits",
    stack: "Next.js / Gemini / Stripe",
    url: "https://www.greetingcardfun.com",
    image: "/images/portfolio/Greeting-Card-Fun.webp",
  },
  {
    slug: "netflix-roulette",
    title: "Netflix Roulette",
    summary: "Random movie and show picker with 1.3k monthly users",
    stack: "Gatsby / GSAP / OMDB",
    url: "https://tvroulette.app",
    image: "/images/portfolio/Netflix-Roulette.webp",
  },
  {
    slug: "underwater-hockey-map",
    title: "Underwater Hockey Map",
    summary: "A worldwide club directory that players edit themselves",
    stack: "Next.js / Maps / Prisma",
    url: "https://uwhmap.com",
    image: "/images/portfolio/Underwater-Hockey-Map.jpg",
  },
  {
    slug: "restaurant-roulette",
    title: "Restaurant Roulette",
    summary: "Picks a place to eat near you when nobody can decide",
    stack: "Next.js / Places API",
    url: "https://www.restaurantroulette.app",
    image: "/images/portfolio/Restaurant-Roulette.webp",
  },
  {
    slug: "skate-dog",
    title: "Skate Dog",
    summary: "3D skateboarding game for web, iOS and Android",
    stack: "Three.js / Capacitor",
    url: "https://skatedog.daveb.co",
    image: "/images/portfolio/Skate-Dog-the-game.jpg",
  },
];

/** Two marquee rows; the second renders as outlined type and runs the other way. */
export const stackRows = [
  ["React", "Next.js", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "Tailwind"],
  ["GSAP", "Three.js", "Stripe", "Capacitor", "Supabase", "Shopify", "Figma"],
] as const;

export type FaqItem = {
  question: string;
  /** Supports inline markdown links: [label](https://…) */
  answer: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const faqItems: readonly FaqItem[] = [
  {
    question: "Are you available for work?",
    answer:
      "Yes. I'm looking for my next role or project, full time or contract. Send me a message below and I'll get back to you.",
  },
  {
    question: "What is your process for building a project?",
    answer:
      "I start with a focused conversation to understand your goals, constraints and growth plans. From there I outline a practical roadmap that fits your needs, timeline and budget, then ship in small, reviewable steps.",
  },
  {
    question: "Are you active on GitHub?",
    answer:
      "Yes. You can find my [GitHub profile here](https://github.com/davidbbe). Most of my client work and some personal projects are private, but a few public repositories are there to look through.",
    image: {
      src: "/images/github-history.jpg",
      alt: "David's GitHub contribution history",
      width: 800,
      height: 400,
    },
  },
];

export const contact = {
  eyebrow: "Contact",
  title: "Got an idea?",
  titleAccent: "Let's build it.",
  body: "Tell me a little about what you're building. I read every message and usually reply within a day.",
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/davidbbe" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/david-beauchamp-91307285/" },
] as const;
