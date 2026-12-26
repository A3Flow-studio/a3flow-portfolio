import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { A3Theme, ContactSubmission } from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { ApproachSection } from "./ApproachSection";
import { ContactSection } from "./ContactSection";
import { ExperimentalLabSection } from "./ExperimentalLabSection";
import { ExpertiseSection } from "./ExpertiseSection";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { IntroChoreography } from "./IntroChoreography";
import { ScrollConvergenceSpine, StudioCursor } from "./MotionPrimitives";
import { PeopleSection } from "./PeopleSection";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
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
  const reducedMotion = useReducedMotion();
  const initialSkipIntro =
    reducedMotion || (typeof window !== "undefined" && window.scrollY > 40);

  const [theme, setTheme] = useState<A3Theme>(defaultTheme);
  const [introDone, setIntroDone] = useState(initialSkipIntro);
  const [navHiddenByPortal, setNavHiddenByPortal] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setIntroDone(true);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen bg-[var(--a3-bg)] text-[var(--a3-ink)]">
          <a
            href="#a3-main"
            className="fixed left-4 top-[-4rem] z-[100] rounded-full bg-[var(--a3-ink)] px-5 py-2.5 text-sm font-medium text-[var(--a3-on-ink)] transition-[top] duration-150 focus:top-4"
          >
            Skip to content
          </a>

          <IntroChoreography onComplete={handleIntroComplete} />
          <StudioCursor />
          <ScrollConvergenceSpine ready={introDone} />

          <Header
            theme={theme}
            ready={introDone}
            hidden={navHiddenByPortal}
            onToggleTheme={() =>
              setTheme((prev) => (prev === "light" ? "dark" : "light"))
            }
          />

          <main
            id="a3-main"
            className="relative z-10 bg-[var(--a3-bg)] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.28)]"
          >
            <HeroSection
              ready={introDone}
              onPortalZoomChange={setNavHiddenByPortal}
            />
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
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
