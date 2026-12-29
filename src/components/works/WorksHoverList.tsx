import { motion, useMotionValue, useSpring } from "motion/react";
import {
  type FocusEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import type { WorkProject } from "../../data/a3flowContent";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";
import { STUDIO_EASE } from "../ui/MotionPrimitives";
import { WorkPreviewVisual } from "./WorkPreviewVisual";

interface WorksHoverListProps {
  projects: readonly WorkProject[];
  onSelect?: (project: WorkProject) => void;
}

const PREVIEW_W = 340;
const PREVIEW_H = 232;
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
 * Option 01 — Cursor-Following Hover Reel:
 * Minimalist hairline editorial index list paired with a spring-physics
 * floating preview frame containing a vertical film-reel slide of every
 * project's UI preview.
 */
export function WorksHoverList({ projects, onSelect }: WorksHoverListProps) {
  const isFineHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useReducedMotion();
  const useFloatingReel = isFineHover && isDesktop;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const focusedIndexRef = useRef<number | null>(null);
  const lastActiveIndexRef = useRef(0);
  const lastPointerXRef = useRef<number | null>(null);
  const pointerClientRef = useRef<{ x: number; y: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tiltResetTimerRef = useRef<number | null>(null);

  activeIndexRef.current = activeIndex;
  if (activeIndex !== null) {
    lastActiveIndexRef.current = activeIndex;
  }

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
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

      /* Keep preview alive if Lenis scroll tail settles while pointer rests on list */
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

  const reelIndex = activeIndex ?? lastActiveIndexRef.current;
  const isPreviewOpen = useFloatingReel && activeIndex !== null;

  return (
    <>
      {/* Desktop Hairline Index List (Option 01 — fine pointer only) */}
      {useFloatingReel ? (
        <div
          ref={listRef}
          onPointerMove={handleContainerPointerMove}
          onPointerLeave={handleContainerPointerLeave}
          className="border-t border-[var(--a3-line)]"
        >
        <ul className="m-0 list-none p-0">
          {projects.map((project, idx) => {
            const isActive = activeIndex === idx;
            const isDimmed = activeIndex !== null && !isActive;
            const displayYear = formatYear(project.year);
            const rowClasses = `group relative flex w-full items-center justify-between gap-6 border-0 px-2 py-9 text-left transition-[opacity,background-color] duration-300 focus-visible:outline-offset-[-2px] lg:px-4 lg:py-11 ${
              onSelect ? "cursor-pointer" : "cursor-default"
            } ${isActive ? "bg-[var(--a3-subtle)]/55" : "bg-transparent"}`;

            const rowContent = (
              <>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top bg-[var(--a3-cobalt)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <span
                  className={`flex items-baseline gap-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:gap-6 ${
                    isActive
                      ? "translate-x-3 -translate-y-2.5"
                      : "translate-x-0 translate-y-0"
                  }`}
                >
                  <span
                    className={`text-xs font-normal tracking-[0.02em] tabular-nums transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-cobalt-ink)]"
                        : "text-[var(--a3-mute)]"
                    }`}
                  >
                    {project.index}
                  </span>
                  <span className="relative block">
                    <span className="block font-display text-[clamp(1.65rem,3.3vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--a3-ink)]">
                      {project.name}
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
                  className={`flex shrink-0 items-center gap-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "-translate-x-3" : "translate-x-0"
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
                </span>
              </>
            );

            return (
              <li
                key={project.id}
                className="border-b border-[var(--a3-line)]"
              >
                {onSelect ? (
                  <button
                    type="button"
                    onPointerEnter={(event) =>
                      activateRowAtPointer(idx, event.clientX, event.clientY)
                    }
                    onPointerMove={(event) =>
                      activateRowAtPointer(idx, event.clientX, event.clientY)
                    }
                    onFocus={(event) => handleRowFocus(idx, event)}
                    onBlur={() => handleRowBlur(idx)}
                    onClick={() => onSelect(project)}
                    style={{ opacity: isDimmed ? 0.3 : 1 }}
                    className={rowClasses}
                  >
                    {rowContent}
                  </button>
                ) : (
                  <div
                    tabIndex={0}
                    onPointerEnter={(event) =>
                      activateRowAtPointer(idx, event.clientX, event.clientY)
                    }
                    onPointerMove={(event) =>
                      activateRowAtPointer(idx, event.clientX, event.clientY)
                    }
                    onFocus={(event) => handleRowFocus(idx, event)}
                    onBlur={() => handleRowBlur(idx)}
                    style={{ opacity: isDimmed ? 0.3 : 1 }}
                    className={rowClasses}
                  >
                    {rowContent}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        </div>
      ) : null}

      {/* Floating Cursor-Following Vertical Film-Reel Preview (Desktop fine-pointer) */}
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
            scale: isPreviewOpen ? 1 : 0.84,
          }}
          transition={{
            duration: reducedMotion ? 0.16 : 0.28,
            ease: STUDIO_EASE,
          }}
          className="pointer-events-none fixed left-0 top-0 z-[65] overflow-hidden rounded-2xl border border-[var(--a3-line-strong)] bg-[var(--a3-surface)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.42)]"
        >
          <motion.div
            initial={false}
            animate={{ y: `${-reelIndex * 100}%` }}
            transition={{
              duration: reducedMotion ? 0 : 0.52,
              ease: STUDIO_EASE,
            }}
            className="size-full"
          >
            {projects.map((project) => (
              <div key={project.id} className="size-full shrink-0">
                <WorkPreviewVisual project={project} />
              </div>
            ))}
          </motion.div>
        </motion.div>
      ) : null}

      {/* Mobile & Coarse-Pointer Inline Preview Stack (zero hover required) */}
      {!useFloatingReel ? (
        <div className="flex flex-col gap-10">
          {projects.map((project) => {
            const displayYear = formatYear(project.year);
            const metaLabel = displayYear
              ? `${project.index} · ${project.category} · ${displayYear}`
              : `${project.index} · ${project.category}`;

            return (
              <article key={project.id} className="flex flex-col gap-3.5">
                {onSelect ? (
                  <button
                    type="button"
                    aria-label={`Open ${project.name}`}
                    onClick={() => onSelect(project)}
                    className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--a3-line)] bg-[var(--a3-subtle)] p-0 text-left"
                  >
                    <WorkPreviewVisual project={project} />
                  </button>
                ) : (
                  <div className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--a3-line)] bg-[var(--a3-subtle)]">
                    <WorkPreviewVisual project={project} />
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  {onSelect ? (
                    <button
                      type="button"
                      onClick={() => onSelect(project)}
                      className="cursor-pointer border-0 bg-transparent p-0 text-left font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)]"
                    >
                      {project.name}
                    </button>
                  ) : (
                    <h3 className="m-0 font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)]">
                      {project.name}
                    </h3>
                  )}
                  <span className="text-xs text-[var(--a3-mute)]">
                    {metaLabel}
                  </span>
                  <p className="m-0 line-clamp-2 text-xs leading-[1.55] text-[var(--a3-soft)]">
                    {project.shortDescription}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}
    </>
  );
}
