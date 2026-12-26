import { useEffect, useState } from "react";
import type { A3Theme, ContactSubmission } from "../data/a3flowContent";
import { ApproachSection } from "./ApproachSection";
import { ContactSection } from "./ContactSection";
import { ExperimentalLabSection } from "./ExperimentalLabSection";
import { ExpertiseSection } from "./ExpertiseSection";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { PeopleSection } from "./PeopleSection";
import { StudioReelSection } from "./StudioReelSection";
import { StudioSection } from "./StudioSection";
import { WorksSection } from "./WorksSection";

interface A3FlowPageProps {
  defaultTheme?: A3Theme;
  onContactSubmit?: (submission: ContactSubmission) => Promise<void> | void;
}

export function A3FlowPage({
  defaultTheme = "light",
  onContactSubmit,
}: A3FlowPageProps) {
  const [theme, setTheme] = useState<A3Theme>(defaultTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-[var(--a3-bg)] text-[var(--a3-ink)]">
      <a
        href="#a3-main"
        className="fixed left-4 top-[-4rem] z-[90] rounded-full bg-[var(--a3-ink)] px-5 py-2.5 text-sm font-medium text-[var(--a3-on-ink)] transition-[top] duration-150 focus:top-4"
      >
        Skip to content
      </a>

      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
      />

      <main id="a3-main">
        <HeroSection />
        <StudioReelSection />
        <StudioSection />
        <WorksSection />
        <ApproachSection />
        <ExpertiseSection />
        <ExperimentalLabSection />
        <PeopleSection />
        <ContactSection onSubmit={onContactSubmit} />
      </main>

      <Footer />
    </div>
  );
}
