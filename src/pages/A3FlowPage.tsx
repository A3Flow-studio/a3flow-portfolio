import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type {
  A3Theme,
  ContactPrefill,
  ContactSubmission,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { getPageTitle, type ResolvedRoute, resolveRoute } from "../lib/routes";
import { ApproachSection } from "../components/sections/ApproachSection";
import { ContactSection } from "../components/sections/ContactSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { HeroSection } from "../components/hero/HeroSection";
import { IntroChoreography } from "../components/layout/IntroChoreography";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "../components/layout/SmoothScrollProvider";
import { StudioSection } from "../components/sections/StudioSection";
import { AboutPage } from "./AboutPage";
import { ServiceDetailPage } from "./ServiceDetailPage";
import { ServicesPage } from "./ServicesPage";
import { WorkDetailPage } from "./WorkDetailPage";
import { WorksArchivePage } from "./WorksArchivePage";
import { WorksSection } from "../components/works/WorksSection";

function RouteScrollSync({ routePath }: { routePath: string }) {
  const { scrollToTopImmediate, scrollToHash } = useSmoothScroll();
  const prevPathRef = useRef(routePath);

  useEffect(() => {
    if (prevPathRef.current === routePath) return;
    prevPathRef.current = routePath;

    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToHash(hash));
      });
    } else {
      scrollToTopImmediate();
    }
  }, [routePath, scrollToHash, scrollToTopImmediate]);

  return null;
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
  const [route, setRoute] = useState<ResolvedRoute>(() =>
    typeof window !== "undefined"
      ? resolveRoute(window.location.pathname)
      : { kind: "home", path: "/" }
  );

  const initialSkipIntro =
    reducedMotion ||
    route.kind !== "home" ||
    (typeof window !== "undefined" && window.scrollY > 40);

  const [theme, setTheme] = useState<A3Theme>(defaultTheme);
  const [introDone, setIntroDone] = useState(initialSkipIntro);
  const [navHiddenByPortal, setNavHiddenByPortal] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(
    null
  );

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const navigateTo = useCallback(
    (path: string, hash?: string) => {
      const hashIndex = path.indexOf("#");
      const rawPath = hashIndex >= 0 ? path.slice(0, hashIndex) || "/" : path;
      const rawHash = hash ?? (hashIndex >= 0 ? path.slice(hashIndex) : "");
      const cleanHash =
        rawHash && rawHash.startsWith("#") && rawHash.length > 1 ? rawHash : "";
      const nextRoute = resolveRoute(rawPath);
      const targetUrl = `${nextRoute.path}${cleanHash}`;

      if (
        typeof window !== "undefined" &&
        `${window.location.pathname}${window.location.hash}` !== targetUrl
      ) {
        window.history.pushState(null, "", targetUrl);
      }

      setRoute(nextRoute);
      setIntroDone(true);
      setNavHiddenByPortal(false);

      if (cleanHash && nextRoute.path === route.path) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const el = document.getElementById(cleanHash.slice(1));
            if (el) {
              el.scrollIntoView({
                behavior: reducedMotion ? "instant" : "smooth",
              });
            }
          });
        });
      }
    },
    [reducedMotion, route.path]
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      setRoute(nextRoute);
      setNavHiddenByPortal(false);
      if (nextRoute.kind !== "home") {
        setIntroDone(true);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    if (reducedMotion || route.kind !== "home") {
      setIntroDone(true);
    }
  }, [reducedMotion, route.kind]);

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
        <RouteScrollSync routePath={route.path} />
        <div className="min-h-screen bg-[var(--a3-bg)] text-[var(--a3-ink)]">
          <a
            href="#a3-main"
            className="fixed left-4 top-[-4rem] z-[100] rounded-full bg-[var(--a3-ink)] px-5 py-2.5 text-sm font-medium text-[var(--a3-on-ink)] transition-[top] duration-150 focus:top-4"
          >
            Skip to content
          </a>

          {route.kind === "home" && !introDone ? (
            <IntroChoreography onComplete={handleIntroComplete} />
          ) : null}

          <Header
            theme={theme}
            ready={introDone}
            hidden={route.kind === "home" && navHiddenByPortal}
            currentRoute={route}
            onNavigate={navigateTo}
            onToggleTheme={() =>
              setTheme((prev) => (prev === "light" ? "dark" : "light"))
            }
          />

          <main id="a3-main" className="relative z-10 bg-[var(--a3-bg)]">
            {route.kind === "works" ? (
              <WorksArchivePage onNavigate={navigateTo} />
            ) : route.kind === "work-detail" ? (
              <WorkDetailPage
                project={route.project}
                onNavigate={navigateTo}
              />
            ) : route.kind === "services" ? (
              <ServicesPage
                onNavigate={navigateTo}
                onCarryBrief={setContactPrefill}
              />
            ) : route.kind === "service-detail" ? (
              <ServiceDetailPage
                service={route.service}
                onNavigate={navigateTo}
                onCarryBrief={setContactPrefill}
              />
            ) : route.kind === "about" ? (
              <AboutPage onNavigate={navigateTo} />
            ) : (
              <>
                <HeroSection
                  ready={introDone}
                  onPortalZoomChange={setNavHiddenByPortal}
                />
                <StudioSection />
                <WorksSection
                  onOpenArchive={() => navigateTo("/works")}
                  onOpenProject={(project) =>
                    navigateTo(`/works/${project.id}`)
                  }
                />
                <ApproachSection />
                <ServicesSection />
              </>
            )}

            <ContactSection
              onSubmit={onContactSubmit}
              prefill={contactPrefill}
            />
          </main>

          <Footer onNavigate={navigateTo} />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
