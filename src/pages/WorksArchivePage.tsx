import { LayoutGrid, X } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  type TouchEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type A3Theme,
  WORK_CATEGORIES,
  WORKS_CONTENT,
  type WorkCategory,
  type WorkProject,
} from "../data/a3flowContent";
import { useMediaQuery, useReducedMotion } from "../lib/motion";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { WorkPreviewVisual } from "../components/works/WorkPreviewVisual";
import { WorksExhibitionPlate } from "../components/works/WorksExhibitionPlate";

interface WorksArchivePageProps {
  onNavigate: (path: string, hash?: string) => void;
  theme: A3Theme;
}

const EASE_EXHIBITION = [0.22, 1, 0.36, 1] as const;

const PLATE_SLIDE_VARIANTS: Variants = {
  enter: (dir: 1 | -1) => ({
    clipPath:
      dir === 1 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)",
    x: 0,
    scale: 1,
    opacity: 1,
    zIndex: 10,
  }),
  center: {
    clipPath: "inset(0% 0% 0% 0%)",
    x: 0,
    scale: 1,
    opacity: 1,
    zIndex: 10,
    transition: {
      duration: 0.58,
      ease: EASE_EXHIBITION,
    },
  },
  exit: (dir: 1 | -1) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    x: dir * -24,
    scale: 0.985,
    opacity: 0.35,
    zIndex: 0,
    transition: {
      duration: 0.48,
      ease: EASE_EXHIBITION,
    },
  }),
};

const REDUCED_FADE_VARIANTS: Variants = {
  enter: { opacity: 0, zIndex: 10 },
  center: {
    opacity: 1,
    zIndex: 10,
    transition: { duration: 0.16, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    zIndex: 0,
    transition: { duration: 0.16, ease: "easeOut" },
  },
};

const COUNTER_VARIANTS: Variants = {
  enter: (dir: 1 | -1) => ({ y: dir * 14, opacity: 0 }),
  center: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.24, ease: EASE_EXHIBITION },
  },
  exit: (dir: 1 | -1) => ({
    y: dir * -14,
    opacity: 0,
    transition: { duration: 0.18, ease: EASE_EXHIBITION },
  }),
};

const TITLE_VARIANTS: Variants = {
  enter: (dir: 1 | -1) => ({ y: dir === 1 ? "105%" : "-105%", opacity: 0 }),
  center: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.36, ease: EASE_EXHIBITION },
  },
  exit: (dir: 1 | -1) => ({
    y: dir === 1 ? "-105%" : "105%",
    opacity: 0,
    transition: { duration: 0.18, ease: EASE_EXHIBITION },
  }),
};

const SHORT_CATEGORY_LABEL: Record<WorkCategory, string> = {
  All: "All",
  Web: "Web",
  "Mobile App": "Mobile",
  "Atlassian App": "Atlassian",
  "Game Web": "Game",
};

function readInitialUrlState() {
  if (typeof window === "undefined") {
    return { category: "All" as WorkCategory, workSlug: null as string | null };
  }
  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get("category");
  const matchedCat =
    WORK_CATEGORIES.find(
      (cat) => cat.toLowerCase() === (rawCat ?? "").toLowerCase()
    ) ?? "All";
  return { category: matchedCat, workSlug: params.get("work") };
}

export function WorksArchivePage({
  onNavigate,
  theme,
}: WorksArchivePageProps) {
  const { scrollToY } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const initialUrlState = useMemo(() => readInitialUrlState(), []);

  const [activeCategory, setActiveCategory] = useState<WorkCategory>(
    initialUrlState.category
  );
  const [activeIndex, setActiveIndex] = useState(() => {
    const list =
      initialUrlState.category === "All"
        ? WORKS_CONTENT.projects
        : WORKS_CONTENT.projects.filter(
            (p) => p.category === initialUrlState.category
          );
    if (initialUrlState.workSlug) {
      const idx = list.findIndex((p) => p.id === initialUrlState.workSlug);
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [overviewOpen, setOverviewOpen] = useState(false);

  const runwayRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isManualJumpRef = useRef(false);
  const manualJumpTimerRef = useRef<number | null>(null);
  const didSyncInitialWorkRef = useRef(false);

  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.4,
  });
  const plateDriftY = useTransform(smoothProgress, [0, 1], [-8, 8]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return WORKS_CONTENT.projects;
    return WORKS_CONTENT.projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  const projectCount = filteredProjects.length;
  const projectCountRef = useRef(projectCount);
  projectCountRef.current = projectCount;

  const safeIndex = Math.min(
    Math.max(0, activeIndex),
    Math.max(0, projectCount - 1)
  );
  const activeProject =
    filteredProjects[safeIndex] ?? WORKS_CONTENT.projects[0];

  const hasRunway = !reducedMotion && projectCount > 1;
  const runwayStyle = hasRunway
    ? {
        height: `${100 + (projectCount - 1) * (isDesktop ? 52 : 40)}svh`,
      }
    : undefined;

  const syncIndexFromProgress = useCallback((progress: number) => {
    const count = projectCountRef.current;
    if (count <= 1) return;
    const clamped = Math.max(0, Math.min(0.9999, progress));
    const nextIdx = Math.min(count - 1, Math.floor(clamped * count));
    const prevIdx = activeIndexRef.current;
    if (nextIdx !== prevIdx) {
      setDirection(nextIdx > prevIdx ? 1 : -1);
      setActiveIndex(nextIdx);
    }
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!hasRunway || isManualJumpRef.current || overviewOpen) return;
    syncIndexFromProgress(latest);
  });

  useEffect(() => {
    return () => {
      if (manualJumpTimerRef.current !== null) {
        window.clearTimeout(manualJumpTimerRef.current);
        manualJumpTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (didSyncInitialWorkRef.current) return;
    didSyncInitialWorkRef.current = true;
    if (!initialUrlState.workSlug || !hasRunway || safeIndex === 0) return;

    const rafId = window.requestAnimationFrame(() => {
      const el = runwayRef.current;
      if (!el) return;
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      if (scrollable <= 0) return;
      const runwayTop = el.getBoundingClientRect().top + window.scrollY;
      const stopFraction = (safeIndex + 0.5) / projectCountRef.current;
      window.scrollTo({
        top: runwayTop + stopFraction * scrollable,
        behavior: "auto",
      });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [hasRunway, initialUrlState.workSlug, safeIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (activeCategory === "All") {
      params.delete("category");
    } else {
      params.set("category", activeCategory);
    }
    if (activeProject) {
      params.set("work", activeProject.id);
    }
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [activeCategory, activeProject]);

  const jumpToProject = useCallback(
    (nextIdx: number) => {
      if (projectCount === 0) return;
      const wrapped = ((nextIdx % projectCount) + projectCount) % projectCount;
      if (wrapped !== safeIndex) {
        setDirection(nextIdx > safeIndex ? 1 : -1);
        setActiveIndex(wrapped);
      }

      if (!hasRunway) return;
      const el = runwayRef.current;
      if (!el) return;

      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      if (scrollable <= 0) return;
      const runwayTop = el.getBoundingClientRect().top + window.scrollY;
      const stopFraction = (wrapped + 0.5) / projectCount;
      const targetTop = runwayTop + stopFraction * scrollable;

      isManualJumpRef.current = true;
      if (manualJumpTimerRef.current !== null) {
        window.clearTimeout(manualJumpTimerRef.current);
      }
      scrollToY(targetTop);
      manualJumpTimerRef.current = window.setTimeout(() => {
        manualJumpTimerRef.current = null;
        isManualJumpRef.current = false;
        syncIndexFromProgress(scrollYProgress.get());
      }, 950);
    },
    [
      hasRunway,
      projectCount,
      safeIndex,
      scrollToY,
      scrollYProgress,
      syncIndexFromProgress,
    ]
  );

  const handleCategoryChange = (category: WorkCategory) => {
    if (category === activeCategory) return;
    setActiveCategory(category);
    setActiveIndex(0);
    setDirection(1);
    setOverviewOpen(false);

    const el = runwayRef.current;
    if (el && !reducedMotion) {
      const runwayTop = el.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > runwayTop + 20) {
        isManualJumpRef.current = true;
        if (manualJumpTimerRef.current !== null) {
          window.clearTimeout(manualJumpTimerRef.current);
        }
        scrollToY(runwayTop);
        manualJumpTimerRef.current = window.setTimeout(() => {
          manualJumpTimerRef.current = null;
          isManualJumpRef.current = false;
        }, 950);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "Escape" && overviewOpen) {
        setOverviewOpen(false);
        return;
      }
      if (overviewOpen || projectCount <= 1) return;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        jumpToProject(safeIndex + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        jumpToProject(safeIndex - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overviewOpen, projectCount, safeIndex, jumpToProject]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const target = event.target as Node | null;
    if (target && bottomBarRef.current?.contains(target)) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const target = event.target as Node | null;
    if (target && bottomBarRef.current?.contains(target)) {
      touchStartRef.current = null;
      return;
    }
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || overviewOpen || projectCount <= 1) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      jumpToProject(dx < 0 ? safeIndex + 1 : safeIndex - 1);
    }
  };

  const handleOpenProject = (project: WorkProject) => {
    onNavigate(`/works/${project.id}`);
  };

  const displayYear =
    activeProject.year && !activeProject.year.startsWith("[")
      ? activeProject.year
      : "2026";
  const countLabel = String(projectCount).padStart(2, "0");

  return (
    <section
      aria-labelledby="works-archive-heading"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[var(--a3-bg)] text-[var(--a3-ink)]"
    >
      <span role="status" aria-live="polite" className="sr-only">
        {activeProject.index} of {countLabel}: {activeProject.name},{" "}
        {activeProject.category}. Filter: {activeCategory}.
      </span>

      <div
        ref={runwayRef}
        style={runwayStyle}
        className={hasRunway ? "relative w-full" : "relative min-h-svh w-full"}
      >
        <div
          className={`${
            hasRunway ? "sticky top-0 h-svh" : "relative min-h-svh"
          } flex w-full flex-col justify-between overflow-hidden bg-[var(--a3-bg)] pt-[max(5.25rem,calc(env(safe-area-inset-top)+4.75rem))] lg:pt-[6.25rem]`}
        >
          <div className="relative z-10 flex w-full flex-1 items-center justify-center px-5 sm:px-8 lg:grid lg:grid-cols-[minmax(3rem,6vw)_minmax(0,1fr)_minmax(3rem,6vw)] lg:items-center lg:px-0">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reducedMotion ? 0.14 : 0.48,
                delay: reducedMotion ? 0 : 0.16,
                ease: EASE_EXHIBITION,
              }}
              className="hidden items-center justify-center lg:flex"
            >
              {projectCount > 1 ? (
                <button
                  type="button"
                  onClick={() => jumpToProject(safeIndex - 1)}
                  aria-label="Previous work"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-0 bg-transparent text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums transition-colors hover:text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                >
                  <span className="relative inline-flex h-5 w-6 items-center justify-center overflow-hidden">
                    <AnimatePresence
                      mode="wait"
                      initial={false}
                      custom={direction}
                    >
                      <motion.span
                        key={activeProject.index}
                        custom={direction}
                        variants={
                          reducedMotion
                            ? REDUCED_FADE_VARIANTS
                            : COUNTER_VARIANTS
                        }
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="inline-block"
                      >
                        {activeProject.index}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </button>
              ) : (
                <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums">
                  {activeProject.index}
                </span>
              )}
            </motion.div>

            <div className="mx-auto flex w-full max-w-[1320px] flex-col">
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { clipPath: "inset(5% 0% 0% 0%)", opacity: 0 }
                }
                animate={
                  reducedMotion
                    ? { opacity: 1 }
                    : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.16 : 0.68,
                  ease: EASE_EXHIBITION,
                }}
                className="relative h-[clamp(16rem,50svh,38rem)] w-full overflow-hidden bg-[var(--a3-subtle)] sm:h-[clamp(20rem,56svh,42rem)] lg:h-[clamp(24rem,62svh,45rem)]"
              >
                <AnimatePresence initial={false} custom={direction}>
                  <motion.div
                    key={activeProject.id}
                    custom={direction}
                    variants={
                      reducedMotion
                        ? REDUCED_FADE_VARIANTS
                        : PLATE_SLIDE_VARIANTS
                    }
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 will-change-transform"
                  >
                    <motion.div
                      initial={reducedMotion ? false : { scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{
                        duration: reducedMotion ? 0.15 : 0.72,
                        ease: EASE_EXHIBITION,
                      }}
                      className="size-full overflow-hidden"
                    >
                      <motion.div
                        style={
                          reducedMotion || !hasRunway
                            ? undefined
                            : { y: plateDriftY }
                        }
                        className="size-full scale-[1.03]"
                      >
                        <WorksExhibitionPlate
                          project={activeProject}
                          theme={theme}
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {hasRunway ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[1.5px] bg-[var(--a3-ink)]/10"
                  >
                    <motion.span
                      style={{ scaleX: smoothProgress }}
                      className="block size-full origin-left bg-[var(--a3-vermilion)]/85"
                    />
                  </div>
                ) : null}
              </motion.div>

              <div className="mt-4 grid grid-cols-1 items-baseline gap-1.5 sm:mt-5 sm:grid-cols-3 sm:gap-4">
                <div className="flex items-baseline justify-between sm:justify-start">
                  <div className="-my-[0.08em] overflow-hidden py-[0.08em]">
                    <AnimatePresence
                      mode="wait"
                      initial={false}
                      custom={direction}
                    >
                      <motion.h1
                        key={`title-${activeProject.id}`}
                        id="works-archive-heading"
                        custom={direction}
                        variants={
                          reducedMotion
                            ? REDUCED_FADE_VARIANTS
                            : TITLE_VARIANTS
                        }
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="m-0 text-balance font-display text-[clamp(1.75rem,3vw,2.6rem)] font-light leading-[1.04] tracking-[-0.03em] text-[var(--a3-ink)]"
                      >
                        <span className="sr-only">Selected Works — </span>
                        {activeProject.name}
                      </motion.h1>
                    </AnimatePresence>
                  </div>

                  <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums lg:hidden">
                    {activeProject.index} / {countLabel}
                  </span>
                </div>

                <div className="sm:justify-self-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={`meta-${activeProject.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.14 } }}
                      transition={{
                        duration: reducedMotion ? 0.14 : 0.28,
                        ease: EASE_EXHIBITION,
                      }}
                      className="m-0 text-xs tracking-[0.015em] text-[var(--a3-mute)] tabular-nums sm:text-[13px]"
                    >
                      {activeProject.category}, {displayYear}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="sm:justify-self-end">
                  <motion.button
                    type="button"
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    onClick={() => handleOpenProject(activeProject)}
                    className="group inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent px-0 text-xs font-normal text-[var(--a3-ink)] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--a3-ink)] sm:text-[13px]"
                  >
                    <span className="relative pb-1">
                      <span>View case study</span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--a3-ink)]/70 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-110"
                      />
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reducedMotion ? 0.14 : 0.48,
                delay: reducedMotion ? 0 : 0.16,
                ease: EASE_EXHIBITION,
              }}
              className="hidden items-center justify-center lg:flex"
            >
              {projectCount > 1 ? (
                <button
                  type="button"
                  onClick={() => jumpToProject(safeIndex + 1)}
                  aria-label="Next work"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-0 bg-transparent text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums transition-colors hover:text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                >
                  {countLabel}
                </button>
              ) : (
                <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums">
                  {countLabel}
                </span>
              )}
            </motion.div>
          </div>

          <motion.div
            ref={bottomBarRef}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0.14 : 0.48,
              delay: reducedMotion ? 0 : 0.22,
              ease: EASE_EXHIBITION,
            }}
            className="relative z-20 mx-auto w-full max-w-[1680px] px-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-2 sm:px-8 md:pb-5 lg:px-[5vw]"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <LayoutGroup id="works-exhibition-index">
                <nav
                  aria-label="Project index"
                  className="a3-no-scrollbar flex items-center gap-3 overflow-x-auto sm:gap-5"
                >
                  {filteredProjects.map((project, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        aria-current={isActive ? "step" : undefined}
                        aria-label={`${project.index} ${project.name}`}
                        onClick={() => {
                          jumpToProject(idx);
                          setOverviewOpen(false);
                        }}
                        className="group relative inline-flex min-h-11 shrink-0 cursor-pointer items-center border-0 bg-transparent px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                      >
                        <span
                          className={`relative pb-1.5 text-[11px] tracking-[0.04em] tabular-nums transition-colors duration-200 ${
                            isActive
                              ? "font-medium text-[var(--a3-ink)]"
                              : "text-[var(--a3-mute)] group-hover:text-[var(--a3-ink)]"
                          }`}
                        >
                          {project.index}
                          {isActive ? (
                            <motion.span
                              layoutId="works-index-vermilion"
                              aria-hidden="true"
                              transition={
                                reducedMotion
                                  ? { duration: 0.14 }
                                  : {
                                      type: "spring",
                                      visualDuration: 0.36,
                                      bounce: 0,
                                    }
                              }
                              className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--a3-vermilion)]"
                            />
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </LayoutGroup>

              <div className="a3-no-scrollbar flex items-center gap-3 overflow-x-auto sm:gap-4">
                <LayoutGroup id="works-category-filter">
                  <div
                    role="group"
                    aria-label="Filter projects by category"
                    className="flex shrink-0 items-center gap-3 sm:gap-4"
                  >
                    {WORK_CATEGORIES.map((category) => {
                      const isSelected = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleCategoryChange(category)}
                          className={`relative inline-flex min-h-11 shrink-0 cursor-pointer items-center border-0 bg-transparent px-0.5 text-[11px] tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)] sm:text-xs ${
                            isSelected
                              ? "font-medium text-[var(--a3-ink)]"
                              : "text-[var(--a3-mute)] hover:text-[var(--a3-ink)]"
                          }`}
                        >
                          <span className="relative pb-1">
                            {SHORT_CATEGORY_LABEL[category]}
                            {isSelected ? (
                              <motion.span
                                layoutId="works-category-underline"
                                aria-hidden="true"
                                transition={
                                  reducedMotion
                                    ? { duration: 0.14 }
                                    : {
                                        type: "spring",
                                        visualDuration: 0.32,
                                        bounce: 0,
                                      }
                                }
                                className="absolute inset-x-0 bottom-0 h-px bg-[var(--a3-ink)]"
                              />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>

                <span
                  aria-hidden="true"
                  className="h-3.5 w-px shrink-0 bg-[var(--a3-line)]"
                />

                <button
                  type="button"
                  onClick={() => setOverviewOpen((prev) => !prev)}
                  aria-expanded={overviewOpen}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-0.5 text-[11px] tracking-[0.02em] text-[var(--a3-soft)] transition-colors hover:text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)] sm:text-xs"
                >
                  {overviewOpen ? (
                    <X aria-hidden="true" className="size-3.5" />
                  ) : (
                    <LayoutGrid aria-hidden="true" className="size-3.5" />
                  )}
                  <span>{overviewOpen ? "Close" : "Overview"}</span>
                </button>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {overviewOpen ? (
              <motion.div
                key="works-overview-sheet"
                role="dialog"
                aria-modal="true"
                aria-label="All projects overview"
                data-lenis-prevent
                initial={
                  reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                transition={{
                  duration: reducedMotion ? 0.12 : 0.3,
                  ease: EASE_EXHIBITION,
                }}
                className="absolute inset-0 z-40 overflow-y-auto bg-[var(--a3-bg)]/96 px-5 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-[max(5.5rem,calc(env(safe-area-inset-top)+5rem))] backdrop-blur-md sm:px-8 md:pb-12 lg:px-[5vw]"
              >
                <div className="mx-auto mb-6 flex max-w-[1680px] items-center justify-between border-b border-[var(--a3-line)] pb-4">
                  <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums">
                    All Projects · {countLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOverviewOpen(false)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 border-0 bg-transparent px-1 text-xs font-medium text-[var(--a3-ink)] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                  >
                    <X aria-hidden="true" className="size-4" />
                    <span>Close</span>
                  </button>
                </div>

                <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project, idx) => {
                    const isCurrent = idx === safeIndex;
                    return (
                      <motion.div
                        key={project.id}
                        initial={
                          reducedMotion ? false : { opacity: 0, y: 14 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reducedMotion ? 0.12 : 0.4,
                          delay: reducedMotion
                            ? 0
                            : Math.min(idx, 8) * 0.035,
                          ease: EASE_EXHIBITION,
                        }}
                        className="group flex flex-col gap-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            jumpToProject(idx);
                            setOverviewOpen(false);
                          }}
                          className={`relative aspect-[16/10] w-full cursor-pointer overflow-hidden border bg-[var(--a3-subtle)] p-0 transition-opacity hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)] ${
                            isCurrent
                              ? "border-[var(--a3-vermilion)]"
                              : "border-[var(--a3-line)]"
                          }`}
                        >
                          <WorkPreviewVisual project={project} />
                        </button>

                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              jumpToProject(idx);
                              setOverviewOpen(false);
                            }}
                            className="inline-flex min-h-11 cursor-pointer items-baseline gap-2.5 border-0 bg-transparent p-0 text-left text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                          >
                            <span
                              className={`text-xs tabular-nums ${
                                isCurrent
                                  ? "text-[var(--a3-vermilion)]"
                                  : "text-[var(--a3-mute)]"
                              }`}
                            >
                              {project.index}
                            </span>
                            <span className="font-display text-base font-light tracking-[-0.02em]">
                              {project.name}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenProject(project)}
                            className="inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent px-0 text-xs text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                          >
                            <span className="border-b border-current/40 pb-0.5">
                              View
                            </span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
