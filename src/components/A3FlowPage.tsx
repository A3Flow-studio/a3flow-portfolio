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
import { StudioCursor } from "./MotionPrimitives";
import { PeopleSection } from "./PeopleSection";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { StudioSection } from "./StudioSection";
import { WorksArchivePage } from "./WorksArchivePage";
import { WorksSection } from "./WorksSection";

type AppRoute = "/" | "/works";

function resolveRoute(pathname: string): AppRoute {
  const normalized = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  return normalized === "/works" ? "/works" : "/";
}

interface A3FlowPageProps {
  defaultTheme?: A3Theme;
  onContactSubmit?: (submission: ContactSubmission) => Promise<void> | void;
}

export function A3FlowPage({
  defaultTheme = "light",
  onContactSubmit,
}: A3FlowPageProps) {
  const reducedMotion = useReducedMotion();
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== "undefined" ? resolveRoute(window.location.pathname) : "/"
  );

  const initialSkipIntro =
    reducedMotion ||
    route === "/works" ||
    (typeof window !== "undefined" && window.scrollY > 40);

  const [theme, setTheme] = useState<A3Theme>(defaultTheme);
  const [introDone, setIntroDone] = useState(initialSkipIntro);
  const [navHiddenByPortal, setNavHiddenByPortal] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const navigateTo = useCallback((path: AppRoute, hash?: string) => {
    const cleanHash =
      hash && hash.startsWith("#") && hash.length > 1 ? hash : "";
    const targetUrl = `${path}${cleanHash}`;

    if (
      typeof window !== "undefined" &&
      `${window.location.pathname}${window.location.hash}` !== targetUrl
    ) {
      window.history.pushState(null, "", targetUrl);
    }

    setRoute(path);
    setIntroDone(true);
    setNavHiddenByPortal(false);

    if (cleanHash) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(cleanHash.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          } else {
            window.scrollTo({ top: 0, behavior: "auto" });
          }
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      setRoute(nextRoute);
      setNavHiddenByPortal(false);
      if (nextRoute === "/works") {
        setIntroDone(true);
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      route === "/works"
        ? "A3Flow® — Selected Works"
        : "A3Flow® — Creative Technology Studio";
  }, [route]);

  useEffect(() => {
    if (reducedMotion || route === "/works") {
      setIntroDone(true);
    }
  }, [reducedMotion, route]);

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

          {route === "/" ? (
            <IntroChoreography onComplete={handleIntroComplete} />
          ) : null}
          <StudioCursor />

          <Header
            theme={theme}
            ready={introDone}
            hidden={route === "/" && navHiddenByPortal}
            currentRoute={route}
            onNavigate={navigateTo}
            onToggleTheme={() =>
              setTheme((prev) => (prev === "light" ? "dark" : "light"))
            }
          />

          <main
            id="a3-main"
            className="relative z-10 bg-[var(--a3-bg)] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.28)]"
          >
            {route === "/works" ? (
              <WorksArchivePage onBackHome={(hash) => navigateTo("/", hash)} />
            ) : (
              <>
                <HeroSection
                  ready={introDone}
                  onPortalZoomChange={setNavHiddenByPortal}
                />
                <StudioSection />
                <WorksSection onOpenArchive={() => navigateTo("/works")} />
                <ApproachSection />
                <ExpertiseSection />
                <ExperimentalLabSection />
                <PeopleSection />
                <ContactSection onSubmit={onContactSubmit} />
              </>
            )}
          </main>

          <Footer />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
