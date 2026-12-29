export const ROOM_DESCRIPTIONS: Record<string, string> = {
  "ui-ux-systems": "Flows, prototypes, and code-ready interface systems.",
  "web-platforms": "Custom websites and web apps engineered for speed.",
  "mobile-apps": "Native-feeling apps built for iOS and Android.",
  "saas-systems": "SaaS platforms, ERP tools, and enterprise extensions.",
  "ai-automation": "Applied AI workflows, APIs, and modern Web3 tools.",
  "motion-3d-web": "60fps UI choreography and lightweight browser 3D.",
  "game-interactive": "Web games, real-time logic, and interactive HUDs.",
};

export const ROOM_CONNECTIONS: Record<string, string[]> = {
  "ui-ux-systems": ["mobile-apps"],
  "web-platforms": ["mobile-apps", "saas-systems"],
  "mobile-apps": ["ui-ux-systems", "web-platforms"],
  "saas-systems": ["web-platforms", "ai-automation", "motion-3d-web"],
  "ai-automation": ["saas-systems"],
  "motion-3d-web": ["saas-systems", "game-interactive"],
  "game-interactive": ["motion-3d-web"],
};

export interface ServiceDeliverableDetail {
  index: string;
  title: string;
  detail: string;
}

export interface ServiceAudienceProfile {
  title: string;
  detail: string;
}

export interface ServiceTimelinePhase {
  phase: string;
  title: string;
  window: string;
  detail: string;
  checkpoint: string;
  barStartPct: number;
  barWidthPct: number;
}

export interface ServiceWhyPoint {
  index: string;
  title: string;
  detail: string;
}

export interface ServiceDetailData {
  wingIndex: "01" | "02" | "03";
  wingLabel: "Product & Web" | "Systems & AI" | "Interactive Tech";
  typicalTimeline: string;
  overview: string;
  whatYouGet: readonly ServiceDeliverableDetail[];
  whoItsFor: {
    startingCue: string;
    profiles: readonly ServiceAudienceProfile[];
  };
  howWeWork: readonly ServiceTimelinePhase[];
  relatedProjectIds: readonly string[];
  privateArchiveNote: string;
  whyWorkWithUs: readonly ServiceWhyPoint[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  "ui-ux-systems": {
    wingIndex: "01",
    wingLabel: "Product & Web",
    typicalTimeline: "2 to 3 weeks",
    overview:
      "Strong software starts with clear structure before a single production component is written. We map core flows, validate interactive prototypes, and ship code-ready design tokens so design and engineering stay tightly aligned.",
    whatYouGet: [
      {
        index: "01",
        title: "Product Flows & UX",
        detail:
          "Clear journey maps covering onboarding, core workflows, empty states, error handling, and responsive navigation.",
      },
      {
        index: "02",
        title: "Component Library",
        detail:
          "Reusable buttons, inputs, tables, drawers, and states organized to mirror real React and mobile component hierarchies.",
      },
      {
        index: "03",
        title: "Design Tokens",
        detail:
          "Semantic color, spacing, typography, and motion variables ready for light and dark themes with verified contrast.",
      },
      {
        index: "04",
        title: "Interactive Prototypes",
        detail:
          "Clickable screen sequences built to test task clarity and hierarchy before committing engineering sprints.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your product has strong ideas or growing features that need disciplined UX structure before scaling code.",
      profiles: [
        {
          title: "Founders preparing an MVP build",
          detail:
            "Teams locking screen flows and component rules before investing in full frontend and backend engineering.",
        },
        {
          title: "Product teams with UI drift",
          detail:
            "Growing apps whose screens look inconsistent across modules and need one shared token and component library.",
        },
        {
          title: "Software houses needing UX architecture",
          detail:
            "Engineering teams that want clean, implementable interface specs rather than decorative static mockups.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Flow Audit & Scope",
        window: "Week 1",
        detail:
          "We map primary user goals, friction points, and technical constraints so every screen serves a concrete task.",
        checkpoint: "Core sitemap and task flows approved.",
        barStartPct: 0,
        barWidthPct: 26,
      },
      {
        phase: "02",
        title: "Wireframes & Hierarchy",
        window: "Week 1 to 2",
        detail:
          "We test uncluttered layout structures across desktop and mobile sizes to validate scanability and interaction order.",
        checkpoint: "Key wireframes and states reviewed.",
        barStartPct: 22,
        barWidthPct: 28,
      },
      {
        phase: "03",
        title: "Tokens & Components",
        window: "Week 2",
        detail:
          "We build out semantic tokens, typography scales, accessible states, and reusable interface primitives.",
        checkpoint: "System library and prototype tested.",
        barStartPct: 48,
        barWidthPct: 28,
      },
      {
        phase: "04",
        title: "Engineering Handoff",
        window: "Week 3",
        detail:
          "Everything ships neatly documented with responsive specs, interaction notes, and ready-to-code structure.",
        checkpoint: "Final UI system approved and delivered.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["pmw-inbis", "terava", "plainly"],
    privateArchiveNote:
      "Additional private UX architecture and component system studies across SaaS and ERP products are available on request.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Built by product engineers",
        detail:
          "Every token, state, and breakpoint is conceived by a team that ships real production code, eliminating fantasy layouts.",
      },
      {
        index: "02",
        title: "Direct doors to Web & Mobile",
        detail:
          "Your interface system connects straight into our Web Platforms and Mobile Apps rooms without translation loss.",
      },
      {
        index: "03",
        title: "Clear milestone approvals",
        detail:
          "Commission directly via invoice or through Fiverr Escrow with clean confirmation at every stage.",
      },
    ],
  },
  "web-platforms": {
    wingIndex: "01",
    wingLabel: "Product & Web",
    typicalTimeline: "4 to 6 weeks",
    overview:
      "We build custom websites and web applications where speed, maintainable code, and interface polish evolve together. From high-converting marketing platforms to complex interactive portals, every detail is engineered to hold up cleanly in production.",
    whatYouGet: [
      {
        index: "01",
        title: "Frontend Architecture",
        detail:
          "Clean React and TypeScript structure built with predictable state, modular components, and zero bloated boilerplate.",
      },
      {
        index: "02",
        title: "Responsive Web Build",
        detail:
          "Crisp layouts verified across mobile, tablet, laptop, and widescreen viewports with balanced typography and spacing.",
      },
      {
        index: "03",
        title: "API Integration",
        detail:
          "Reliable connection to your backend endpoints, headless CMS, authentication, or third-party data services.",
      },
      {
        index: "04",
        title: "Performance & QA",
        detail:
          "Keyboard accessibility, reduced-motion fallbacks, bundle hygiene, cross-browser checks, and clean deployment handover.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your website or web app is the primary place where users judge your product or complete daily work.",
      profiles: [
        {
          title: "Founders shipping flagship sites",
          detail:
            "Teams replacing slow templates with a bespoke, fast web presence tailored to convert international clients.",
        },
        {
          title: "Startups launching web products",
          detail:
            "Builders turning validated flows into responsive, maintainable React applications ready for real users.",
        },
        {
          title: "Organizations upgrading legacy UI",
          detail:
            "Companies refactoring clunky portals into sharp, modern frontends without breaking existing backend systems.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Technical Scope & Architecture",
        window: "Week 1",
        detail:
          "We align on routes, data contracts, rendering strategy, and browser requirements before writing production code.",
        checkpoint: "Architecture plan and route map approved.",
        barStartPct: 0,
        barWidthPct: 20,
      },
      {
        phase: "02",
        title: "Core Layout & Components",
        window: "Week 2",
        detail:
          "We establish semantic design tokens, navigation, and shared primitives directly in the browser.",
        checkpoint: "Interactive foundation previewed.",
        barStartPct: 18,
        barWidthPct: 24,
      },
      {
        phase: "03",
        title: "Feature Build & Integration",
        window: "Week 3 to 5",
        detail:
          "We implement pages, API states, forms, error handling, and responsive polish on a live staging link.",
        checkpoint: "Staging build tested end to end.",
        barStartPct: 40,
        barWidthPct: 40,
      },
      {
        phase: "04",
        title: "QA & Launch Handover",
        window: "Week 6",
        detail:
          "Final accessibility review, production build verification, and clean repository handover with clear notes.",
        checkpoint: "Production build signed off and shipped.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["pmw-inbis", "oopedia", "bankku", "memora", "basement-ready"],
    privateArchiveNote:
      "Additional private web engineering work across AI, SaaS, ERP, and Web3 is available for walkthrough on request.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Direct founder code",
        detail:
          "Your platform is built directly by A3Flow's founders with clear commits, clean types, and zero agency handoff noise.",
      },
      {
        index: "02",
        title: "Speed and craft together",
        detail:
          "We engineer lightweight interfaces that stay snappy on mobile hardware while looking deliberately refined on desktop.",
      },
      {
        index: "03",
        title: "Flexible commission model",
        detail:
          "Work directly with milestone invoices or through Fiverr Escrow protection for straightforward global collaboration.",
      },
    ],
  },
  "mobile-apps": {
    wingIndex: "01",
    wingLabel: "Product & Web",
    typicalTimeline: "5 to 7 weeks",
    overview:
      "Reliable mobile software feels effortless in one hand and stays fast under everyday network conditions. We engineer iOS and Android applications around clear navigation, predictable state, and clean store-ready delivery.",
    whatYouGet: [
      {
        index: "01",
        title: "Cross-Platform Build",
        detail:
          "Maintainable mobile codebase targeting iOS and Android with native-feeling transitions and shared logic.",
      },
      {
        index: "02",
        title: "iOS & Android UI",
        detail:
          "Responsive screens built around safe areas, thumb reach, 44px+ touch targets, and clear platform conventions.",
      },
      {
        index: "03",
        title: "State & Offline Flows",
        detail:
          "Thoughtful loading indicators, empty states, form recovery, and graceful handling of weak or interrupted connections.",
      },
      {
        index: "04",
        title: "Store-Ready Handover",
        detail:
          "Clean repository structure, build instructions, and release QA checklist prepared for smooth App Store and Play Store launch.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if you are shipping a new mobile product or bringing an existing web platform onto iOS and Android.",
      profiles: [
        {
          title: "Startups building an MVP app",
          detail:
            "Founders moving from validated idea to a clean, usable iOS and Android build ready for early adopters.",
        },
        {
          title: "Web platforms going mobile",
          detail:
            "Products extending daily workflows to phones while sharing consistent accounts, APIs, and design language.",
        },
        {
          title: "Teams refining mobile UX & speed",
          detail:
            "Apps needing smoother navigation, cleaner component architecture, or sharper visual consistency across devices.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Scope & Architecture",
        window: "Week 1",
        detail:
          "We define core journeys, device targets, API requirements, and navigation hierarchy before coding begins.",
        checkpoint: "App map and tech stack confirmed.",
        barStartPct: 0,
        barWidthPct: 18,
      },
      {
        phase: "02",
        title: "Core Flows & UI Shell",
        window: "Week 2 to 3",
        detail:
          "We build navigation, authentication shells, and primary screens on real phone viewports to test ergonomics early.",
        checkpoint: "Interactive test build reviewed.",
        barStartPct: 16,
        barWidthPct: 26,
      },
      {
        phase: "03",
        title: "Feature Engineering",
        window: "Week 3 to 5",
        detail:
          "We connect live APIs, handle edge cases, add responsive feedback, and refine typography and spacing across screen sizes.",
        checkpoint: "Feature-complete beta verified.",
        barStartPct: 40,
        barWidthPct: 38,
      },
      {
        phase: "04",
        title: "QA & Release Prep",
        window: "Week 6 to 7",
        detail:
          "Device testing, bug fixing, build packaging, and documentation handoff prepared for smooth store submission.",
        checkpoint: "Release candidate signed off.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["terava", "plainly"],
    privateArchiveNote:
      "Private mobile builds and technical walkthroughs are available on request during discovery.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "One studio across Web & Mobile",
        detail:
          "Your app shares engineering conventions and visual discipline directly with your web platform under one roof.",
      },
      {
        index: "02",
        title: "Built for real hands",
        detail:
          "We test touch spacing, contrast, keyboard handling, and safe areas directly on phone dimensions from week one.",
      },
      {
        index: "03",
        title: "Clear phase sign-offs",
        detail:
          "No black-box development. Every milestone opens for hands-on testing before moving to the next phase.",
      },
    ],
  },
  "saas-systems": {
    wingIndex: "02",
    wingLabel: "Systems & AI",
    typicalTimeline: "5 to 7 weeks",
    overview:
      "Operational software succeeds when complex data feels calm and reliable every day. We architect and engineer SaaS platforms, ERP dashboards, and enterprise extensions such as Atlassian apps built for speed, permissions, and maintainability.",
    whatYouGet: [
      {
        index: "01",
        title: "System Architecture",
        detail:
          "Structured module boundaries, data flow design, and clean folder architecture built so future features stay easy to add.",
      },
      {
        index: "02",
        title: "Dashboard & CRUD Views",
        detail:
          "Fast, scannable tables, filters, detail panels, and form flows designed for teams working inside the tool all day.",
      },
      {
        index: "03",
        title: "Role & Data Workflows",
        detail:
          "Clear state transitions, validation feedback, permission-aware views, and predictable error recovery across modules.",
      },
      {
        index: "04",
        title: "Enterprise Extensions",
        detail:
          "Purpose-built integrations and ecosystem apps including Atlassian tooling designed to fit native host workflows cleanly.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if spreadsheets or scattered tools are slowing operations down and you need custom software built around your process.",
      profiles: [
        {
          title: "SaaS founders scaling product",
          detail:
            "Teams shipping multi-module subscription platforms that need clean frontend architecture and fast data views.",
        },
        {
          title: "Operations teams building ERP",
          detail:
            "Businesses replacing manual tracking with tailored internal dashboards, approvals, and reporting workflows.",
        },
        {
          title: "Enterprise ecosystem builders",
          detail:
            "Companies developing custom Jira, Confluence, or internal extensions built for strict clarity and reliability.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Domain & Data Mapping",
        window: "Week 1",
        detail:
          "We document user roles, core entities, status workflows, and integration edges before writing UI or API glue.",
        checkpoint: "Data model and module map approved.",
        barStartPct: 0,
        barWidthPct: 18,
      },
      {
        phase: "02",
        title: "Core Shell & Permissions",
        window: "Week 2",
        detail:
          "We build navigation, layout primitives, reusable table patterns, and role-aware route guards.",
        checkpoint: "Core workspace shell verified.",
        barStartPct: 16,
        barWidthPct: 24,
      },
      {
        phase: "03",
        title: "Modules & Workflow Build",
        window: "Week 3 to 5",
        detail:
          "We ship iterative vertical slices covering CRUD operations, validation, filtering, and external API syncing.",
        checkpoint: "Each module reviewed in staging.",
        barStartPct: 38,
        barWidthPct: 40,
      },
      {
        phase: "04",
        title: "Hardening & Handover",
        window: "Week 6 to 7",
        detail:
          "Edge-case QA, error state audits, performance tuning, and clear technical documentation for ongoing ownership.",
        checkpoint: "System signed off for production.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["axentra", "bankku", "pmw-inbis"],
    privateArchiveNote:
      "Private ERP modules, multi-tenant SaaS dashboards, and Atlassian app demos can be walked through on request.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Built for real daily load",
        detail:
          "We design information density cleanly with tabular numbers, fast filtering, and clear feedback instead of decorative clutter.",
      },
      {
        index: "02",
        title: "Direct doors to AI & Web",
        detail:
          "Connect your system straight to AI automation workflows or customer-facing web portals inside one compact studio.",
      },
      {
        index: "03",
        title: "Clean ownership from day one",
        detail:
          "Well-typed, maintainable code delivered via direct invoice or structured Fiverr Escrow milestones.",
      },
    ],
  },
  "ai-automation": {
    wingIndex: "02",
    wingLabel: "Systems & AI",
    typicalTimeline: "3 to 4 weeks",
    overview:
      "AI features only earn trust when they solve concrete bottlenecks reliably. We integrate language models, automated pipelines, and clear human-in-the-loop interfaces alongside modern Web3 frontend tooling built with engineering discipline.",
    whatYouGet: [
      {
        index: "01",
        title: "LLM & API Integrations",
        detail:
          "Structured integration with model providers, streaming responses, prompt guards, and dependable error fallbacks.",
      },
      {
        index: "02",
        title: "Workflow Automation",
        detail:
          "Repeatable pipelines connecting forms, APIs, webhooks, and internal tools to cut manual repetitive work.",
      },
      {
        index: "03",
        title: "AI Product Interfaces",
        detail:
          "Calm, transparent interfaces showing progress states, editable outputs, confidence cues, and fast user overrides.",
      },
      {
        index: "04",
        title: "Web3 Frontend Tooling",
        detail:
          "Clean wallet states, transaction feedback, and trustworthy protocol interfaces engineered without noisy hype.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if you want to embed practical AI capabilities, automate manual workflows, or ship a reliable Web3 interface.",
      profiles: [
        {
          title: "SaaS teams adding AI features",
          detail:
            "Existing platforms integrating assistants, summarization, or smart routing directly into current workflows.",
        },
        {
          title: "Operations cutting manual tasks",
          detail:
            "Teams replacing copy-paste routines across tools with clean, observable automated pipelines.",
        },
        {
          title: "AI & Web3 product builders",
          detail:
            "Founders launching new technical products who need credible, uncluttered interfaces that build instant trust.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Use-Case & Feasibility",
        window: "Week 1",
        detail:
          "We define clear input/output contracts, latency expectations, and failure fallbacks before building prompts or pipelines.",
        checkpoint: "Technical flow and constraints agreed.",
        barStartPct: 0,
        barWidthPct: 24,
      },
      {
        phase: "02",
        title: "Prototype & Integration",
        window: "Week 2",
        detail:
          "We connect live APIs or model endpoints inside a working vertical slice to verify output quality early.",
        checkpoint: "Working integration tested on real inputs.",
        barStartPct: 22,
        barWidthPct: 28,
      },
      {
        phase: "03",
        title: "Interface & Guardrails",
        window: "Week 3",
        detail:
          "We craft clear loading, retry, review, and override states so users stay in control at every step.",
        checkpoint: "Edge cases and UX states reviewed.",
        barStartPct: 48,
        barWidthPct: 28,
      },
      {
        phase: "04",
        title: "Verification & Handover",
        window: "Week 4",
        detail:
          "End-to-end validation, rate-limit handling, and concise setup documentation delivered cleanly.",
        checkpoint: "Automation ready for production use.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["pmw-inbis", "axentra", "oopedia"],
    privateArchiveNote:
      "Private AI integration demos and Web3 frontend samples are available on request during discovery.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Pragmatic, not hype-driven",
        detail:
          "We focus on dependable pipelines, transparent UX, and predictable error states over fragile novelty demos.",
      },
      {
        index: "02",
        title: "Wired into your core system",
        detail:
          "Direct doors connect AI & Automation to our SaaS & Custom Systems room so features fit real data workflows.",
      },
      {
        index: "03",
        title: "Direct founder collaboration",
        detail:
          "Speak straight to the engineers implementing the integration, directly via invoice or Fiverr Escrow.",
      },
    ],
  },
  "motion-3d-web": {
    wingIndex: "03",
    wingLabel: "Interactive Tech",
    typicalTimeline: "2 to 3 weeks",
    overview:
      "Purposeful motion and lightweight browser 3D elevate how a digital product feels without hurting performance. We engineer GPU-composited choreography, scroll narratives, and restrained interactive 3D with full reduced-motion care.",
    whatYouGet: [
      {
        index: "01",
        title: "Motion Language",
        detail:
          "Shared easing curves, damped spring presets, and timing tokens calibrated to give your product consistent physical feel.",
      },
      {
        index: "02",
        title: "UI & Scroll Choreography",
        detail:
          "Seamless view transitions, morphing states, and scroll-linked storytelling built to stay crisp at 60fps.",
      },
      {
        index: "03",
        title: "Interactive Web 3D",
        detail:
          "Optimized browser 3D scenes and spatial elements tailored to load cleanly without weighing down mobile devices.",
      },
      {
        index: "04",
        title: "Reduced-Motion Fallbacks",
        detail:
          "Intentional accessibility paths preserving clarity and feedback for visitors who prefer gentler movement.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your web product works well functionally, yet feels flat, abrupt, or visually forgettable when users interact.",
      profiles: [
        {
          title: "Flagship sites & launches",
          detail:
            "Teams anchoring a hero or product story with one memorable, choreographed sequence instead of scattered noise.",
        },
        {
          title: "Interactive SaaS & web apps",
          detail:
            "Products wanting interruptible drawers, smooth state transitions, and tactile micro-feedback across key controls.",
        },
        {
          title: "Creative tech concepts",
          detail:
            "Brands integrating subtle spatial 3D visuals directly into responsive web layouts.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Motion Thesis & Budget",
        window: "Week 1",
        detail:
          "We identify the one focal moment and the supporting states worth animating while respecting real frame budgets.",
        checkpoint: "Interaction direction and targets aligned.",
        barStartPct: 0,
        barWidthPct: 26,
      },
      {
        phase: "02",
        title: "Browser Physics Study",
        window: "Week 1 to 2",
        detail:
          "We tune springs, curves, and scroll timing directly inside real DOM layouts so rapid clicks feel responsive.",
        checkpoint: "Live prototype reviewed.",
        barStartPct: 22,
        barWidthPct: 30,
      },
      {
        phase: "03",
        title: "Build & Optimization",
        window: "Week 2",
        detail:
          "We ship GPU-friendly transforms, clip paths, lightweight 3D integration, and thoughtful reduced-motion fallbacks.",
        checkpoint: "Device performance and feel verified.",
        barStartPct: 48,
        barWidthPct: 30,
      },
      {
        phase: "04",
        title: "Tokens & Handover",
        window: "Week 3",
        detail:
          "Clean motion primitives, shared timing constants, and concise integration docs delivered inside your codebase.",
        checkpoint: "Final motion package signed off.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["fishingpedia", "terava", "axentra"],
    privateArchiveNote:
      "Private motion prototypes and browser-based 3D experiments are available on request during briefing.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Coded in the real browser",
        detail:
          "No unbuildable video mockups. Every curve and transition is tested straight against real layout, scroll, and touch input.",
      },
      {
        index: "02",
        title: "Restraint over spectacle",
        detail:
          "Every animation clarifies state or builds signature character, separating A3Flow from generic template sites.",
      },
      {
        index: "03",
        title: "Performance and access built in",
        detail:
          "We prioritize smooth frame pacing and clean reduced-motion behavior on every single interaction.",
      },
    ],
  },
  "game-interactive": {
    wingIndex: "03",
    wingLabel: "Interactive Tech",
    typicalTimeline: "4 to 6 weeks",
    overview:
      "Interactive web experiences and browser games demand tight loops, clear feedback, and smooth performance across devices. We engineer game mechanics, real-time interfaces, and crisp HUD systems built to run cleanly in modern browsers.",
    whatYouGet: [
      {
        index: "01",
        title: "Game Logic & Loops",
        detail:
          "Structured state machines, timing loops, scoring rules, and deterministic mechanics engineered for reliability.",
      },
      {
        index: "02",
        title: "Canvas & HUD Interfaces",
        detail:
          "Readable overlays, responsive controls, and clear visual feedback tuned for both desktop pointers and touch input.",
      },
      {
        index: "03",
        title: "Progression Systems",
        detail:
          "Inventory, unlock states, local or synced saves, and clear onboarding flows that keep players oriented.",
      },
      {
        index: "04",
        title: "Browser Optimization",
        detail:
          "Frame-rate stability, efficient asset loading, and cross-device QA so experiences stay snappy without heavy installs.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if you are building a browser game, gamified learning platform, or playful interactive campaign in code.",
      profiles: [
        {
          title: "Web game founders & teams",
          detail:
            "Builders turning a core mechanic or encyclopedia concept into a playable, shareable browser experience.",
        },
        {
          title: "EdTech & interactive learning",
          detail:
            "Platforms using real-time challenges, progression, and responsive HUDs to make learning stick.",
        },
        {
          title: "Brands running interactive launches",
          detail:
            "Teams shipping memorable browser-based mini-games or playable product demos for campaigns.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Core Mechanic & Spec",
        window: "Week 1",
        detail:
          "We define game rules, win/loss states, controls, and target devices so scope stays focused and playable early.",
        checkpoint: "Core loop specification approved.",
        barStartPct: 0,
        barWidthPct: 20,
      },
      {
        phase: "02",
        title: "Playable Prototype",
        window: "Week 2",
        detail:
          "We ship a barebones playable build fast so feel, pacing, and responsiveness are validated by real playtesting.",
        checkpoint: "Playable core loop confirmed.",
        barStartPct: 18,
        barWidthPct: 24,
      },
      {
        phase: "03",
        title: "HUD, Progression & Polish",
        window: "Week 3 to 5",
        detail:
          "We layer interface polish, audio/visual feedback, progression states, and mobile touch controls.",
        checkpoint: "Full playable build reviewed.",
        barStartPct: 40,
        barWidthPct: 38,
      },
      {
        phase: "04",
        title: "Optimization & Launch",
        window: "Week 6",
        detail:
          "Frame-rate checks, bug fixes, asset optimization, and clean deployment handover across modern browsers.",
        checkpoint: "Production build signed off.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["fishingpedia", "oopedia"],
    privateArchiveNote:
      "Additional interactive web prototypes and game logic demos are available on request during discovery.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Playable early, refined cleanly",
        detail:
          "We validate the core loop in the browser fast rather than burying mechanics under endless design documents.",
      },
      {
        index: "02",
        title: "Linked to Motion & Web",
        detail:
          "Open doors connect Game & Interactive Web directly to our Motion & 3D Web engineering room for crisp feel.",
      },
      {
        index: "03",
        title: "Direct founder execution",
        detail:
          "Collaborate directly with A3Flow's engineering team via direct invoice or Fiverr Escrow milestones.",
      },
    ],
  },
};

export function getServiceDetail(id: string): ServiceDetailData {
  return SERVICE_DETAILS[id] ?? SERVICE_DETAILS["web-platforms"];
}
