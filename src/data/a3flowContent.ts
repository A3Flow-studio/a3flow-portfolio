export type A3Theme = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
}

export const BRAND = {
  name: "A3Flow®",
  category: "Creative Technology Studio",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Works", href: "/works" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export const NAV_CTA: NavItem = {
  label: "Let's Talk",
  href: "#contact",
};

export const STUDIO_DOMAINS = [
  "AI",
  "Game",
  "SaaS",
  "ERP",
  "Web3",
] as const;

export const HERO_PAVILION_SCENE = {
  image: "/images/hero-pavilion-panorama.jpg",
  imageAlt:
    "Serene curved architectural concrete pavilion with three horizontal shadow grooves overlooking a calm mirror-still reflection pool under soft overcast daylight",
  label: "Architectural Pavilion",
} as const;

export const HERO_CONTENT = {
  introPrefix: "A3Flow®",
  introBody:
    " is a creative technology studio uniting design, engineering, and product thinking. Built by three, shipped as one.",
  mobileSummary:
    "A creative technology studio uniting design, engineering, and product thinking.",
  secondaryCta: { label: "Commission via Fiverr", href: "https://www.fiverr.com/" },
  availability: "Open for Commissions · Worldwide",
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

export type ServicePillarId =
  | "product-web"
  | "systems-ai"
  | "interactive-tech";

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
  index: string;
  pillarId: ServicePillarId;
  title: string;
  description: string;
  deliverables: readonly string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  typicalWeeks: {
    startOffset: number;
    duration: number;
  };
}

export interface ServiceEngagementMode {
  id: "full-project" | "focused-sprint" | "fiverr-escrow";
  label: string;
  summary: string;
  bestFor: string;
  speedFactor: number;
  contactPath: "Direct Studio" | "Fiverr Escrow";
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactPrefill {
  scopes: string[];
  engagement: "Direct Studio" | "Fiverr Escrow";
  timeline: "2 to 4 weeks" | "1 to 2 months" | "Flexible";
  note?: string;
  nonce: number;
}

export const SERVICE_ENGAGEMENT_MODES: readonly ServiceEngagementMode[] = [
  {
    id: "full-project",
    label: "Full Project",
    summary:
      "End-to-end scope agreed upfront with clear phase sign-offs from discovery through clean handover.",
    bestFor:
      "Web platforms, mobile apps, SaaS or ERP systems, and multi-discipline builds.",
    speedFactor: 1,
    contactPath: "Direct Studio",
  },
  {
    id: "focused-sprint",
    label: "Focused Sprint",
    summary:
      "Compressed, senior-led execution built to ship one decisive milestone without heavy discovery overhead.",
    bestFor:
      "UI/UX prototypes, landing pages, AI feature integrations, and interactive sections.",
    speedFactor: 0.65,
    contactPath: "Direct Studio",
  },
  {
    id: "fiverr-escrow",
    label: "Fiverr Escrow",
    summary:
      "The same three founders and studio quality, commissioned through Fiverr milestone protection.",
    bestFor:
      "International clients who prefer platform escrow and structured order tracking.",
    speedFactor: 1,
    contactPath: "Fiverr Escrow",
  },
];

export const SERVICES_FAQ: readonly ServiceFaqItem[] = [
  {
    id: "single-discipline",
    question: "Can we book just one discipline?",
    answer:
      "Yes. You can commission a single service such as a Web Platform, Mobile App, SaaS System, AI integration, or Interactive Motion build, or combine several disciplines under one unified architecture.",
  },
  {
    id: "who-works",
    question: "Who actually does the work on our project?",
    answer:
      "You work directly with A3Flow's three founders across design, engineering, and product. There are no account managers or junior handoffs diluting your brief.",
  },
  {
    id: "payment-options",
    question: "Can we work directly or through Fiverr Escrow?",
    answer:
      "Both options are open. Commission directly with milestone invoices, or book securely through our Fiverr Studio profile if you prefer platform escrow protection.",
  },
  {
    id: "domains",
    question: "What types of industries and products do you build for?",
    answer:
      "Beyond our curated public archive, our engineering team has shipped work across AI, Game, SaaS, ERP, and Web3. Private samples are available on request.",
  },
  {
    id: "revisions",
    question: "How do milestones and approvals work?",
    answer:
      "Every commission runs through clear phase sign-offs: Discover, Define, Develop, and Deliver. Nothing advances to the next stage until you confirm the current direction.",
  },
];

export const SERVICES_CONTENT = {
  defaultSummary:
    "Seven specialized disciplines united across three core pillars, shaped directly by our three founders.",
  pillars: [
    {
      id: "product-web",
      index: "01",
      title: "Product & Web",
      summary:
        "Design systems, custom web platforms, and mobile apps engineered together for speed and everyday clarity.",
      image: "/images/approach-04-deliver.jpg",
      imageAlt:
        "Digital web and mobile product interfaces reviewed side by side on a sunlit travertine studio desk.",
    },
    {
      id: "systems-ai",
      index: "02",
      title: "Systems & AI",
      summary:
        "SaaS platforms, internal tools, and applied AI workflows built to stay fast, reliable, and maintainable.",
      image: "/images/approach-03-develop.jpg",
      imageAlt:
        "Three A3Flow founders prototyping and engineering a web system together along a pale oak workbench.",
    },
    {
      id: "interactive-tech",
      index: "03",
      title: "Interactive Tech",
      summary:
        "Fluid UI choreography, real-time web games, and spatial 3D crafted for 60fps browser performance.",
      image: "/images/hero-pavilion-panorama.jpg",
      imageAlt:
        "Sculptural curved architectural concrete pavilion with three shadow grooves overlooking a calm reflection pool.",
    },
  ] satisfies ServicePillar[],
  items: [
    {
      id: "ui-ux-systems",
      index: "01",
      pillarId: "product-web",
      title: "UI/UX & Design Systems",
      description:
        "Product architecture, user flows, interactive prototypes, and code-ready component systems built for engineering speed.",
      deliverables: [
        "Product Flows & UX",
        "Component Library",
        "Design Tokens",
        "Interactive Prototypes",
      ],
      image: "/images/approach-02-define.jpg",
      imageAlt:
        "Monochrome interface wireframes and grid layouts pinned neatly to a warm limewash plaster wall.",
      imagePosition: "object-[48%_28%]",
      typicalWeeks: { startOffset: 0, duration: 2 },
    },
    {
      id: "web-platforms",
      index: "02",
      pillarId: "product-web",
      title: "Web Platforms",
      description:
        "Custom websites and production web applications built with React, TypeScript, and disciplined performance engineering.",
      deliverables: [
        "Frontend Architecture",
        "Responsive Web Build",
        "API Integration",
        "Performance & QA",
      ],
      image: "/images/approach-03-develop.jpg",
      imageAlt:
        "Three A3Flow founders prototyping and engineering a web platform together along a pale oak workbench.",
      imagePosition: "object-[50%_28%]",
      typicalWeeks: { startOffset: 1, duration: 4 },
    },
    {
      id: "mobile-apps",
      index: "03",
      pillarId: "product-web",
      title: "Mobile Apps",
      description:
        "Fast, intuitive iOS and Android applications engineered around clarity, smooth navigation, and everyday utility.",
      deliverables: [
        "Cross-Platform Build",
        "iOS & Android UI",
        "State & Offline Flows",
        "Store-Ready Handover",
      ],
      image: "/images/approach-04-deliver.jpg",
      imageAlt:
        "A3Flow founders reviewing a mobile app interface alongside a desktop build on a sunlit travertine desk.",
      imagePosition: "object-[50%_28%]",
      typicalWeeks: { startOffset: 2, duration: 5 },
    },
    {
      id: "saas-systems",
      index: "04",
      pillarId: "systems-ai",
      title: "SaaS & Custom Systems",
      description:
        "Scalable SaaS platforms, ERP dashboards, and enterprise extensions such as Atlassian apps built for daily load.",
      deliverables: [
        "System Architecture",
        "Dashboard & CRUD Views",
        "Role & Data Workflows",
        "Enterprise Extensions",
      ],
      image: "/images/approach-01-discover.jpg",
      imageAlt:
        "Three A3Flow founders reviewing system architecture notes and technical diagrams at a pale travertine studio table.",
      imagePosition: "object-[50%_28%]",
      typicalWeeks: { startOffset: 2, duration: 5 },
    },
    {
      id: "ai-automation",
      index: "05",
      pillarId: "systems-ai",
      title: "AI & Automation",
      description:
        "Applied AI integrations, intelligent workflows, and modern Web3 product tooling grounded in reliable engineering.",
      deliverables: [
        "LLM & API Integrations",
        "Workflow Automation",
        "AI Product Interfaces",
        "Web3 Frontend Tooling",
      ],
      image: "/images/approach-03-develop.jpg",
      imageAlt:
        "Three A3Flow founders collaborating along a studio workbench while building automated software workflows.",
      imagePosition: "object-[72%_32%]",
      typicalWeeks: { startOffset: 3, duration: 3 },
    },
    {
      id: "motion-3d-web",
      index: "06",
      pillarId: "interactive-tech",
      title: "Motion & 3D Web",
      description:
        "Purposeful UI choreography, 60fps scroll storytelling, and lightweight interactive 3D elements built for the browser.",
      deliverables: [
        "Motion Language",
        "UI & Scroll Choreography",
        "Interactive Web 3D",
        "Reduced-Motion Fallbacks",
      ],
      image: "/images/hero-pavilion-panorama.jpg",
      imageAlt:
        "Serene curved architectural concrete pavilion framed in soft overcast light overlooking still water.",
      imagePosition: "object-[34%_50%]",
      typicalWeeks: { startOffset: 4, duration: 2 },
    },
    {
      id: "game-interactive",
      index: "07",
      pillarId: "interactive-tech",
      title: "Game & Interactive Web",
      description:
        "Browser-based games, real-time interactive logic, and playful web systems built with crisp visual responsiveness.",
      deliverables: [
        "Game Logic & Loops",
        "Canvas & HUD Interfaces",
        "Progression Systems",
        "Browser Optimization",
      ],
      image: "/images/hero-pavilion-panorama.jpg",
      imageAlt:
        "Sculptural architectural concrete form with three horizontal shadow grooves representing spatial interactive engineering.",
      imagePosition: "object-[68%_50%]",
      typicalWeeks: { startOffset: 3, duration: 4 },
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
  description: "Four deliberate stages, each building on the last.",
  note: "Async-friendly workflow across time zones",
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

export interface ContactSubmission {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export const CONTACT_CONTENT = {
  email: "a3flow.studio@gmail.com",
  fiverrLabel: "Commission via Fiverr",
  fiverrUrl: "https://www.fiverr.com/",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/a3flow.co" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;

export const FOOTER_CONTENT = {
  statement: "Built by Three. Shipped as One.",
  description:
    "A3Flow® is an independent creative technology studio uniting design, engineering, and product thinking.",
  email: "a3flow.studio@gmail.com",
  copyright: "© 2026 A3Flow®. All rights reserved.",
  channels: [
    { label: "Instagram", href: "https://www.instagram.com/a3flow.co" },
    { label: "Fiverr", href: "https://www.fiverr.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;
