export const site = {
  name: "David Beauchamp",
  role: "Full-stack developer",
  stack: "React, Next.js, TypeScript",
  availability: "Open to work",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export type HeroSegment = { text: string; soft?: boolean };

export const hero = {
  eyebrow: "Full-stack developer · React, Next.js, TypeScript",
  headline: [
    { text: "Five products." },
    { text: "Designed, built and shipped", soft: true },
    { text: "by one developer." },
  ] satisfies HeroSegment[],
  browseHint: "Scroll to browse the work, or click any project for the full story.",
  stackLine: "Next.js · Prisma · PostgreSQL · Stripe · GSAP · Three.js",
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  url: string;
  image: string;
  /** Short label on the gallery card. */
  chip: string;
  /** Highlight the chip in the accent color (reserved for real outcomes). */
  accentChip?: boolean;
  platform: string;
  highlight: string;
  what: string;
  built: string;
  tags: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "greeting-card-fun",
    title: "Greeting Card Fun",
    kind: "AI e-card app",
    url: "https://www.greetingcardfun.com",
    image: "/images/portfolio/Greeting-Card-Fun.webp",
    chip: "AI + Stripe",
    platform: "Web",
    highlight: "Credit-based pricing with Stripe",
    what: "Turns a favorite photo into a funny personalized e-card with AI image generation. People pick a template, upload a face, customize the message, then download or share it by link, email, text or WhatsApp.",
    built: "The whole product: user accounts, credit-based pricing with Stripe, scheduled sending and a community gallery of shared cards, with GSAP motion throughout.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "Neon", "Stripe", "GSAP", "Vercel", "Better Auth", "Gemini API"],
  },
  {
    slug: "netflix-roulette",
    title: "Netflix Roulette",
    kind: "Movie and show picker",
    url: "https://tvroulette.app",
    image: "/images/portfolio/Netflix-Roulette.webp",
    chip: "1.3k monthly users",
    accentChip: true,
    platform: "Web",
    highlight: "1.3k monthly users and a top Google rank",
    what: "Searches IMDB, TMDB, OMDB and JustWatch to pick a movie or TV show to watch when you can't decide.",
    built: "An interactive UI with layered animations designed to hold attention. It has over 1.3k monthly active users and ranks near the top of Google for \"Netflix Roulette\".",
    tags: ["Gatsby.js", "GSAP", "Styled Components", "React Query", "Contentful", "Netlify", "IMDB API", "OMDB API"],
  },
  {
    slug: "skate-dog",
    title: "Skate Dog",
    kind: "3D game",
    url: "https://skatedog.daveb.co",
    image: "/images/portfolio/Skate-Dog-the-game.jpg",
    chip: "Web · iOS · Android",
    platform: "Web, iOS and Android",
    highlight: "Native builds from one codebase",
    what: "A simple skateboarding game set in a 3D environment with a physics simulation.",
    built: "The Three.js world and physics, plus native iOS and Android apps built with Capacitor and a Neon database for high scores.",
    tags: ["React", "Vite", "Tailwind", "Three.js", "Capacitor", "Xcode", "Android Studio", "PostgreSQL", "Neon", "Vercel"],
  },
  {
    slug: "underwater-hockey-map",
    title: "Underwater Hockey Map",
    kind: "Community map",
    url: "https://uwhmap.com",
    image: "/images/portfolio/Underwater-Hockey-Map.jpg",
    chip: "Maps + Places",
    platform: "Web",
    highlight: "Players keep the data current themselves",
    what: "A worldwide map of underwater hockey clubs that anyone can browse.",
    built: "Google Maps and Places integration, login and user accounts, and full create, edit and delete so players keep the club database current themselves.",
    tags: ["Next.js", "NextAuth", "Prisma", "PostgreSQL", "Vercel", "Google Maps API", "Google Places API", "Tailwind", "Shadcn", "React Query"],
  },
  {
    slug: "restaurant-roulette",
    title: "Restaurant Roulette",
    kind: "Location search",
    url: "https://www.restaurantroulette.app",
    image: "/images/portfolio/Restaurant-Roulette.webp",
    chip: "Places API",
    platform: "Web",
    highlight: "Location-aware search",
    what: "Finds restaurants around your location and picks one for you.",
    built: "Google Places and Maps search tied to the visitor's location, built on Next.js with Shadcn and React Query.",
    tags: ["Next.js", "Google Maps API", "Google Places API", "Vercel", "Tailwind", "Shadcn", "React Query"],
  },
];

export const about = {
  eyebrow: "About",
  heading: "I'm David, a full-stack developer who",
  headingAccent: "designs in motion.",
  body: "Most of my work is with startups and early teams, where one person often owns the product from the database schema to the last easing curve. I like that. It means fast iteration and nothing lost between design and code.",
  capabilities: [
    { label: "Product engineering", detail: "Next.js, Node.js, Prisma, PostgreSQL" },
    { label: "Payments and accounts", detail: "Stripe, Better Auth, NextAuth" },
    { label: "Motion and 3D", detail: "GSAP, Three.js, Framer Motion" },
    { label: "Native apps", detail: "Capacitor for iOS and Android" },
  ],
};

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
  title: "Have a project",
  titleSoft: "in mind?",
  body: "Tell me a little about what you're building. I read every message and usually reply within a day.",
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/davidbbe" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/david-beauchamp-91307285/" },
] as const;
