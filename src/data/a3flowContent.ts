import type { ActiveModuleId } from "../lib/a3PatternEngine";

export type A3Theme = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
}

export const BRAND = {
  name: "A3Flow®",
  category: "Creative Technology Studio",
  tagline: "Ideas in Motion.",
  statement: "Built by Three. Shipped as One.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Works", href: "#works" },
  { label: "Expertise", href: "#expertise" },
  { label: "Studio", href: "#studio" },
  { label: "Lab", href: "#lab" },
  { label: "Approach", href: "#approach" },
];

export const NAV_CTA: NavItem = {
  label: "Let's Talk",
  href: "#contact",
};

export interface HeroDeckCard {
  id: string;
  index: string;
  label: string;
  image: string;
  imageAlt: string;
}

export const HERO_DECK_CARDS: readonly HeroDeckCard[] = [
  {
    id: "deck-01",
    index: "01",
    label: "Architecture",
    image: "/images/hero-card-2.jpg",
    imageAlt:
      "Minimalist curved architectural concrete facade with three parallel shadow grooves in warm sunlight",
  },
  {
    id: "deck-02",
    index: "02",
    label: "Form & Precision",
    image: "/images/hero-card-1.jpg",
    imageAlt:
      "Sculptural brushed dark anodized aluminum triple-ribbon object on a warm alabaster stone plinth",
  },
  {
    id: "deck-03",
    index: "03",
    label: "Studio Practice",
    image: "/images/hero-card-3.jpg",
    imageAlt:
      "Overhead view of a serene minimalist creative technology studio desk with prototype hardware and sketchbook",
  },
  {
    id: "deck-04",
    index: "04",
    label: "Optical Study",
    image: "/images/hero-card-4.jpg",
    imageAlt:
      "Macro photograph of a dark smoked optical glass prism refracting soft monochrome daylight caustics",
  },
];

export const HERO_PAVILION_SCENE = {
  image: "/images/hero-pavilion-panorama.jpg",
  imageAlt:
    "Serene curved architectural concrete pavilion with three horizontal shadow grooves overlooking a calm mirror-still reflection pool under soft overcast daylight",
  label: "Architectural Pavilion",
} as const;

export const HERO_CONTENT = {
  descriptor: "A3Flow® — Creative Technology Studio",
  headline: "Ideas in Motion.",
  statement: "Built by Three. Shipped as One.",
  introPrefix: "A3Flow®",
  introBody:
    " is a creative technology studio uniting design, engineering, and product thinking — built by three, shipped as one.",
  description:
    "We unite design, engineering, and product thinking to shape concepts into distinctive digital experiences — built with precision, tested through experimentation, and ready for real-world use.",
  primaryCta: { label: "Explore Selected Works", href: "#works" },
  secondaryCta: { label: "Commission via Fiverr", href: "https://www.fiverr.com/" },
  availability: "Open for Commissions · Worldwide",
  scrollHint: "Scroll to explore",
} as const;

export const STUDIO_CONTENT = {
  label: "Studio",
  meta: "Design × Technology × Product",
  headline: "Where design clarity meets technical ambition.",
  intro:
    "A3Flow sits at the intersection of craft, code, and product strategy. We do not treat aesthetics and engineering as separate phases — we build them together from the first sketch.",
  extended:
    "Most digital work loses momentum in translation: strategy becomes a deck, design becomes a static mockup, and engineering inherits the compromises. We work differently. As a compact creative technology studio, we explore new possibilities, question default patterns, and carry every decision all the way to a living product.",
  cta: { label: "How we think", href: "#approach" },
} as const;

export interface StudioStandardItem {
  index: string;
  title: string;
  detail: string;
}

export const STUDIO_STANDARD: readonly StudioStandardItem[] = [
  {
    index: "01",
    title: "Direct Founder Access",
    detail:
      "Speak directly with the three minds shaping and building the work — never diluted through account layers.",
  },
  {
    index: "02",
    title: "Zero Handoff Gaps",
    detail:
      "Design systems, interaction prototypes, and production code evolve in parallel from day one.",
  },
  {
    index: "03",
    title: "Clear Phase Sign-Offs",
    detail:
      "Four transparent stages where each milestone closes with your confirmation before the next opens.",
  },
  {
    index: "04",
    title: "Direct or Fiverr Escrow",
    detail:
      "Commission directly via invoice or securely through our Fiverr Studio profile — built for global trust.",
  },
];

export interface ExpertiseDiscipline {
  index: string;
  title: string;
  headline: string;
  shortDescription: string;
  detailedDescription: string;
  capabilities: readonly string[];
  microcopy: string;
  moduleId: ActiveModuleId;
}

export const EXPERTISE_CONTENT = {
  label: "Expertise",
  range: "01–03",
  headline: "Three disciplines. One continuous flow.",
  description:
    "Every engagement draws from design, technology, and product thinking — calibrated to what your work actually needs to succeed.",
  cta: { label: "Discuss your scope", href: "#contact" },
  disciplines: [
    {
      index: "01",
      title: "Design",
      headline: "Interfaces people remember — and understand immediately.",
      shortDescription:
        "Visual systems and interactive experiences crafted for clarity, character, and lasting brand equity.",
      detailedDescription:
        "Good design removes hesitation before a user ever reads the fine print. We shape cohesive visual languages, intuitive product journeys, and responsive interaction patterns that make complex offerings feel effortless and unmistakably yours.",
      capabilities: [
        "UI/UX Design",
        "Digital Experience Design",
        "Visual Identity",
        "Interaction Design",
      ],
      microcopy: "Crafted for legibility, presence, and tactile precision.",
      moduleId: 3,
    },
    {
      index: "02",
      title: "Technology",
      headline: "Engineering that honors every detail of the design.",
      shortDescription:
        "Fast, resilient web platforms, applications, and interactive frontends built to perform in production.",
      detailedDescription:
        "Ideas only matter when they run smoothly on real devices. We write clean, maintainable code across modern web architectures and creative frontends — translating ambitious motion, layout, and functionality into software that loads fast and scales cleanly.",
      capabilities: [
        "Web Development",
        "Application Development",
        "Creative Development",
        "Technical Implementation",
      ],
      microcopy: "Built for speed, responsiveness, and long-term stability.",
      moduleId: 1,
    },
    {
      index: "03",
      title: "Product",
      headline: "Turning early conviction into a product with direction.",
      shortDescription:
        "Focused product strategy, rapid prototyping, and concept validation before heavy commitments.",
      detailedDescription:
        "Building the right thing matters more than building quickly in the wrong direction. We help founders and teams sharpen positioning, map user flows, and test working prototypes early — so every engineering hour moves the product forward.",
      capabilities: [
        "Product Strategy",
        "Digital Product Development",
        "Prototyping",
        "Concept Development",
      ],
      microcopy: "Structured around user value, clarity, and commercial intent.",
      moduleId: 5,
    },
  ] satisfies ExpertiseDiscipline[],
} as const;

export type WorkCategory =
  | "All"
  | "Web"
  | "Mobile App"
  | "Atlassian App"
  | "Game Web";

export const WORK_CATEGORIES: readonly WorkCategory[] = [
  "All",
  "Web",
  "Mobile App",
  "Atlassian App",
  "Game Web",
];

export type WorkPreviewTone = "alabaster" | "obsidian" | "stone";

export interface WorkProject {
  id: string;
  index: string;
  name: string;
  category: Exclude<WorkCategory, "All">;
  tags: readonly Exclude<WorkCategory, "All">[];
  industry: string;
  year?: string;
  featured: boolean;
  previewTone: WorkPreviewTone;
  shortDescription: string;
  challenge: string;
  approach: string;
  outcome: string;
  disciplines: readonly string[];
  matrixIndex: 0 | 1 | 2 | 3;
  image?: string;
  imageAlt?: string;
}

export const WORKS_CONTENT = {
  label: "Selected Works",
  headline: "Work shaped for the real world.",
  description:
    "A curated selection of web platforms, mobile applications, enterprise tooling, and interactive web experiences built by A3Flow.",
  archiveNote: "04 Featured · 09 Archive",
  featuredNote: "04 Featured · 09 Archive",
  viewAllLabel: "View All 09 Works",
  emptyMessage:
    "No projects match this filter yet — explore all works or request a private walkthrough.",
  cta: "Inspect Case Study",
  projects: [
    {
      id: "pmw-inbis",
      index: "01",
      name: "PMW Inbis",
      category: "Web",
      tags: ["Web"],
      industry: "[Industry / Sector]",
      featured: true,
      previewTone: "obsidian",
      shortDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.",
      challenge:
        "[Plain-language summary of the core problem, friction, or opportunity addressed.]",
      approach:
        "[How A3Flow combined interface design, engineering, and product thinking to deliver the platform.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["UI/UX Design", "Web Development", "Product Strategy"],
      matrixIndex: 0,
    },
    {
      id: "terava",
      index: "02",
      name: "Terava",
      category: "Mobile App",
      tags: ["Mobile App"],
      industry: "[Industry / Sector]",
      featured: true,
      previewTone: "alabaster",
      shortDescription:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      challenge:
        "[Key usability, workflow, or mobile product challenge Terava needed to solve.]",
      approach:
        "[How A3Flow designed and structured intuitive mobile interactions and resilient architecture.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["Mobile UI/UX", "Application Development", "Interaction Design"],
      matrixIndex: 1,
    },
    {
      id: "axentra",
      index: "03",
      name: "Axentra",
      category: "Atlassian App",
      tags: ["Atlassian App"],
      industry: "[Industry / Sector]",
      featured: true,
      previewTone: "obsidian",
      shortDescription:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      challenge:
        "[Team workflow gap or tooling constraint inside Atlassian products that motivated Axentra.]",
      approach:
        "[How A3Flow translated complex workspace logic into a clear, dependable Atlassian app.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["Product Design", "Atlassian Development", "Technical Implementation"],
      matrixIndex: 2,
    },
    {
      id: "fishingpedia",
      index: "04",
      name: "FishingPedia",
      category: "Game Web",
      tags: ["Game Web"],
      industry: "[Industry / Sector]",
      featured: true,
      previewTone: "stone",
      shortDescription:
        "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt.",
      challenge:
        "[How to make a browser-based game feel responsive, engaging, and cohesive across devices.]",
      approach:
        "[How A3Flow balanced visual identity, interactive feedback loops, and fast web engineering.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["Creative Development", "Interaction Design", "Digital Experience"],
      matrixIndex: 3,
    },
    {
      id: "oopedia",
      index: "05",
      name: "OOPedia",
      category: "Web",
      tags: ["Web"],
      industry: "[Industry / Sector]",
      featured: false,
      previewTone: "alabaster",
      shortDescription:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
      challenge:
        "[Core problem or clarity gap OOPedia aimed to solve on the web.]",
      approach:
        "[How A3Flow organized information hierarchy, visual clarity, and frontend performance.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["UI/UX Design", "Web Development", "Concept Development"],
      matrixIndex: 0,
    },
    {
      id: "bankku",
      index: "06",
      name: "BankKu",
      category: "Web",
      tags: ["Web"],
      industry: "[Industry / Sector]",
      featured: false,
      previewTone: "obsidian",
      shortDescription:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
      challenge:
        "[Key trust, usability, or workflow challenge behind BankKu.]",
      approach:
        "[How A3Flow crafted clear interfaces and structured technical flows for confident everyday use.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["UI/UX Design", "Web Development", "Product Thinking"],
      matrixIndex: 1,
    },
    {
      id: "plainly",
      index: "07",
      name: "Plainly",
      category: "Mobile App",
      tags: ["Mobile App"],
      industry: "[Industry / Sector]",
      featured: false,
      previewTone: "stone",
      shortDescription:
        "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur.",
      challenge:
        "[Mobile experience challenge or friction point Plainly was created to simplify.]",
      approach:
        "[How A3Flow stripped unnecessary complexity down to clean, focused mobile screens.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["Mobile UI/UX", "Application Development", "Prototyping"],
      matrixIndex: 2,
    },
    {
      id: "memora",
      index: "08",
      name: "Memora",
      category: "Web",
      tags: ["Web"],
      industry: "[Industry / Sector]",
      featured: false,
      previewTone: "alabaster",
      shortDescription:
        "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam.",
      challenge:
        "[Core challenge or opportunity Memora set out to address.]",
      approach:
        "[How A3Flow paired calm editorial interface design with responsive web engineering.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["Visual Identity", "Web Development", "UI/UX Design"],
      matrixIndex: 3,
    },
    {
      id: "basement-ready",
      index: "09",
      name: "Basement Ready",
      category: "Web",
      tags: ["Web"],
      industry: "[Industry / Sector]",
      featured: false,
      previewTone: "obsidian",
      shortDescription:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.",
      challenge:
        "[Key communication, layout, or conversion challenge Basement Ready needed resolved.]",
      approach:
        "[How A3Flow designed and built a structured, trustworthy digital presence.]",
      outcome:
        "[Verified deliverable or qualitative result — placeholder ready for real project data.]",
      disciplines: ["UI/UX Design", "Web Development", "Digital Experience"],
      matrixIndex: 0,
    },
  ] as readonly WorkProject[],
};

export interface LabTrack {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export const LAB_CONTENT = {
  label: "Experimental Lab",
  headline: "Where we test what comes next.",
  description:
    "Between client commissions, we run internal explorations to examine emerging tools, motion systems, and new interaction models. Experimentation is not side decoration — it is how we stay sharp and bring proven ideas into production work.",
  playgroundLabel: "Live Study 01 — Modular Triple-Line Matrix",
  playgroundHint: "Click any tile to shift flow. Ports stay tangent aligned.",
  tracks: [
    {
      id: "ai",
      index: "01",
      title: "Artificial Intelligence",
      summary:
        "Exploring calm, utility-first interfaces for AI workflows — where intelligence stays legible and human control remains intact.",
    },
    {
      id: "3d",
      index: "02",
      title: "Three-Dimensional Experiences",
      summary:
        "Testing spatial depth, geometry, and real-time lighting as storytelling tools that serve comprehension rather than spectacle.",
    },
    {
      id: "webgl",
      index: "03",
      title: "WebGL & Shaders",
      summary:
        "Building lightweight procedural graphics and GPU-driven motion that run smoothly without weighing down the browser.",
    },
    {
      id: "interactive",
      index: "04",
      title: "Interactive Experiences",
      summary:
        "Prototyping tactile micro-interactions, responsive physics, and modular pattern systems that reward direct curiosity.",
    },
    {
      id: "emerging",
      index: "05",
      title: "Emerging Technologies",
      summary:
        "Evaluating new web standards, spatial inputs, and runtime capabilities before they become industry defaults.",
    },
    {
      id: "rd",
      index: "06",
      title: "Research & Development",
      summary:
        "Documenting small technical studies and architectural spikes that evolve directly into reusable studio systems.",
    },
  ] satisfies LabTrack[],
} as const;

export interface ApproachStage {
  index: string;
  title: string;
  lead: string;
  description: string;
  microcopy: string;
}

export const APPROACH_CONTENT = {
  label: "Our Approach",
  headline: "Structured enough to trust. Flexible enough to explore.",
  description:
    "Four deliberate stages that keep momentum high and decisions transparent from first conversation to final handoff.",
  note: "Async-friendly workflow across time zones",
  cta: { label: "Start a project with us", href: "#contact" },
  stages: [
    {
      index: "01",
      title: "Discover",
      lead: "Listen closely. Question assumptions.",
      description:
        "We immerse ourselves in your context, audience, and constraints to uncover the real problem worth solving — not just the surface symptom.",
      microcopy: "Context, clarity, and opportunity mapping",
    },
    {
      index: "02",
      title: "Define",
      lead: "Set direction with intent.",
      description:
        "We align on positioning, architecture, and priorities so every design and technical decision serves a shared objective.",
      microcopy: "Strategy, scope, and system foundations",
    },
    {
      index: "03",
      title: "Develop",
      lead: "Design and engineer in parallel.",
      description:
        "Visuals, interaction prototypes, and production code evolve together — eliminating handoff friction and testing ideas in the browser early.",
      microcopy: "Iterative craft, prototyping, and build",
    },
    {
      index: "04",
      title: "Deliver",
      lead: "Refine, validate, and ship cleanly.",
      description:
        "We polish performance, responsiveness, and edge cases across devices, then hand over clean code and documentation built to last.",
      microcopy: "QA, launch readiness, and clean handover",
    },
  ] satisfies ApproachStage[],
} as const;

export interface TeamMember {
  index: string;
  name: string;
  role: string;
  discipline: "Design" | "Technology" | "Product";
  bio: string;
  focus: readonly string[];
  activeStroke: 0 | 1 | 2;
}

export const PEOPLE_CONTENT = {
  label: "The People",
  headline: "Three Perspectives. One Direction.",
  intro:
    "A3Flow is built by three minds spanning design, technology, and product. When you work with us, you speak directly with the people thinking through your problem and shipping the final build — no account managers, no diluted handoffs.",
  closing:
    "Small by design. Senior in execution. Built by three, shipped as one.",
  microcopy: "Direct collaboration · Zero agency layers",
  cta: { label: "Work directly with the founders", href: "#contact" },
  members: [
    {
      index: "01",
      name: "[Founder Name 01]",
      role: "Co-Founder — Design",
      discipline: "Design",
      bio: "[Short 1–2 sentence perspective on visual systems, interaction craft, and design clarity.]",
      focus: ["UI/UX", "Visual Identity", "Interaction"],
      activeStroke: 0,
    },
    {
      index: "02",
      name: "[Founder Name 02]",
      role: "Co-Founder — Technology",
      discipline: "Technology",
      bio: "[Short 1–2 sentence perspective on engineering architecture, creative code, and performance.]",
      focus: ["Frontend", "Applications", "WebGL"],
      activeStroke: 1,
    },
    {
      index: "03",
      name: "[Founder Name 03]",
      role: "Co-Founder — Product",
      discipline: "Product",
      bio: "[Short 1–2 sentence perspective on product strategy, prototyping, and turning ideas into value.]",
      focus: ["Strategy", "Prototyping", "Direction"],
      activeStroke: 2,
    },
  ] satisfies TeamMember[],
} as const;

export interface ContactSubmission {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export const CONTACT_CONTENT = {
  label: "Contact",
  headline: "Have an idea? Let's move it.",
  description:
    "Tell us what you are shaping — whether it is a new product, a brand platform, or an interactive experiment. You will hear directly from our team within one working day.",
  inquiryIntro: "Share a brief overview of your project, timeline, and goals.",
  email: "hello@a3flow.studio",
  fiverrLabel: "Commission via Fiverr",
  fiverrPrompt: "Prefer working through Fiverr?",
  fiverrUrl: "https://www.fiverr.com/",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  scopes: ["Design", "Technology", "Product", "Full Build"] as const,
  nameLabel: "Your Name",
  namePlaceholder: "Jane Doe",
  emailLabel: "Email Address",
  emailPlaceholder: "jane@company.com",
  scopeLabel: "Focus Area",
  messageLabel: "What are you building?",
  messagePlaceholder:
    "Tell us about your project, goals, and ideal timeline.",
  submitLabel: "Send Inquiry",
  sendingLabel: "Sending…",
  successMessage:
    "Inquiry received. One of our founders will respond within 24 hours.",
  errorMessage:
    "Something interrupted the submission. Please try again, or reach us directly by email or Fiverr.",
  slaNote: "Typical response under 24 hours · Remote worldwide",
} as const;

export const FOOTER_CONTENT = {
  statement: "Built by Three. Shipped as One.",
  description:
    "A3Flow® is an independent creative technology studio uniting design, engineering, and product thinking.",
  location: "[City, Indonesia — Working Worldwide]",
  email: "hello@a3flow.studio",
  copyright: "© 2026 A3Flow®. All rights reserved.",
  channels: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Fiverr", href: "https://www.fiverr.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;
