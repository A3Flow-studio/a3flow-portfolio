import type { WorkCategory, WorkProject } from "./a3flowContent";

export interface CaseStudyPillar {
  index: string;
  title: string;
  detail: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface WorkCaseStudyData {
  year: string;
  timeline: string;
  deliverables: readonly string[];
  heroImage: string;
  heroAlt: string;
  spreadLeftImage: string;
  spreadLeftAlt: string;
  spreadRightImage: string;
  spreadRightAlt: string;
  panoramicImage: string;
  panoramicAlt: string;
  leadSummary: string;
  challengeHeadline: string;
  challengeBody: readonly [string, string];
  approachHeadline: string;
  approachBody: string;
  pillars: readonly [CaseStudyPillar, CaseStudyPillar, CaseStudyPillar];
  metrics: readonly [CaseStudyMetric, CaseStudyMetric, CaseStudyMetric];
  quote: {
    text: string;
    author: string;
    role: string;
  };
  captions: {
    hero: string;
    spreadLeft: string;
    spreadRight: string;
    panoramic: string;
  };
}

interface StudioAsset {
  src: string;
  alt: string;
  caption: string;
}

const STUDIO_ASSETS: readonly StudioAsset[] = [
  {
    src: "/images/hero-pavilion-panorama.jpg",
    alt: "Curved architectural concrete pavilion overlooking a calm reflection pool under soft overcast daylight.",
    caption: "Spatial direction & visual calm",
  },
  {
    src: "/images/studio-monograph-concrete.jpg",
    alt: "Architectural concrete massing with deep shadows and quiet planar geometry.",
    caption: "Structural hierarchy & material study",
  },
  {
    src: "/images/approach-01-discover.jpg",
    alt: "Three A3Flow founders reviewing notebooks and architectural diagrams at a pale travertine studio table.",
    caption: "Discovery notes & brief alignment",
  },
  {
    src: "/images/approach-02-define.jpg",
    alt: "Three A3Flow founders aligning on monochrome grid layouts and structural wireframes on a limewash plaster wall.",
    caption: "Grid systems & wireframe architecture",
  },
  {
    src: "/images/approach-03-develop.jpg",
    alt: "Three A3Flow founders prototyping and engineering together along a pale oak studio workbench.",
    caption: "Parallel design & frontend engineering",
  },
  {
    src: "/images/approach-04-deliver.jpg",
    alt: "A3Flow founders inspecting a finished digital product across smartphone and laptop before launch.",
    caption: "Cross-device refinement & launch review",
  },
];

const CATEGORY_DELIVERABLES: Record<
  Exclude<WorkCategory, "All">,
  readonly string[]
> = {
  Web: ["UI/UX & Design System", "Web Platform Engineering", "Motion Choreography"],
  "Mobile App": ["Mobile Product Design", "Interaction Prototyping", "iOS & Android Build"],
  "Atlassian App": ["Workspace UX Architecture", "Atlassian Forge App", "Design System"],
  "Game Web": ["Interactive Direction", "Real-Time Web Loop", "Performance Tuning"],
};

const TIMELINE_OPTIONS = ["06 Weeks", "08 Weeks", "10 Weeks", "12 Weeks"] as const;

const METRIC_SETS: readonly (readonly [
  CaseStudyMetric,
  CaseStudyMetric,
  CaseStudyMetric,
])[] = [
  [
    { value: "+58%", label: "Lorem ipsum dolor sit amet increase" },
    { value: "99", label: "Core Web Vitals performance benchmark" },
    { value: "0.4s", label: "Median interaction response target" },
  ],
  [
    { value: "2.4×", label: "Consectetur adipiscing engagement lift" },
    { value: "00", label: "Handoff gaps across design and code" },
    { value: "60fps", label: "Sustained motion frame budget" },
  ],
  [
    { value: "−42%", label: "Sed do eiusmod workflow friction" },
    { value: "98", label: "Accessibility & keyboard audit score" },
    { value: "03", label: "Dedicated founder principals shipped" },
  ],
];

const CURRENT_YEAR = (() => {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
    }).format(new Date());
  } catch {
    return String(new Date().getFullYear());
  }
})();

export function getWorkCaseStudy(project: WorkProject): WorkCaseStudyData {
  const numericIndex = Math.max(0, Number.parseInt(project.index, 10) - 1) || 0;
  const count = STUDIO_ASSETS.length;

  const pickAsset = (offset: number): StudioAsset =>
    STUDIO_ASSETS[(numericIndex + offset) % count];

  const heroAsset = pickAsset(0);
  const spreadLeftAsset = pickAsset(2);
  const spreadRightAsset = pickAsset(3);
  const panoramicAsset = pickAsset(4);

  const year =
    project.year && !project.year.startsWith("[") ? project.year : CURRENT_YEAR;
  const timeline = TIMELINE_OPTIONS[numericIndex % TIMELINE_OPTIONS.length];
  const deliverables = CATEGORY_DELIVERABLES[project.category];
  const metrics = METRIC_SETS[numericIndex % METRIC_SETS.length];

  return {
    year,
    timeline,
    deliverables,
    heroImage: project.image ?? heroAsset.src,
    heroAlt: project.imageAlt ?? heroAsset.alt,
    spreadLeftImage: spreadLeftAsset.src,
    spreadLeftAlt: spreadLeftAsset.alt,
    spreadRightImage: spreadRightAsset.src,
    spreadRightAlt: spreadRightAsset.alt,
    panoramicImage: panoramicAsset.src,
    panoramicAlt: panoramicAsset.alt,
    leadSummary:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    challengeHeadline:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt.",
    challengeBody: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    ],
    approachHeadline:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    approachBody:
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
    pillars: [
      {
        index: "01",
        title: "System Architecture",
        detail:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
      },
      {
        index: "02",
        title: "Interaction & Motion",
        detail:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
      },
      {
        index: "03",
        title: "Production Engineering",
        detail:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
      },
    ],
    metrics,
    quote: {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: "Lorem Ipsum",
      role: `${project.name} · Placeholder Quote`,
    },
    captions: {
      hero: `Fig. 00 — ${project.name}, ${project.category}`,
      spreadLeft: `Fig. 01 — ${spreadLeftAsset.caption}`,
      spreadRight: `Fig. 02 — ${spreadRightAsset.caption}`,
      panoramic: `Fig. 03 — ${panoramicAsset.caption}`,
    },
  };
}
