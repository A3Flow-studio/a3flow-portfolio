export type StrataTheme = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface HeroContent {
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export interface AboutPrinciple {
  title: string;
  description: string;
}

export interface AboutContent {
  label: string;
  statement: string;
  principles: AboutPrinciple[];
}

export interface WorkProject {
  name: string;
  category: string;
  year: string;
  href: string;
  image?: string;
  imageAlt?: string;
}

export interface WorkContent {
  label: string;
  title: string;
  projects: WorkProject[];
}

export interface PricingPlan {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  cta: CtaLink;
  featured?: boolean;
  featuredLabel?: string;
}

export interface PricingContent {
  label: string;
  title: string;
  description: string;
  monthlyLabel: string;
  yearlyLabel: string;
  periodLabel: string;
  yearlyNote: string;
  currency: string;
  locale: string;
  plans: PricingPlan[];
}

export interface ContactLink {
  label: string;
  href: string;
}

export interface ContactContent {
  label: string;
  title: string;
  description: string;
  email: string;
  links: ContactLink[];
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  submitLabel: string;
  sendingLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}

export interface StrataProps {
  brand?: string;
  nav?: NavItem[];
  navCta?: CtaLink;
  hero?: Partial<HeroContent>;
  about?: Partial<AboutContent>;
  work?: Partial<WorkContent>;
  pricing?: Partial<PricingContent>;
  contact?: Partial<ContactContent>;
  footerNote?: string;
  defaultTheme?: StrataTheme;
  showThemeToggle?: boolean;
  showBackdrop?: boolean;
  fontHref?: string;
  onContactSubmit?: (submission: ContactSubmission) => Promise<void> | void;
  className?: string;
}

export const DEFAULT_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Outfit:wght@600&family=Poppins:wght@300;400&display=swap";

export const DEFAULT_NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const DEFAULT_NAV_CTA: CtaLink = {
  label: "Start a project",
  href: "#contact",
};

export const DEFAULT_HERO: HeroContent = {
  titleStart: "A design studio you can keep ",
  titleAccent: "on subscription",
  titleEnd: ".",
  description:
    "Websites, brand systems and product screens from one senior team, for one flat monthly fee. Pause whenever you are between projects.",
  primaryCta: { label: "See the plans", href: "#pricing" },
  secondaryCta: { label: "View our work", href: "#work" },
};

export const DEFAULT_ABOUT: AboutContent = {
  label: "About",
  statement:
    "Good design is built in layers. We start with what your business needs to say, shape it into a system, and keep refining it as you grow, one request at a time.",
  principles: [
    {
      title: "One senior team",
      description:
        "The people you talk to are the people doing the work. Nothing gets handed down.",
    },
    {
      title: "One request at a time",
      description:
        "Add to your queue whenever you like. Most requests come back within two working days.",
    },
    {
      title: "Everything stays yours",
      description:
        "Source files, code and accounts belong to you from day one, even if you cancel.",
    },
  ],
};

export const DEFAULT_WORK: WorkContent = {
  label: "Work",
  title: "Recent layers.",
  projects: [
    {
      name: "Oro Coffee",
      category: "Website and brand",
      year: "2026",
      href: "#contact",
    },
    {
      name: "Halden Audio",
      category: "Product launch",
      year: "2026",
      href: "#contact",
    },
    {
      name: "Mira Skin",
      category: "Online store",
      year: "2025",
      href: "#contact",
    },
    {
      name: "Terra Atelier",
      category: "Portfolio site",
      year: "2025",
      href: "#contact",
    },
  ],
};

export const DEFAULT_PRICING: PricingContent = {
  label: "Pricing",
  title: "One fee. No surprises.",
  description:
    "Pick the pace that fits your team. Change or pause your plan at any time.",
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly",
  periodLabel: "per month",
  yearlyNote: "Billed yearly",
  currency: "USD",
  locale: "en-US",
  plans: [
    {
      name: "Essentials",
      description: "For small teams with a steady trickle of design work.",
      monthlyPrice: 1900,
      yearlyPrice: 1600,
      features: [
        "One request at a time",
        "Three-day turnaround",
        "Website and brand design",
        "Async updates",
      ],
      cta: { label: "Start Essentials", href: "#contact" },
    },
    {
      name: "Studio",
      description: "For companies shipping something new every month.",
      monthlyPrice: 3600,
      yearlyPrice: 3000,
      features: [
        "Two requests at a time",
        "Two-day turnaround",
        "Design and front-end code",
        "Weekly review call",
      ],
      cta: { label: "Start Studio", href: "#contact" },
      featured: true,
      featuredLabel: "Most chosen",
    },
    {
      name: "Partner",
      description: "For teams that want a design department without the hiring.",
      monthlyPrice: 6400,
      yearlyPrice: 5400,
      features: [
        "Four requests at a time",
        "Next-day turnaround",
        "Product design and code",
        "Dedicated lead designer",
      ],
      cta: { label: "Talk to us", href: "#contact" },
    },
  ],
};

export const DEFAULT_CONTACT: ContactContent = {
  label: "Contact",
  title: "Tell us what you are building.",
  description:
    "Send a few lines about your project. You will hear back from a designer within one working day.",
  email: "hello@example.com",
  links: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
  nameLabel: "Your name",
  emailLabel: "Email",
  messageLabel: "What are you building?",
  submitLabel: "Send message",
  sendingLabel: "Sending",
  successMessage: "Thank you. Your message is on its way.",
  errorMessage:
    "That did not go through. Please try again or email us directly.",
};
