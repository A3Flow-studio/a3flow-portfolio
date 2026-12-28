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
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Lab", href: "#lab" },
  { label: "Approach", href: "#approach" },
];

export const NAV_CTA: NavItem = {
  label: "Let's Talk",
  href: "#contact",
};

export const HERO_PAVILION_SCENE = {
  image: "/images/hero-pavilion-panorama.jpg",
  imageAlt:
    "Serene curved architectural concrete pavilion with three horizontal shadow grooves overlooking a calm mirror-still reflection pool under soft overcast daylight",
  label: "Architectural Pavilion",
} as const;

export const HERO_CONTENT = {
  descriptor: "A3Flow® | Creative Technology Studio",
  headline: "Ideas in Motion.",
  statement: "Built by Three. Shipped as One.",
  introPrefix: "A3Flow®",
  introBody:
    " is a creative technology studio uniting design, engineering, and product thinking. Built by three, shipped as one.",
  description:
    "We unite design, engineering, and product thinking to shape concepts into distinctive digital experiences, built with precision, tested through experimentation, and ready for real-world use.",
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
    "A3Flow sits at the intersection of craft, code, and product strategy. We do not treat aesthetics and engineering as separate phases. We build them together from the first sketch.",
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
      "Speak directly with the three minds shaping and building the work, never diluted through account layers.",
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
      "Commission directly via invoice or securely through our Fiverr Studio profile, built for global trust.",
  },
];

export type ServicePillarId = "brand" | "digital" | "motion-3d";

export interface ServicePillar {
  id: ServicePillarId;
  index: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  pillarId: ServicePillarId;
  pillarIndex: string;
  title: string;
  description: string;
}

export const SERVICES_CONTENT = {
  label: "Our Services",
  defaultSummary:
    "Seven specialized disciplines united across three core pillars, shaped directly by our three founders.",
  pillars: [
    {
      id: "brand",
      index: "01",
      title: "Brand",
      summary:
        "Positioning, visual identity, and campaign storytelling built for lasting brand equity.",
      image: "/images/approach-02-define.jpg",
      imageAlt:
        "Monochrome brand grid architecture and visual identity layouts pinned neatly to a warm limewash plaster wall.",
    },
    {
      id: "digital",
      index: "02",
      title: "Digital Products",
      summary:
        "Fast, resilient web platforms and mobile applications engineered around clarity and tactile craft.",
      image: "/images/approach-04-deliver.jpg",
      imageAlt:
        "Digital web and mobile product interfaces reviewed side by side on a sunlit travertine studio desk.",
    },
    {
      id: "motion-3d",
      index: "03",
      title: "Motion & 3D",
      summary:
        "Kinetic systems and three-dimensional visuals crafted with spatial restraint and purpose.",
      image: "/images/hero-pavilion-panorama.jpg",
      imageAlt:
        "Sculptural curved architectural concrete pavilion with three shadow grooves overlooking a calm reflection pool.",
    },
  ] satisfies ServicePillar[],
  items: [
    {
      id: "brand-strategy",
      pillarId: "brand",
      pillarIndex: "01",
      title: "Brand Strategy",
      description:
        "Positioning, narrative architecture, and competitive clarity that give your brand an unmistakable place in the market.",
    },
    {
      id: "brand-identity",
      pillarId: "brand",
      pillarIndex: "01",
      title: "Brand Identity",
      description:
        "Cohesive visual systems, typography, and art direction crafted to stay recognizable across every touchpoint.",
    },
    {
      id: "content-campaigns",
      pillarId: "brand",
      pillarIndex: "01",
      title: "Content & Campaigns",
      description:
        "Editorial direction, launch visuals, and campaign assets built to earn attention and move audiences.",
    },
    {
      id: "web",
      pillarId: "digital",
      pillarIndex: "02",
      title: "Web",
      description:
        "Bespoke websites and digital platforms engineered for speed, tactile interaction, and lasting presence.",
    },
    {
      id: "mobile-app",
      pillarId: "digital",
      pillarIndex: "02",
      title: "Mobile App",
      description:
        "Intuitive iOS and Android product experiences designed around clarity, fluid motion, and everyday utility.",
    },
    {
      id: "motion",
      pillarId: "motion-3d",
      pillarIndex: "03",
      title: "Motion",
      description:
        "Purposeful kinetic typography, interface choreography, and brand motion that bring stillness into focus.",
    },
    {
      id: "3d-design",
      pillarId: "motion-3d",
      pillarIndex: "03",
      title: "3D Design",
      description:
        "Architectural spatial visuals, product renders, and interactive 3D elements crafted with material restraint.",
    },
  ] satisfies ServiceItem[],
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
  year?: string;
  featured: boolean;
  previewTone: WorkPreviewTone;
  shortDescription: string;
  image?: string;
  imageAlt?: string;
}

export const WORKS_CONTENT = {
  label: "Selected Works",
  description:
    "A curated selection of web platforms, mobile applications, enterprise tooling, and interactive web experiences built by A3Flow.",
  viewAllLabel: "View All 09 Works",
  emptyMessage:
    "No projects match this filter yet. Explore all works or request a private walkthrough.",
  projects: [
    {
      id: "pmw-inbis",
      index: "01",
      name: "PMW Inbis",
      category: "Web",
      featured: true,
      previewTone: "obsidian",
      shortDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.",
    },
    {
      id: "terava",
      index: "02",
      name: "Terava",
      category: "Mobile App",
      featured: true,
      previewTone: "alabaster",
      shortDescription:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    },
    {
      id: "axentra",
      index: "03",
      name: "Axentra",
      category: "Atlassian App",
      featured: true,
      previewTone: "obsidian",
      shortDescription:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    },
    {
      id: "fishingpedia",
      index: "04",
      name: "FishingPedia",
      category: "Game Web",
      featured: true,
      previewTone: "stone",
      shortDescription:
        "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt.",
    },
    {
      id: "oopedia",
      index: "05",
      name: "OOPedia",
      category: "Web",
      featured: false,
      previewTone: "alabaster",
      shortDescription:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    },
    {
      id: "bankku",
      index: "06",
      name: "BankKu",
      category: "Web",
      featured: false,
      previewTone: "obsidian",
      shortDescription:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    },
    {
      id: "plainly",
      index: "07",
      name: "Plainly",
      category: "Mobile App",
      featured: false,
      previewTone: "stone",
      shortDescription:
        "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur.",
    },
    {
      id: "memora",
      index: "08",
      name: "Memora",
      category: "Web",
      featured: false,
      previewTone: "alabaster",
      shortDescription:
        "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam.",
    },
    {
      id: "basement-ready",
      index: "09",
      name: "Basement Ready",
      category: "Web",
      featured: false,
      previewTone: "obsidian",
      shortDescription:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.",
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
    "Between client commissions, we run internal explorations to examine emerging tools, motion systems, and new interaction models. Experimentation is not side decoration. It is how we stay sharp and bring proven ideas into production work.",
  playgroundLabel: "Live Study 01: Modular Triple-Line Matrix",
  playgroundHint: "Click any tile to shift flow. Ports stay tangent aligned.",
  tracks: [
    {
      id: "ai",
      index: "01",
      title: "Artificial Intelligence",
      summary:
        "Exploring calm, utility-first interfaces for AI workflows, where intelligence stays legible and human control remains intact.",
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
  milestone: string;
  image: string;
  imageAlt: string;
}

export const APPROACH_CONTENT = {
  label: "Our Approach",
  headline: "Structured enough to trust. Flexible enough to explore.",
  description: "Four deliberate stages, each building on the last.",
  note: "Async-friendly workflow across time zones",
  cta: { label: "Start a project with us", href: "#contact" },
  stages: [
    {
      index: "01",
      title: "Discover",
      lead: "Listen closely. Question assumptions.",
      description:
        "We immerse ourselves in your context, audience, and constraints to uncover the real problem worth solving, not just the surface symptom.",
      microcopy: "Context, clarity, and opportunity mapping",
      milestone: "Strategy & Architecture Brief",
      image: "/images/approach-01-discover.jpg",
      imageAlt:
        "Three A3Flow founders gathered around a pale travertine studio table reviewing sketches, notebooks, and architecture diagrams during discovery.",
    },
    {
      index: "02",
      title: "Define",
      lead: "Set direction with intent.",
      description:
        "We align on positioning, architecture, and priorities so every design and technical decision serves a shared objective.",
      microcopy: "Strategy, scope, and system foundations",
      milestone: "Approved Blueprint & System",
      image: "/images/approach-02-define.jpg",
      imageAlt:
        "Three A3Flow founders aligning on monochrome grid layouts and structural wireframes pinned neatly to a warm limewash plaster wall.",
    },
    {
      index: "03",
      title: "Develop",
      lead: "Design and engineer in parallel.",
      description:
        "Visuals, interaction prototypes, and production code evolve together, eliminating handoff friction and testing ideas in the browser early.",
      microcopy: "Iterative craft, prototyping, and build",
      milestone: "Live Interactive Staging Build",
      image: "/images/approach-03-develop.jpg",
      imageAlt:
        "Three A3Flow founders collaborating along a pale oak workbench with matte-black laptops and a studio display while prototyping and engineering together.",
    },
    {
      index: "04",
      title: "Deliver",
      lead: "Refine, validate, and ship cleanly.",
      description:
        "We polish performance, responsiveness, and edge cases across devices, then hand over clean code and documentation built to last.",
      microcopy: "QA, launch readiness, and clean handover",
      milestone: "Production Launch & Handover",
      image: "/images/approach-04-deliver.jpg",
      imageAlt:
        "A3Flow founders inspecting a refined digital product side by side on a smartphone and laptop at a sunlit travertine desk before launch.",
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
    "A3Flow is built by three minds spanning design, technology, and product. When you work with us, you speak directly with the people thinking through your problem and shipping the final build, with no account managers or diluted handoffs.",
  closing:
    "Small by design. Senior in execution. Built by three, shipped as one.",
  microcopy: "Direct collaboration · Zero agency layers",
  cta: { label: "Work directly with the founders", href: "#contact" },
  members: [
    {
      index: "01",
      name: "[Founder Name 01]",
      role: "Co-Founder, Design",
      discipline: "Design",
      bio: "[Short 1–2 sentence perspective on visual systems, interaction craft, and design clarity.]",
      focus: ["UI/UX", "Visual Identity", "Interaction"],
      activeStroke: 0,
    },
    {
      index: "02",
      name: "[Founder Name 02]",
      role: "Co-Founder, Technology",
      discipline: "Technology",
      bio: "[Short 1–2 sentence perspective on engineering architecture, creative code, and performance.]",
      focus: ["Frontend", "Applications", "WebGL"],
      activeStroke: 1,
    },
    {
      index: "03",
      name: "[Founder Name 03]",
      role: "Co-Founder, Product",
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
    "Tell us what you are shaping, whether it is a new product, a brand platform, or an interactive experiment. You will hear directly from our team within one working day.",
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
  location: "[City, Indonesia / Working Worldwide]",
  email: "hello@a3flow.studio",
  copyright: "© 2026 A3Flow®. All rights reserved.",
  channels: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Fiverr", href: "https://www.fiverr.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;
