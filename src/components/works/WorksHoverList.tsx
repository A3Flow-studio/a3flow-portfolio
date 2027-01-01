import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  type FocusEvent,
  type PointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { WorkProject } from "../../data/a3flowContent";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";
import { WorkPreviewVisual } from "./WorkPreviewVisual";

interface WorksHoverListProps {
  projects: readonly WorkProject[];
  onSelect?: (project: WorkProject) => void;
}

const CALM_WORKS_EASE = [0.16, 1, 0.3, 1] as const;
const PREVIEW_W = 360;
const PREVIEW_H = 244;
const VIEWPORT_MARGIN = 18;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getClampedPreviewOrigin(x: number, y: number) {
  const maxX = Math.max(
    VIEWPORT_MARGIN,
    window.innerWidth - PREVIEW_W - VIEWPORT_MARGIN
  );
  const maxY = Math.max(
    VIEWPORT_MARGIN,
    window.innerHeight - PREVIEW_H - VIEWPORT_MARGIN
  );
  return {
    x: clamp(x - PREVIEW_W * 0.5, VIEWPORT_MARGIN, maxX),
    y: clamp(y - PREVIEW_H * 0.5, VIEWPORT_MARGIN, maxY),
  };
}

function formatYear(year?: string): string | null {
  if (!year || year.startsWith("[")) return null;
  return year;
}

/**
 * Interactive hairline editorial index paired with a spring-gliding Warm Stone
 * row slab, Klein Cobalt hairline sweeps, and an optical-shutter cursor-following
 * vertical film-reel preview viewfinder.
 */
export function WorksHoverList({ projects, onSelect }: WorksHoverListProps) {
  const isFineHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useReducedMotion();
  const useFloatingReel = isFineHover && isDesktop;
  const listGroupId = useId();

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number>(0);
  const activeIndexRef = useRef<number | null>(null);
  const focusedIndexRef = useRef<number | null>(null);
  const lastActiveIndexRef = useRef(0);
  const lastPointerXRef = useRef<number | null>(null);
  const pointerClientRef = useRef<{ x: number; y: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const tiltResetTimerRef = useRef<number | null>(null);

  const listInView = useInView(listRef, { once: true, amount: 0.12 });
  const mobileInView = useInView(mobileRef, { once: true, amount: 0.08 });
  const showList = listInView || reducedMotion;
  const showMobile = mobileInView || reducedMotion;

  activeIndexRef.current = activeIndex;
  if (activeIndex !== null) {
    lastActiveIndexRef.current = activeIndex;
  }

  const rawX = useMotionValue(-420);
  const rawY = useMotionValue(-420);
  const rawTilt = useMotionValue(0);

  const frameX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.55 });
  const frameY = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.55 });
  const frameTilt = useSpring(rawTilt, {
    stiffness: 240,
    damping: 26,
    mass: 0.4,
  });

  const jumpPreviewTo = (x: number, y: number) => {
    rawX.jump(x);
    rawY.jump(y);
    frameX.jump(x);
    frameY.jump(y);
    rawTilt.jump(0);
    frameTilt.jump(0);
  };

  useEffect(() => {
    if (!useFloatingReel) {
      setActiveIndex(null);
      return;
    }

    const onScroll = () => {
      if (focusedIndexRef.current !== null) return;

      const pointer = pointerClientRef.current;
      const listEl = listRef.current;

      if (pointer && listEl) {
        const rect = listEl.getBoundingClientRect();
        const stillInside =
          pointer.x >= rect.left &&
          pointer.x <= rect.right &&
          pointer.y >= rect.top &&
          pointer.y <= rect.bottom;
        if (stillInside) return;
      }

      setActiveIndex(null);
      rawTilt.set(0);
      lastPointerXRef.current = null;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (tiltResetTimerRef.current !== null) {
        window.clearTimeout(tiltResetTimerRef.current);
      }
    };
  }, [useFloatingReel, rawTilt]);

  const handleContainerPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    pointerClientRef.current = { x: event.clientX, y: event.clientY };
    if (!useFloatingReel || reducedMotion) return;

    const { x, y } = getClampedPreviewOrigin(event.clientX, event.clientY);
    if (activeIndexRef.current === null) {
      jumpPreviewTo(x, y);
    } else {
      rawX.set(x);
      rawY.set(y);
    }

    if (lastPointerXRef.current !== null) {
      const dx = event.clientX - lastPointerXRef.current;
      rawTilt.set(clamp(dx * 0.14, -2.8, 2.8));
      if (tiltResetTimerRef.current !== null) {
        window.clearTimeout(tiltResetTimerRef.current);
      }
      tiltResetTimerRef.current = window.setTimeout(() => {
        rawTilt.set(0);
      }, 90);
    }
    lastPointerXRef.current = event.clientX;
  };

  const handleContainerPointerLeave = () => {
    pointerClientRef.current = null;
    setActiveIndex(null);
    rawTilt.set(0);
    lastPointerXRef.current = null;
  };

  const activateRowAtPointer = (
    index: number,
    clientX: number,
    clientY: number
  ) => {
    pointerClientRef.current = { x: clientX, y: clientY };
    if (!useFloatingReel) return;
    if (activeIndexRef.current === null) {
      const { x, y } = getClampedPreviewOrigin(clientX, clientY);
      jumpPreviewTo(x, y);
    }
    if (activeIndexRef.current !== index) {
      setActiveIndex(index);
    }
  };

  const handleRowFocus = (
    index: number,
    event: FocusEvent<HTMLElement>
  ) => {
    focusedIndexRef.current = index;
    setActiveIndex(index);
    if (!useFloatingReel) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const { x, y } = getClampedPreviewOrigin(
      rect.left + rect.width * 0.64,
      rect.top + rect.height * 0.5
    );
    if (activeIndexRef.current === null) {
      jumpPreviewTo(x, y);
    } else {
      rawX.set(x);
      rawY.set(y);
      rawTilt.set(0);
    }
  };

  const handleRowBlur = (index: number) => {
    if (focusedIndexRef.current === index) {
      focusedIndexRef.current = null;
    }
    const pointer = pointerClientRef.current;
    const listEl = listRef.current;
    if (pointer && listEl) {
      const rect = listEl.getBoundingClientRect();
      const stillInside =
        pointer.x >= rect.left &&
        pointer.x <= rect.right &&
        pointer.y >= rect.top &&
        pointer.y <= rect.bottom;
      if (stillInside) return;
    }
    setActiveIndex(null);
  };

  const rawReelIndex = activeIndex ?? lastActiveIndexRef.current;
  const safeReelIndex = Math.min(
    Math.max(0, rawReelIndex),
    Math.max(0, projects.length - 1)
  );
  const activeProject = projects[safeReelIndex];
  const totalLabel = String(projects.length).padStart(2, "0");
  const isPreviewOpen = useFloatingReel && activeIndex !== null;

  return (
    <>
      {useFloatingReel ? (
        <div
          ref={listRef}
          onPointerMove={handleContainerPointerMove}
          onPointerLeave={handleContainerPointerLeave}
          className="relative"
        >
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={showList ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.72, ease: CALM_WORKS_EASE }}
            className="h-px w-full origin-left bg-[var(--a3-line)]"
          />

          <LayoutGroup id={listGroupId}>
            <ul className="m-0 list-none p-0">
              {projects.map((project, idx) => {
                const isActive = activeIndex === idx;
                const isDimmed = activeIndex !== null && !isActive;
                const displayYear = formatYear(project.year);
                const rowClasses = `group relative isolate flex w-full items-center justify-between gap-6 border-0 bg-transparent px-2 py-9 text-left transition-opacity duration-300 focus-visible:outline-offset-[-2px] lg:px-4 lg:py-11 ${
                  onSelect ? "cursor-pointer" : "cursor-default"
                }`;

                const rowContent = (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId={`${listGroupId}-slab`}
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                        className="pointer-events-none absolute inset-0 -z-10 bg-[var(--a3-floor-wing)]/75"
                      />
                    ) : null}

                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        scaleX: isActive ? 1 : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ duration: 0.42, ease: CALM_WORKS_EASE }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[1.5px] origin-left bg-[var(--a3-cobalt)]"
                    />

                    <span
                      className={`relative z-10 flex items-baseline gap-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:gap-6 ${
                        isActive
                          ? "-translate-y-2.5 translate-x-2.5"
                          : "translate-x-0 translate-y-0"
                      }`}
                    >
                      <span className="overflow-hidden py-0.5">
                        <motion.span
                          initial={reducedMotion ? false : { y: "115%" }}
                          animate={showList ? { y: "0%" } : { y: "115%" }}
                          transition={{
                            duration: 0.58,
                            delay: idx * 0.06,
                            ease: CALM_WORKS_EASE,
                          }}
                          className={`block text-xs font-normal tracking-[0.02em] tabular-nums transition-colors duration-300 ${
                            isActive
                              ? "text-[var(--a3-cobalt-ink)]"
                              : "text-[var(--a3-mute)]"
                          }`}
                        >
                          {project.index}
                        </motion.span>
                      </span>

                      <span className="relative block">
                        <span className="block overflow-hidden py-[0.08em] -my-[0.08em]">
                          <motion.span
                            initial={reducedMotion ? false : { y: "112%" }}
                            animate={showList ? { y: "0%" } : { y: "112%" }}
                            transition={{
                              duration: 0.72,
                              delay: idx * 0.07,
                              ease: CALM_WORKS_EASE,
                            }}
                            className="block font-display text-[clamp(1.65rem,3.3vw,2.85rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--a3-ink)]"
                          >
                            {project.name}
                          </motion.span>
                        </span>
                        <span
                          className={`pointer-events-none absolute left-0 top-full mt-1 block w-[min(28rem,40vw)] line-clamp-2 text-[0.8125rem] font-normal leading-[1.45] text-[var(--a3-soft)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-0"
                          }`}
                        >
                          {project.shortDescription}
                        </span>
                      </span>
                    </span>

                    <span
                      className={`relative z-10 flex shrink-0 items-center gap-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:gap-6 ${
                        isActive ? "-translate-x-2" : "translate-x-0"
                      }`}
                    >
                      <span className="text-sm font-normal text-[var(--a3-soft)]">
                        {project.category}
                      </span>
                      {displayYear ? (
                        <span className="hidden text-xs text-[var(--a3-mute)] tabular-nums lg:inline">
                          {displayYear}
                        </span>
                      ) : null}
                      {onSelect ? (
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            scale: isActive ? 1 : 0.6,
                            opacity: isActive ? 1 : 0,
                            x: isActive ? 0 : 8,
                          }}
                          transition={{
                            duration: 0.34,
                            ease: CALM_WORKS_EASE,
                          }}
                          className="inline-flex size-8 items-center justify-center rounded-full bg-[var(--a3-cobalt)] text-[var(--a3-cobalt-on)]"
                        >
                          <ArrowUpRight className="size-4" />
                        </motion.span>
                      ) : null}
                    </span>
                  </>
                );

                return (
                  <li key={project.id} className="relative">
                    {onSelect ? (
                      <button
                        type="button"
                        onPointerEnter={(event) =>
                          activateRowAtPointer(
                            idx,
                            event.clientX,
                            event.clientY
                          )
                        }
                        onPointerMove={(event) =>
                          activateRowAtPointer(
                            idx,
                            event.clientX,
                            event.clientY
                          )
                        }
                        onFocus={(event) => handleRowFocus(idx, event)}
                        onBlur={() => handleRowBlur(idx)}
                        onClick={() => onSelect(project)}
                        style={{ opacity: isDimmed ? 0.32 : 1 }}
                        className={rowClasses}
                      >
                        {rowContent}
                      </button>
                    ) : (
                      <div
                        tabIndex={0}
                        onPointerEnter={(event) =>
                          activateRowAtPointer(
                            idx,
                            event.clientX,
                            event.clientY
                          )
                        }
                        onPointerMove={(event) =>
                          activateRowAtPointer(
                            idx,
                            event.clientX,
                            event.clientY
                          )
                        }
                        onFocus={(event) => handleRowFocus(idx, event)}
                        onBlur={() => handleRowBlur(idx)}
                        style={{ opacity: isDimmed ? 0.32 : 1 }}
                        className={rowClasses}
                      >
                        {rowContent}
                      </div>
                    )}

                    <motion.div
                      aria-hidden="true"
                      initial={reducedMotion ? false : { scaleX: 0 }}
                      animate={showList ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{
                        duration: 0.72,
                        delay: idx * 0.06,
                        ease: CALM_WORKS_EASE,
                      }}
                      className="h-px w-full origin-left bg-[var(--a3-line)]"
                    />
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </div>
      ) : null}

      {useFloatingReel ? (
        <motion.div
          aria-hidden="true"
          style={{
            width: PREVIEW_W,
            height: PREVIEW_H,
            x: reducedMotion ? rawX : frameX,
            y: reducedMotion ? rawY : frameY,
            rotate: reducedMotion ? 0 : frameTilt,
          }}
          initial={false}
          animate={{
            opacity: isPreviewOpen ? 1 : 0,
            scale: isPreviewOpen ? 1 : 0.88,
            clipPath: isPreviewOpen
              ? "inset(0% 0% 0% 0% round 16px)"
              : "inset(10% 0% 10% 0% round 16px)",
          }}
          transition={{
            duration: reducedMotion ? 0.14 : 0.34,
            ease: CALM_WORKS_EASE,
          }}
          className="pointer-events-none fixed left-0 top-0 z-[65] overflow-hidden rounded-2xl border border-[var(--a3-line-strong)] bg-[var(--a3-surface)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.42)]"
        >
          <motion.div
            initial={false}
            animate={{ y: `${-safeReelIndex * 100}%` }}
            transition={{
              duration: reducedMotion ? 0 : 0.58,
              ease: CALM_WORKS_EASE,
            }}
            className="size-full"
          >
            {projects.map((project, idx) => (
              <div key={project.id} className="size-full shrink-0 overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{
                    scale: safeReelIndex === idx || reducedMotion ? 1 : 1.08,
                  }}
                  transition={{ duration: 0.65, ease: CALM_WORKS_EASE }}
                  className="size-full"
                >
                  <WorkPreviewVisual project={project} />
                </motion.div>
              </div>
            ))}
          </motion.div>

          {activeProject ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-3">
              <span className="rounded-full bg-[var(--a3-footer-bg)]/82 px-2.5 py-1 text-[11px] font-medium text-[var(--a3-footer-ink)] backdrop-blur-sm tabular-nums">
                {activeProject.index} / {totalLabel}
              </span>
              {onSelect ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--a3-cobalt)] px-2.5 py-1 text-[11px] font-medium text-[var(--a3-cobalt-on)]">
                  <span>View</span>
                  <ArrowUpRight className="size-3" />
                </span>
              ) : null}
            </div>
          ) : null}
        </motion.div>
      ) : null}

      {!useFloatingReel ? (
        <div
          ref={mobileRef}
          className="flex flex-col divide-y divide-[var(--a3-line)] border-b border-[var(--a3-line)]"
        >
          {projects.map((project, idx) => {
            const isExpanded = expandedIndex === idx;
            const panelId = `${listGroupId}-mobile-panel-${project.id}`;

            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={
                  showMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.22),
                  ease: CALM_WORKS_EASE,
                }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => {
                    if (isExpanded && onSelect) {
                      onSelect(project);
                    } else {
                      setExpandedIndex(idx);
                    }
                  }}
                  className="flex min-h-[58px] w-full cursor-pointer items-baseline justify-between gap-4 border-0 bg-transparent py-4 text-left transition-colors focus-visible:outline-offset-[-2px]"
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span className="w-6 shrink-0 text-xs font-normal tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
                      {project.index}
                    </span>
                    <span
                      className={`truncate font-display text-[1.45rem] leading-[1.15] tracking-[-0.025em] transition-colors ${
                        isExpanded
                          ? "font-medium text-[var(--a3-ink)]"
                          : "font-normal text-[var(--a3-mute)]"
                      }`}
                    >
                      {project.name}
                    </span>
                  </span>

                  <span className="shrink-0 text-xs text-[var(--a3-mute)]">
                    {project.category}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded ? (
                    <motion.div
                      id={panelId}
                      key={panelId}
                      initial={
                        reducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        reducedMotion
                          ? { opacity: 0, height: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: reducedMotion ? 0 : 0.36,
                        ease: CALM_WORKS_EASE,
                      }}
                      className="overflow-hidden"
                    >
                      {onSelect ? (
                        <button
                          type="button"
                          aria-label={`Open ${project.name}`}
                          onClick={() => onSelect(project)}
                          className="group mb-5 block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[var(--a3-line)] bg-[var(--a3-subtle)] p-0 text-left"
                        >
                          <WorkPreviewVisual project={project} />
                        </button>
                      ) : (
                        <div className="mb-5 block aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--a3-line)] bg-[var(--a3-subtle)]">
                          <WorkPreviewVisual project={project} />
                        </div>
                      )}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      ) : null}
    </>
  );
}
