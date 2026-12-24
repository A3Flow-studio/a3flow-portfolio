import { useEffect, useState } from "react";
import {
  DEFAULT_ABOUT,
  DEFAULT_CONTACT,
  DEFAULT_FONT_HREF,
  DEFAULT_HERO,
  DEFAULT_NAV,
  DEFAULT_NAV_CTA,
  DEFAULT_PRICING,
  DEFAULT_WORK,
  type StrataProps,
} from "../data/strataContent";
import { useMediaQuery, useReducedMotion } from "../lib/motion";
import { FONT_BODY, THEME_TOKENS } from "../styles/strataTokens";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { ContourBackdrop } from "./ContourBackdrop";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { PricingSection } from "./PricingSection";
import { WorkCarousel, WorkGrid } from "./WorkSection";

export function StrataPage({
  brand = "strata",
  nav = DEFAULT_NAV,
  navCta = DEFAULT_NAV_CTA,
  hero,
  about,
  work,
  pricing,
  contact,
  footerNote = "Design on subscription.",
  defaultTheme = "dark",
  showThemeToggle = true,
  showBackdrop = true,
  fontHref = DEFAULT_FONT_HREF,
  onContactSubmit,
  className = "",
}: StrataProps) {
  const [theme, setTheme] = useState(defaultTheme);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const resolvedWork = { ...DEFAULT_WORK, ...work };

  useEffect(() => {
    if (!fontHref || document.querySelector(`link[href="${fontHref}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = fontHref;
    document.head.appendChild(link);
  }, [fontHref]);

  return (
    <div
      style={{ colorScheme: theme }}
      className={`${THEME_TOKENS[theme]} relative isolate min-h-screen overflow-x-clip bg-[color:var(--st-bg)] font-light text-[color:var(--st-ink)] antialiased transition-colors duration-300 selection:bg-[color:var(--st-ink)] selection:text-[color:var(--st-on-ink)] ${FONT_BODY} ${className}`}
    >
      <a
        href="#strata-main"
        className="absolute left-4 top-[-4rem] z-[60] rounded-full bg-[color:var(--st-ink)] px-4 py-2 text-sm font-normal text-[color:var(--st-on-ink)] transition-[top] duration-200 focus:top-3"
      >
        Skip to content
      </a>

      {showBackdrop && <ContourBackdrop theme={theme} />}

      <Header
        brand={brand}
        nav={nav}
        cta={navCta}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
        showThemeToggle={showThemeToggle}
      />

      <main id="strata-main" className="relative z-[1]">
        <HeroSection hero={{ ...DEFAULT_HERO, ...hero }} />
        <AboutSection about={{ ...DEFAULT_ABOUT, ...about }} />
        {isDesktop && !reducedMotion && resolvedWork.projects.length > 1 ? (
          <WorkCarousel work={resolvedWork} />
        ) : (
          <WorkGrid work={resolvedWork} />
        )}
        <PricingSection
          pricing={{ ...DEFAULT_PRICING, ...pricing }}
          theme={theme}
        />
        <ContactSection
          contact={{ ...DEFAULT_CONTACT, ...contact }}
          onSubmit={onContactSubmit}
        />
      </main>

      <Footer brand={brand} note={footerNote} />
    </div>
  );
}
