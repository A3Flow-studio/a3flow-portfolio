export const ROOM_DESCRIPTIONS: Record<string, string> = {
  "brand-strategy": "Positioning, audience and the story to build on.",
  "brand-identity": "A mark, a voice and a system that stays consistent.",
  "content-campaigns": "Ideas carried across every channel.",
  web: "Sites and web products, designed and engineered together.",
  "mobile-app": "Native-feeling apps for iOS and Android.",
  motion: "Movement that explains and gives character.",
  "3d-design": "Objects, spaces and product visuals with real depth.",
};

export const ROOM_CONNECTIONS: Record<string, string[]> = {
  "brand-strategy": ["content-campaigns"],
  "brand-identity": ["content-campaigns", "web"],
  "content-campaigns": ["brand-strategy", "brand-identity"],
  web: ["brand-identity", "mobile-app", "motion"],
  "mobile-app": ["web"],
  motion: ["web", "3d-design"],
  "3d-design": ["motion"],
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
  wingLabel: "Brand" | "Digital Products" | "Motion & 3D";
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
  "brand-strategy": {
    wingIndex: "01",
    wingLabel: "Brand",
    typicalTimeline: "2 to 3 weeks",
    overview:
      "Clear positioning removes guesswork before a single logo or screen is drawn. We map your market, define who you speak to, and turn complex offerings into a sharp narrative your whole team can carry forward.",
    whatYouGet: [
      {
        index: "01",
        title: "Positioning Brief",
        detail:
          "A concise document capturing your market angle, core differentiation, and the single promise every channel should reinforce.",
      },
      {
        index: "02",
        title: "Audience & Market Map",
        detail:
          "Structured profiles of your real buyers, their decision triggers, and the gaps left open by competing brands.",
      },
      {
        index: "03",
        title: "Brand Narrative",
        detail:
          "Foundational story architecture covering why you exist, what you refuse to be, and how you earn immediate trust.",
      },
      {
        index: "04",
        title: "Messaging Pillars",
        detail:
          "Practical voice rules, headline angles, and proof framing ready to plug straight into websites, decks, and social feeds.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your product is strong, yet visitors still hesitate to explain what makes you different in one sentence.",
      profiles: [
        {
          title: "Founders preparing to launch",
          detail:
            "Teams turning an early prototype or service idea into a credible brand before investing in design and engineering.",
        },
        {
          title: "Growing products repositioning",
          detail:
            "Businesses outgrowing an initial look that now needs sharper clarity for international clients or higher-value buyers.",
        },
        {
          title: "Multi-channel teams needing alignment",
          detail:
            "Operators tired of rewriting copy from scratch for every landing page, pitch deck, and promotional post.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Discovery & Audit",
        window: "Week 1",
        detail:
          "We review your existing materials, interview stakeholders, and audit direct competitors to separate signal from industry noise.",
        checkpoint: "Shared audit notes and focus areas confirmed.",
        barStartPct: 0,
        barWidthPct: 28,
      },
      {
        phase: "02",
        title: "Positioning Draft",
        window: "Week 1 to 2",
        detail:
          "We sharpen your core angle, audience priorities, and value proposition into two concrete directions with clear trade-offs.",
        checkpoint: "One positioning direction approved.",
        barStartPct: 24,
        barWidthPct: 30,
      },
      {
        phase: "03",
        title: "Narrative & Pillars",
        window: "Week 2",
        detail:
          "We build out your brand story, messaging hierarchy, tone guide, and practical copy starters for real touchpoints.",
        checkpoint: "Messaging framework reviewed and refined.",
        barStartPct: 50,
        barWidthPct: 28,
      },
      {
        phase: "04",
        title: "Playbook Handover",
        window: "Week 3",
        detail:
          "Everything ships as a clean, searchable strategy brief ready for identity design, web architecture, or campaign work.",
        checkpoint: "Final strategy brief signed off and delivered.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["pmw-inbis", "axentra"],
    privateArchiveNote:
      "Additional private strategy work across SaaS, ERP, and Web3 is available during discovery on request.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Strategy built for makers",
        detail:
          "The same three founders who write your positioning also design and engineer the site, so nothing gets lost in a bloated slide deck.",
      },
      {
        index: "02",
        title: "Direct, honest clarity",
        detail:
          "We strip out filler jargon and produce decisions your product, sales, and marketing touchpoints can use the same day.",
      },
      {
        index: "03",
        title: "Flexible commission path",
        detail:
          "Engage directly with milestone invoices or book through Fiverr Escrow with clear approval gates at every step.",
      },
    ],
  },
  "brand-identity": {
    wingIndex: "01",
    wingLabel: "Brand",
    typicalTimeline: "3 to 4 weeks",
    overview:
      "An identity should hold up from a tiny app icon to a wide launch banner without losing character. We craft marks, typography, color systems, and art direction designed to feel deliberate today and effortless to extend tomorrow.",
    whatYouGet: [
      {
        index: "01",
        title: "Logo & Mark System",
        detail:
          "Primary wordmark, standalone symbol, responsive lockups, and monochrome variants delivered in clean vector and web formats.",
      },
      {
        index: "02",
        title: "Typography & Palette",
        detail:
          "Paired type hierarchy, spacing rhythm, and accessible light and dark color tokens built for real screens and print.",
      },
      {
        index: "03",
        title: "Art Direction",
        detail:
          "Clear visual rules for imagery, composition, surface texture, and graphic motifs so every release feels unmistakably yours.",
      },
      {
        index: "04",
        title: "Brand Guidelines",
        detail:
          "A practical, easy-to-follow brand book covering usage, clear space, do-and-don't examples, and ready source files.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your brand needs a distinct, cohesive look that earns trust immediately across web, social, and product.",
      profiles: [
        {
          title: "New ventures & digital studios",
          detail:
            "Teams launching a fresh product, app, or platform that want a complete visual system from day one.",
        },
        {
          title: "Brands ready for a visual lift",
          detail:
            "Established businesses whose current logo or palette feels outdated next to the quality of their actual work.",
        },
        {
          title: "Merchandise & campaign builders",
          detail:
            "Labels needing marks and visual rules crisp enough for apparel, packaging, social kits, and physical print.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Direction & References",
        window: "Week 1",
        detail:
          "We gather brand goals, visual references, and technical constraints to map a territory that stays clear of category clichés.",
        checkpoint: "Visual mood and creative direction aligned.",
        barStartPct: 0,
        barWidthPct: 24,
      },
      {
        phase: "02",
        title: "Mark & System Exploration",
        window: "Week 1 to 2",
        detail:
          "We sketch and test logo marks, type pairings, and color palettes inside realistic screen and social mockups.",
        checkpoint: "One primary identity concept selected.",
        barStartPct: 20,
        barWidthPct: 30,
      },
      {
        phase: "03",
        title: "Refinement & Stress Tests",
        window: "Week 2 to 3",
        detail:
          "We refine optical balance, legibility at small sizes, dark-mode contrast, and supporting graphic applications.",
        checkpoint: "Final logo suite and palette approved.",
        barStartPct: 48,
        barWidthPct: 30,
      },
      {
        phase: "04",
        title: "Brand Book & Assets",
        window: "Week 4",
        detail:
          "We package every SVG, PNG, PDF, font reference, and guideline page so your team can ship immediately without guesswork.",
        checkpoint: "Complete identity archive handed over.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["terava", "memora", "basement-ready"],
    privateArchiveNote:
      "Private logo systems, brand books, and apparel identity samples are available on request during briefing.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Engineered for real screens",
        detail:
          "Every token, mark, and type scale is tested directly inside responsive web and mobile contexts before sign-off.",
      },
      {
        index: "02",
        title: "One roof with Web & Motion",
        detail:
          "Open doors connect Brand Identity directly to our Web and Motion rooms, eliminating awkward agency handoffs.",
      },
      {
        index: "03",
        title: "Full source ownership",
        detail:
          "You leave with organized master files and clear rules, commissioned directly or protected via Fiverr Escrow.",
      },
    ],
  },
  "content-campaigns": {
    wingIndex: "01",
    wingLabel: "Brand",
    typicalTimeline: "2 to 3 weeks",
    overview:
      "A strong identity only works when people see it consistently in the wild. We translate your brand into cohesive Instagram systems, launch visuals, promotional collateral, and apparel-ready graphics built to stop the scroll without shouting.",
    whatYouGet: [
      {
        index: "01",
        title: "Instagram & Social Kits",
        detail:
          "Modular feed layouts, carousel systems, story frames, and reusable templates built to keep every post on-brand.",
      },
      {
        index: "02",
        title: "Launch Visuals",
        detail:
          "Cohesive hero graphics, announcement sets, and teaser frames tailored for product releases and portfolio drops.",
      },
      {
        index: "03",
        title: "Promotional Collateral",
        detail:
          "Clean campaign banners, presentation slides, marketplace thumbnails, and digital promo sheets aligned to one voice.",
      },
      {
        index: "04",
        title: "Apparel & Print Assets",
        detail:
          "Production-ready graphic layouts prepared cleanly for clothing, merchandise, stickers, and event print runs.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your brand already exists and needs sharp, repeatable visual assets for an upcoming launch or channel push.",
      profiles: [
        {
          title: "Product & app launch teams",
          detail:
            "Founders preparing to reveal a new website, game, or feature release across Instagram, Fiverr, and LinkedIn.",
        },
        {
          title: "Creators & apparel labels",
          detail:
            "Brands seeking cohesive campaign direction, drop visuals, and clean print-ready garment artwork.",
        },
        {
          title: "Studios needing consistent feeds",
          detail:
            "Businesses ready to replace scattered one-off posts with a disciplined visual system anyone can update quickly.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Campaign Brief",
        window: "Week 1",
        detail:
          "We define the release goal, target platforms, required ratios, and key message hierarchy before designing a single frame.",
        checkpoint: "Asset checklist and visual tone confirmed.",
        barStartPct: 0,
        barWidthPct: 26,
      },
      {
        phase: "02",
        title: "Key Visual System",
        window: "Week 1 to 2",
        detail:
          "We craft hero campaign frames establishing layout rhythm, typographic punch, and color balance across aspect ratios.",
        checkpoint: "Lead campaign style approved.",
        barStartPct: 22,
        barWidthPct: 30,
      },
      {
        phase: "03",
        title: "Rollout Production",
        window: "Week 2",
        detail:
          "We adapt the approved direction across carousels, stories, promo banners, or apparel mockups with tight visual consistency.",
        checkpoint: "Full asset batch reviewed.",
        barStartPct: 48,
        barWidthPct: 28,
      },
      {
        phase: "04",
        title: "Export & Templates",
        window: "Week 3",
        detail:
          "Final files arrive organized by channel with exact dimensions, print-ready specs where needed, and editable master files.",
        checkpoint: "Campaign kit approved and delivered.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["fishingpedia", "plainly"],
    privateArchiveNote:
      "Private Instagram feed designs, promotional campaign sets, and apparel graphic samples are available on request.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Built by brand designers",
        detail:
          "Campaign assets never feel bolted on. They inherit the same typographic discipline and restraint as your core identity.",
      },
      {
        index: "02",
        title: "Ready for real platforms",
        detail:
          "Every asset accounts for safe zones, mobile legibility, carousel pacing, and print color profiles from the start.",
      },
      {
        index: "03",
        title: "Fast, transparent batches",
        detail:
          "Scope one focused launch kit or a full seasonal rollout, commissioned directly or via Fiverr Escrow milestones.",
      },
    ],
  },
  web: {
    wingIndex: "02",
    wingLabel: "Digital Products",
    typicalTimeline: "4 to 6 weeks",
    overview:
      "We design and engineer websites and web products side by side so the finished build feels as sharp as the first concept. From editorial studio sites to structured SaaS and enterprise platforms, speed, accessibility, and craft move together.",
    whatYouGet: [
      {
        index: "01",
        title: "UI/UX Architecture",
        detail:
          "Clear sitemap, page rhythm, user flows, and responsive layouts built around comprehension and decisive conversion.",
      },
      {
        index: "02",
        title: "Design System",
        detail:
          "Reusable semantic tokens, typography scales, buttons, forms, and interactive states ready to grow cleanly with your product.",
      },
      {
        index: "03",
        title: "Production Frontend",
        detail:
          "Clean React and TypeScript implementation with smooth GPU-friendly transitions, crisp breakpoints, and maintainable structure.",
      },
      {
        index: "04",
        title: "Performance & QA",
        detail:
          "Accessibility checks, keyboard navigation, reduced-motion handling, cross-device verification, and clean launch handover.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your website or web platform is the primary place where clients judge your credibility or run daily workflows.",
      profiles: [
        {
          title: "Founders & SaaS product teams",
          detail:
            "Teams shipping customer-facing platforms, dashboards, or interactive web apps that need clarity under real load.",
        },
        {
          title: "Brands elevating online presence",
          detail:
            "Businesses replacing slow templates with a bespoke, fast, and memorable site built to convert international clients.",
        },
        {
          title: "Operators needing custom tooling",
          detail:
            "Organizations commissioning structured web portals, Atlassian extensions, ERP interfaces, or internal systems.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Architecture & Flows",
        window: "Week 1",
        detail:
          "We lock page structure, core user journeys, technical requirements, and interactive priorities before touching pixels.",
        checkpoint: "Sitemap and core flows approved.",
        barStartPct: 0,
        barWidthPct: 20,
      },
      {
        phase: "02",
        title: "Visual System & UI",
        window: "Week 2",
        detail:
          "We design key screens, typography rhythm, light/dark tokens, and interaction states grounded in your brand identity.",
        checkpoint: "Primary page direction signed off.",
        barStartPct: 18,
        barWidthPct: 26,
      },
      {
        phase: "03",
        title: "Engineering & Motion",
        window: "Week 3 to 5",
        detail:
          "We build the real frontend in parallel, testing live typography, transitions, forms, and responsive layouts in the browser.",
        checkpoint: "Interactive staging link reviewed.",
        barStartPct: 40,
        barWidthPct: 40,
      },
      {
        phase: "04",
        title: "QA & Launch Handover",
        window: "Week 6",
        detail:
          "Final polish across viewports, keyboard and reduced-motion audits, build checks, and clean code handover.",
        checkpoint: "Production build approved and shipped.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["pmw-inbis", "axentra", "bankku", "basement-ready"],
    privateArchiveNote:
      "Additional web builds across AI products, ERP dashboards, SaaS platforms, and Web3 tools can be walked through privately.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Designers who ship code",
        detail:
          "No broken developer handoff. Spacing, curves, and responsive edge cases stay faithful from concept to production.",
      },
      {
        index: "02",
        title: "Built for real speed",
        detail:
          "We favor clean semantic tokens, GPU-composited motion, and zero bloat so your site loads crisply on every device.",
      },
      {
        index: "03",
        title: "Direct founder execution",
        detail:
          "Collaborate directly with the team writing your code, via direct invoice or Fiverr Escrow milestone stages.",
      },
    ],
  },
  "mobile-app": {
    wingIndex: "02",
    wingLabel: "Digital Products",
    typicalTimeline: "4 to 7 weeks",
    overview:
      "Great mobile products feel effortless in one hand. We shape iOS and Android flows, interactive prototypes, and disciplined UI systems designed for everyday speed, tactile clarity, and smooth developer integration.",
    whatYouGet: [
      {
        index: "01",
        title: "Product Flows",
        detail:
          "End-to-end journey maps covering onboarding, core tasks, empty states, error recovery, and edge-case navigation.",
      },
      {
        index: "02",
        title: "Interactive Prototypes",
        detail:
          "Clickable screen sequences to test pacing, hierarchy, and touch ergonomics before full engineering begins.",
      },
      {
        index: "03",
        title: "iOS & Android UI",
        detail:
          "Cohesive high-contrast mobile screens built around thumb reach, 44px+ touch targets, safe areas, and native expectations.",
      },
      {
        index: "04",
        title: "Developer Handoff",
        detail:
          "Organized components, token specs, state annotations, and responsive notes so engineers build with zero guesswork.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if you are turning a mobile idea into a testable product or redesigning an existing app for clearer retention.",
      profiles: [
        {
          title: "Startups validating an MVP",
          detail:
            "Teams needing a clear, investor-ready mobile prototype and UI system before committing engineering sprints.",
        },
        {
          title: "Products simplifying complex UX",
          detail:
            "Apps with growing feature lists that need calmer navigation, stronger hierarchy, and friction-free core flows.",
        },
        {
          title: "Web platforms expanding to mobile",
          detail:
            "Existing web products bringing companion experiences to iOS and Android without losing brand consistency.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Scope & Flow Mapping",
        window: "Week 1",
        detail:
          "We define core user tasks, navigation hierarchy, platform targets, and key states such as loading, empty, and offline.",
        checkpoint: "App map and core user flows approved.",
        barStartPct: 0,
        barWidthPct: 20,
      },
      {
        phase: "02",
        title: "Wireframes & Prototype",
        window: "Week 2 to 3",
        detail:
          "We test low-noise layouts and click through key journeys on real phone dimensions to catch friction early.",
        checkpoint: "Interactive prototype tested and confirmed.",
        barStartPct: 18,
        barWidthPct: 26,
      },
      {
        phase: "03",
        title: "Visual System & Screens",
        window: "Week 3 to 5",
        detail:
          "We craft the final UI system, typography scale, dark/light surfaces, icons, and micro-interaction states across screens.",
        checkpoint: "Full screen set reviewed and refined.",
        barStartPct: 42,
        barWidthPct: 36,
      },
      {
        phase: "04",
        title: "Specs & Handoff",
        window: "Week 6 to 7",
        detail:
          "Every component, spacing rule, asset export, and transition note ships clean for your engineering team or next build phase.",
        checkpoint: "Handoff kit verified and delivered.",
        barStartPct: 76,
        barWidthPct: 24,
      },
    ],
    relatedProjectIds: ["terava", "plainly"],
    privateArchiveNote:
      "Additional mobile app studies and private prototype walkthroughs are available on request during discovery.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Tactile, human ergonomics",
        detail:
          "Every screen prioritizes safe areas, reachable primary actions, readable contrast, and calm progressive disclosure.",
      },
      {
        index: "02",
        title: "System thinking from screen one",
        detail:
          "We design scalable component libraries instead of isolated static mockups, cutting future build time sharply.",
      },
      {
        index: "03",
        title: "Aligned with Web & Motion",
        detail:
          "Your mobile product stays visually tied to your marketing site and motion cues inside one compact three-founder studio.",
      },
    ],
  },
  motion: {
    wingIndex: "03",
    wingLabel: "Motion & 3D",
    typicalTimeline: "2 to 3 weeks",
    overview:
      "Thoughtful motion explains what changed, directs attention calmly, and gives a digital product physical weight. We build restrained motion languages, kinetic typography, and web-ready choreography that feel crisp rather than distracting.",
    whatYouGet: [
      {
        index: "01",
        title: "Motion Language",
        detail:
          "Shared easing curves, spring presets, and timing ratios calibrated to match your brand personality without bouncy clichés.",
      },
      {
        index: "02",
        title: "Kinetic Typography",
        detail:
          "Masked line reveals, title pacing, and editorial headline sequences built for web heroes, launches, and video intros.",
      },
      {
        index: "03",
        title: "UI Choreography",
        detail:
          "Stateful transitions for menus, tabs, drawers, hover previews, and scroll-driven storytelling that clarify spatial flow.",
      },
      {
        index: "04",
        title: "Web Motion Specs",
        detail:
          "Production-ready Motion/React snippets, CSS guidelines, and reduced-motion fallbacks ready for smooth 60fps shipping.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if your brand or interface looks clean when still, yet feels flat or abrupt the moment people interact with it.",
      profiles: [
        {
          title: "Web & product teams",
          detail:
            "Digital products needing seamless transitions, tactile micro-interactions, and interruptible gestures that hold 60fps.",
        },
        {
          title: "Studios launching flagship pages",
          detail:
            "Brands seeking one signature choreographed sequence, like a scroll-linked frame or morphing surface, instead of noisy effects.",
        },
        {
          title: "Marketing & social campaigns",
          detail:
            "Launches that benefit from clean kinetic title cards and concise animated product teasers aligned with the brand.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Motion Audit & Feel",
        window: "Week 1",
        detail:
          "We identify the one focal moment and the supporting states worth animating, cutting any decorative movement that adds noise.",
        checkpoint: "Motion thesis and timing direction aligned.",
        barStartPct: 0,
        barWidthPct: 26,
      },
      {
        phase: "02",
        title: "Timing & Physics Study",
        window: "Week 1 to 2",
        detail:
          "We tune real easing curves and damped springs directly in the browser so interruption and repeated clicks feel natural.",
        checkpoint: "Live motion studies reviewed.",
        barStartPct: 22,
        barWidthPct: 30,
      },
      {
        phase: "03",
        title: "Choreography Build",
        window: "Week 2",
        detail:
          "We implement GPU-composited transitions, scroll bindings, and intentional prefers-reduced-motion alternatives.",
        checkpoint: "Interactive prototype tested on devices.",
        barStartPct: 48,
        barWidthPct: 30,
      },
      {
        phase: "04",
        title: "Specs & Handover",
        window: "Week 3",
        detail:
          "Clean motion tokens, reusable components, and concise implementation notes ship ready for ongoing product growth.",
        checkpoint: "Final motion package signed off.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["fishingpedia", "terava", "axentra"],
    privateArchiveNote:
      "Private motion reels and interactive browser prototypes are available on request during briefing.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Prototype in the real browser",
        detail:
          "Instead of hand-waving with static videos, we test motion directly against real DOM layout, scroll, and touch input.",
      },
      {
        index: "02",
        title: "Restraint over spectacle",
        detail:
          "Every animation explains cause and effect or anchors a signature moment, keeping your interface fast and dignified.",
      },
      {
        index: "03",
        title: "Accessibility built in",
        detail:
          "Every sequence includes a thoughtful reduced-motion path so meaning and feedback stay crystal clear for every visitor.",
      },
    ],
  },
  "3d-design": {
    wingIndex: "03",
    wingLabel: "Motion & 3D",
    typicalTimeline: "3 to 4 weeks",
    overview:
      "Three-dimensional visuals earn attention when light, material, and space feel believable and quiet. We craft architectural scenes, product renders, and interactive web 3D moments shaped with the same restraint as our brand work.",
    whatYouGet: [
      {
        index: "01",
        title: "Spatial Art Direction",
        detail:
          "Lighting mood, camera framing, composition studies, and visual references establishing the exact tone of every scene.",
      },
      {
        index: "02",
        title: "Product & Scene Renders",
        detail:
          "High-resolution still frames and multi-angle product visuals tailored for hero sections, pitch decks, and campaigns.",
      },
      {
        index: "03",
        title: "Material Studies",
        detail:
          "Custom shaders and tactile surface treatments across stone, metal, glass, matte plaster, and product finishes.",
      },
      {
        index: "04",
        title: "Interactive Web 3D",
        detail:
          "Lightweight, optimized 3D assets and integration guidance ready for smooth web playback without dragging down load time.",
      },
    ],
    whoItsFor: {
      startingCue:
        "Start in this room if photography alone cannot capture your product, concept, or spatial atmosphere cleanly.",
      profiles: [
        {
          title: "Product & hardware launches",
          detail:
            "Teams showcasing physical or digital objects from controlled studio angles before or alongside manufacturing.",
        },
        {
          title: "Flagship web & brand worlds",
          detail:
            "Studios and tech brands anchoring a hero section or campaign with sculptural architectural imagery.",
        },
        {
          title: "Game & interactive concepts",
          detail:
            "Builders visualizing environments, assets, and material mood boards early in product development.",
        },
      ],
    },
    howWeWork: [
      {
        phase: "01",
        title: "Direction & Blockout",
        window: "Week 1",
        detail:
          "We define camera ratios, key sightlines, and rough greybox geometry to lock composition before spending time on shading.",
        checkpoint: "Camera angles and scene blockout approved.",
        barStartPct: 0,
        barWidthPct: 24,
      },
      {
        phase: "02",
        title: "Lighting & Materials",
        window: "Week 2",
        detail:
          "We craft surface textures, shadow softness, and tonal contrast aligned directly to your brand palette.",
        checkpoint: "Look-development test frame signed off.",
        barStartPct: 22,
        barWidthPct: 28,
      },
      {
        phase: "03",
        title: "Detail & Final Renders",
        window: "Week 3",
        detail:
          "We polish fine geometry, run high-resolution renders, and export optimized web or campaign crops across ratios.",
        checkpoint: "Rendered frames reviewed and refined.",
        barStartPct: 48,
        barWidthPct: 28,
      },
      {
        phase: "04",
        title: "Packaging & Web Prep",
        window: "Week 4",
        detail:
          "Final stills, transparent cutouts, or optimized 3D exports arrive organized and ready for immediate web or campaign use.",
        checkpoint: "Final 3D asset package delivered.",
        barStartPct: 74,
        barWidthPct: 26,
      },
    ],
    relatedProjectIds: ["fishingpedia", "basement-ready"],
    privateArchiveNote:
      "Private 3D explorations, architectural renders, and interactive game environment samples are available on request.",
    whyWorkWithUs: [
      {
        index: "01",
        title: "Architectural restraint",
        detail:
          "No noisy neon renders or generic floating blobs. We focus on light, shadow, proportion, and honest material feel.",
      },
      {
        index: "02",
        title: "Direct link to Web & Motion",
        detail:
          "Every render and angle is framed with real responsive breakpoints, hero crops, and motion transitions in mind.",
      },
      {
        index: "03",
        title: "Clear milestone approvals",
        detail:
          "Blockout, look-dev, and final renders close one gate at a time, commissioned directly or via Fiverr Escrow.",
      },
    ],
  },
};

export function getServiceDetail(id: string): ServiceDetailData {
  return SERVICE_DETAILS[id] ?? SERVICE_DETAILS.web;
}
