import { MotionConfig } from "motion/react";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  type A3Theme,
  type ContactPrefill,
  type ContactSubmission,
  HERO_PAVILION_SCENE,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import {
  getPageTitle,
  getRouteDefaultTheme,
  type ResolvedRoute,
  resolveRoute,
} from "../lib/routes";
import { ApproachSection } from "../components/sections/ApproachSection";
import { ContactSection } from "../components/sections/ContactSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { HeroSection } from "../components/hero/HeroSection";
import { IntroChoreography } from "../components/layout/IntroChoreography";
import {
  APERTURE_TIMINGS,
  getTransitionMeta,
  PageTransitionOverlay,
  type TransitionPhase,
} from "../components/layout/PageTransitionOverlay";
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

  useLayoutEffect(() => {
    if (prevPathRef.current === routePath) return;
    prevPathRef.current = routePath;

    scrollToTopImmediate();
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToHash(hash));
      });
    }
  }, [routePath, scrollToHash, scrollToTopImmediate]);

  return null;
}

function getMainTransitionStyle(
  phase: TransitionPhase
): CSSProperties | undefined {
  if (phase === "idle") {
    return undefined;
  }

  if (phase === "entering") {
    return {
      opacity: 0,
      transform: "scale(0.992)",
      transformOrigin: "50% 24vh",
      transition:
        "opacity 170ms cubic-bezier(0.22, 1, 0.36, 1), transform 170ms cubic-bezier(0.22, 1, 0.36, 1)",
    };
  }
  if (phase === "swapping") {
    return {
      opacity: 0,
      transform: "scale(1.006)",
      transformOrigin: "50% 24vh",
      transition: "none",
    };
  }
  return {
    opacity: 1,
    transform: "scale(1)",
    transformOrigin: "50% 24vh",
    transition:
      "opacity 310ms cubic-bezier(0.22, 1, 0.36, 1), transform 310ms cubic-bezier(0.22, 1, 0.36, 1)",
  };
}

const CRITICAL_HERO_IMAGES = [HERO_PAVILION_SCENE.image] as const;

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

  const [theme, setTheme] = useState<A3Theme>(() =>
    route.kind === "home" ? defaultTheme : getRouteDefaultTheme(route)
  );
  const [introReady, setIntroReady] = useState(initialSkipIntro);
  const [introMounted, setIntroMounted] = useState(!initialSkipIntro);
  const [navHiddenByPortal, setNavHiddenByPortal] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(
    null
  );
  const [transitionState, setTransitionState] = useState<{
    phase: TransitionPhase;
    accentClass: string;
    runId: number;
  }>({
    phase: "idle",
    accentClass: "bg-[var(--a3-cobalt)]",
    runId: 0,
  });

  const coverTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const transitionRunRef = useRef(0);

  const clearTransitionTimers = useCallback(() => {
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
    };
  }, [clearTransitionTimers]);

  const handleIntroRevealStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true);
    setIntroMounted(false);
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

      clearTransitionTimers();

      if (nextRoute.path === route.path || reducedMotion) {
        setTransitionState((prev) =>
          prev.phase === "idle" ? prev : { ...prev, phase: "idle" }
        );
        if (nextRoute.path !== route.path) {
          setTheme(getRouteDefaultTheme(nextRoute));
        }
        setRoute(nextRoute);
        setIntroReady(true);
        setIntroMounted(false);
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
        return;
      }

      const meta = getTransitionMeta(nextRoute);
      const { coverMs, swapHoldMs, revealMs } = APERTURE_TIMINGS;
      transitionRunRef.current += 1;
      const runId = transitionRunRef.current;

      setTransitionState({
        phase: "entering",
        accentClass: meta.accentClass,
        runId,
      });

      coverTimerRef.current = window.setTimeout(() => {
        setTheme(getRouteDefaultTheme(nextRoute));
        setRoute(nextRoute);
        setIntroReady(true);
        setIntroMounted(false);
        setNavHiddenByPortal(false);
        setTransitionState((prev) =>
          prev.runId === runId ? { ...prev, phase: "swapping" } : prev
        );
        coverTimerRef.current = null;
      }, coverMs);

      revealTimerRef.current = window.setTimeout(() => {
        setTransitionState((prev) =>
          prev.runId === runId ? { ...prev, phase: "exiting" } : prev
        );
        revealTimerRef.current = null;
      }, coverMs + swapHoldMs);

      idleTimerRef.current = window.setTimeout(() => {
        setTransitionState((prev) =>
          prev.runId === runId ? { ...prev, phase: "idle" } : prev
        );
        idleTimerRef.current = null;
      }, coverMs + swapHoldMs + revealMs);
    },
    [clearTransitionTimers, reducedMotion, route.path]
  );

  useEffect(() => {
    const handlePopState = () => {
      clearTransitionTimers();
      setTransitionState((prev) =>
        prev.phase === "idle" ? prev : { ...prev, phase: "idle" }
      );
      const nextRoute = resolveRoute(window.location.pathname);
      setTheme(getRouteDefaultTheme(nextRoute));
      setRoute(nextRoute);
      setNavHiddenByPortal(false);
      if (nextRoute.kind !== "home") {
        setIntroReady(true);
        setIntroMounted(false);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [clearTransitionTimers]);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    if (reducedMotion || route.kind !== "home") {
      setIntroReady(true);
      setIntroMounted(false);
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

          {route.kind === "home" && introMounted ? (
            <IntroChoreography
              criticalImages={CRITICAL_HERO_IMAGES}
              onRevealStart={handleIntroRevealStart}
              onComplete={handleIntroComplete}
            />
          ) : null}

          <Header
            theme={theme}
            ready={introReady}
            hidden={route.kind === "home" && navHiddenByPortal}
            currentRoute={route}
            onNavigate={navigateTo}
            onToggleTheme={() =>
              setTheme((prev) => (prev === "light" ? "dark" : "light"))
            }
          />

          <main
            id="a3-main"
            className="relative z-10 min-h-svh bg-[var(--a3-bg)]"
          >
            <div style={getMainTransitionStyle(transitionState.phase)}>
            {route.kind === "works" ? (
              <WorksArchivePage onNavigate={navigateTo} theme={theme} />
            ) : route.kind === "work-detail" ? (
              <WorkDetailPage
                project={route.project}
                onNavigate={navigateTo}
                onCarryBrief={setContactPrefill}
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
                  ready={introReady}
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
            </div>
          </main>

          <Footer onNavigate={navigateTo} />

          <PageTransitionOverlay
            phase={transitionState.phase}
            accentClass={transitionState.accentClass}
            runId={transitionState.runId}
          />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
