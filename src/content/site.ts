export const site = {
  name: "Mohan Reddy Mallela",
  role: "UI/UX Designer & Frontend Developer",
  tagline: "Crafting Scalable UI Experiences",
  /** Short line under hero — cinematic hook */
  storyHook:
    "Interfaces that feel instant, read beautifully, and scale with the product.",
  description:
    "UI developer with 4+ years building high-performance web experiences with React, Next.js, and design systems. Focused on performance, SEO, and Core Web Vitals.",
  email: "hello@mohanreddy.dev",
  location: "India",
  social: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
} as const;

export const about = {
  headline: "Where design intent meets shipped code.",
  body: [
    "I bridge Figma and the browser—shipping accessible, responsive interfaces that load fast and rank well.",
    "From Drupal headless integrations to Next.js SSR/SSG, every layer is tuned: motion that respects hardware, typography that holds attention, and Core Web Vitals that stay green.",
  ],
};

export const skills = [
  { name: "React", category: "Core" },
  { name: "Next.js", category: "Core" },
  { name: "TypeScript", category: "Core" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Drupal (Headless)", category: "CMS" },
  { name: "WordPress", category: "CMS" },
  { name: "Figma", category: "Design" },
  { name: "Adobe XD", category: "Design" },
  { name: "Design Systems", category: "Design" },
  { name: "Prototyping", category: "Design" },
  { name: "Performance & CWV", category: "Focus" },
  { name: "SEO", category: "Focus" },
] as const;

export const projects = [
  {
    title: "Business Setup Worldwide",
    stack: "Next.js · Tailwind · Drupal Headless",
    summary:
      "Enterprise marketing experience with reusable components, strong SEO, and measurable performance wins.",
    highlights: ["SSR/SSG patterns", "JSON:API CMS", "Core Web Vitals"],
    accent: "from-sky-500/20 to-cyan-500/5",
  },
  {
    title: "Commitbiz",
    stack: "Drupal · Bootstrap · JavaScript",
    summary:
      "Polished UI/UX delivery with responsive layouts and search-friendly structure.",
    highlights: ["Responsive system", "UI refinement", "SEO foundations"],
    accent: "from-violet-500/20 to-fuchsia-500/5",
  },
] as const;

export const storySections = {
  about: {
    chapter: "01",
    eyebrow: "Philosophy",
    subtitle:
      "A single thread from component APIs to content models—so teams ship faster without sacrificing polish.",
  },
  skills: {
    chapter: "02",
    eyebrow: "Capability",
    title: "A toolkit tuned for design systems and shipping.",
    subtitle:
      "The stack is intentional: modern frontends, headless CMS where it matters, and design tooling that stays in sync with production.",
  },
  projects: {
    chapter: "03",
    eyebrow: "Selected work",
    title: "Product-grade interfaces, engineered for speed and clarity.",
    subtitle:
      "Case studies told the Apple way—big canvas, quiet type, and proof in the performance story.",
  },
  experience: {
    chapter: "04",
    eyebrow: "Experience",
    title: "A focused track record in shipping and refinement.",
    subtitle:
      "Years of turning complex requirements into calm, fast experiences—measured in metrics and retention.",
  },
  contact: {
    chapter: "05",
    eyebrow: "Collaborate",
    title: "Let’s build something amazing",
    subtitle:
      "Tell me about your product, audience, and timeline. I’ll reply with a clear path forward.",
  },
} as const;

export const experience = [
  {
    role: "UI Developer",
    company: "Digilabs LLP",
    period: "2022 — Present",
    points: [
      "Built high-performance Next.js apps with SSR/SSG.",
      "Integrated Drupal headless CMS via JSON:API.",
      "Improved Core Web Vitals, SEO, and component reuse across properties.",
    ],
  },
] as const;
