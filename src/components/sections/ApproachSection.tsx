import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { APPROACH_CONTENT } from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import {
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../ui/MotionPrimitives";

const RESTING_HEIGHTS = ["50%", "66.666%", "83.333%", "100%"] as const;

const STAGE_ACCENTS = [
  {
    bar: "bg-[var(--a3-vermilion)]",
    dot: "bg-[var(--a3-vermilion)]",
    activeIndex: "text-[var(--a3-vermilion-on-dark)]",
  },
  {
    bar: "bg-[var(--a3-cobalt)]",
    dot: "bg-[var(--a3-cobalt)]",
    activeIndex: "text-[var(--a3-cobalt-on-dark)]",
  },
  {
    bar: "bg-[var(--a3-cobalt)]",
    dot: "bg-[var(--a3-cobalt)]",
    activeIndex: "text-[var(--a3-cobalt-on-dark)]",
  },
  {
    bar: "bg-[var(--a3-lime)]",
    dot: "bg-[var(--a3-lime)]",
    activeIndex: "text-[var(--a3-lime)]",
  },
] as const;

export function ApproachSection() {
  const reducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lastPhotoIndex, setLastPhotoIndex] = useState(0);
  const [prevPhotoIndex, setPrevPhotoIndex] = useState(0);
  const [wipeDirection, setWipeDirection] = useState<"left" | "right">("right");
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number | null>(
    null
  );

  useEffect(() => {
    APPROACH_CONTENT.stages.forEach((stage) => {
      const img = new Image();
      img.src = stage.image;
    });
  }, []);

  const activateStage = (idx: number) => {
    if (hoveredIndex !== null && hoveredIndex !== idx) {
      setPrevPhotoIndex(hoveredIndex);
      setWipeDirection(idx > hoveredIndex ? "right" : "left");
    } else if (hoveredIndex === null) {
      setPrevPhotoIndex(idx);
    }
    setHoveredIndex(idx);
    setLastPhotoIndex(idx);
  };

  const isExpanded = hoveredIndex !== null;
  const activePhotoStage = APPROACH_CONTENT.stages[lastPhotoIndex];
  const prevPhotoStage = APPROACH_CONTENT.stages[prevPhotoIndex];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-[var(--a3-bg)] pt-24 lg:pt-32"
    >
      {/* Top Header Row */}
      <div className="px-[5vw]">
        <HairlineDraw />
        <div className="flex flex-col items-start justify-between gap-6 pb-12 pt-10 md:flex-row md:items-baseline md:pb-8 lg:pb-10">
          <h2
            id="approach-heading"
            className="m-0 font-display text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[0.95] tracking-[-0.035em] text-[var(--a3-ink)]"
          >
            <MaskedLineReveal>
              <span className="font-normal">How We</span>{" "}
              <span className="text-[var(--a3-mute)]">Work</span>
            </MaskedLineReveal>
          </h2>

          <p className="m-0 max-w-sm text-[0.9375rem] leading-[1.55] text-[var(--a3-soft)] md:text-right">
            {APPROACH_CONTENT.description}
          </p>
        </div>
      </div>

      {/* Desktop Fixed-Height Morphing Stage: Staircase at rest -> Studio Photo Band + Equal Ledger on hover */}
      <div
        onMouseLeave={() => setHoveredIndex(null)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setHoveredIndex(null);
          }
        }}
        className="relative hidden h-[540px] w-full overflow-hidden border-b border-[var(--a3-line)] md:block lg:h-[640px]"
      >
        {/* Layer A: Upper 50% Studio Photo Band (unveils cleanly on hover) */}
        <motion.div
          aria-hidden={!isExpanded || undefined}
          initial={false}
          animate={{
            opacity: isExpanded ? 1 : 0,
            clipPath: isExpanded
              ? "inset(0% 0% 0% 0%)"
              : "inset(0% 0% 100% 0%)",
          }}
          transition={{
            duration: reducedMotion ? 0.01 : 0.45,
            ease: STUDIO_EASE,
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-10 grid h-1/2 grid-cols-4 border-t border-[var(--a3-line)]"
        >
          {/* Left 25% Dynamic Stage Explanation */}
          <div className="col-span-1 flex flex-col justify-between border-r border-[var(--a3-line)] bg-[var(--a3-bg)] p-7 lg:p-10">
            <div className="flex items-center justify-between gap-2 text-[0.6875rem] text-[var(--a3-mute)]">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full transition-colors duration-300 ${STAGE_ACCENTS[lastPhotoIndex].dot}`}
                />
                <span>{activePhotoStage.title}</span>
              </span>
              <span className="tabular-nums">{activePhotoStage.index} / 04</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePhotoStage.index}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.28,
                  ease: STUDIO_EASE,
                }}
                className="flex flex-col gap-3"
              >
                <p className="m-0 font-display text-[clamp(0.95rem,1.2vw,1.125rem)] font-normal leading-[1.48] tracking-[-0.015em] text-[var(--a3-ink)]">
                  {activePhotoStage.description}
                </p>
                <span className="text-xs text-[var(--a3-mute)]">
                  {activePhotoStage.microcopy}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 75% Full-Bleed Leica Documentary Studio Frame */}
          <div className="relative col-span-3 overflow-hidden bg-[#141417]">
            <img
              src={prevPhotoStage.image}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute inset-0 size-full object-cover object-[50%_28%]"
            />

            <motion.div
              key={activePhotoStage.index}
              initial={{
                clipPath:
                  prevPhotoIndex === lastPhotoIndex || reducedMotion
                    ? "inset(0% 0% 0% 0%)"
                    : wipeDirection === "right"
                      ? "inset(0% 0% 0% 100%)"
                      : "inset(0% 100% 0% 0%)",
              }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{
                duration: reducedMotion ? 0.01 : 0.52,
                ease: STUDIO_EASE,
              }}
              className="absolute inset-0 overflow-hidden"
            >
              <motion.img
                src={activePhotoStage.image}
                alt={activePhotoStage.imageAlt}
                draggable={false}
                initial={{
                  scale:
                    prevPhotoIndex === lastPhotoIndex || reducedMotion
                      ? 1
                      : 1.05,
                }}
                animate={{ scale: 1 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.65,
                  ease: STUDIO_EASE,
                }}
                className="size-full object-cover object-[50%_28%]"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Layer B: 4-Column Ascending Staircase morphing into Equal 50% Bottom Ledger */}
        <div className="relative z-20 grid h-full w-full grid-cols-4 items-end">
          {APPROACH_CONTENT.stages.map((stage, idx) => {
            const isActive = hoveredIndex === idx;
            return (
              <motion.article
                key={stage.index}
                tabIndex={0}
                initial={false}
                animate={{
                  height: isExpanded ? "50%" : RESTING_HEIGHTS[idx],
                }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.45,
                  ease: STUDIO_EASE,
                }}
                onMouseEnter={() => activateStage(idx)}
                onFocus={() => activateStage(idx)}
                className={`relative flex cursor-default flex-col overflow-hidden border-t transition-colors duration-300 focus-visible:outline-offset-[-3px] ${
                  isExpanded
                    ? "border-[var(--a3-line)]"
                    : "border-[var(--a3-ink)]/75"
                } ${idx < 3 ? "border-r border-[var(--a3-line)]" : ""}`}
              >
                {/* Rising Obsidian Fill Curtain (active strictly on hover/focus) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 origin-bottom bg-[var(--a3-ink)] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${STAGE_ACCENTS[idx].bar} ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                {/* Column Typography & Baseline-Aligned Deliverable */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-7 lg:p-10">
                  <div className="flex flex-col">
                    <span
                      className={`text-xs tracking-[0.04em] tabular-nums transition-colors duration-300 ${
                        isActive
                          ? STAGE_ACCENTS[idx].activeIndex
                          : "text-[var(--a3-mute)]"
                      }`}
                    >
                      {stage.index}
                    </span>
                    <h3
                      className={`m-0 mt-5 font-display text-[clamp(1.65rem,2.3vw,2.25rem)] font-normal leading-[1.06] tracking-[-0.025em] transition-colors duration-300 lg:mt-6 ${
                        isActive
                          ? "text-[var(--a3-on-ink)]"
                          : "text-[var(--a3-ink)]"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={`m-0 mt-2.5 max-w-[26ch] text-[0.9rem] leading-[1.55] transition-colors duration-300 ${
                        isActive
                          ? "text-[var(--a3-on-ink)]/75"
                          : "text-[var(--a3-soft)]"
                      }`}
                    >
                      {stage.lead}
                    </p>
                  </div>

                  <div>
                    <span
                      className={`block text-[0.6875rem] transition-colors duration-300 ${
                        isActive
                          ? "text-[var(--a3-on-ink)]/55"
                          : "text-[var(--a3-mute)]"
                      }`}
                    >
                      Deliverable
                    </span>
                    <span
                      className={`mt-1 block text-[0.875rem] font-normal tracking-[-0.01em] transition-colors duration-300 ${
                        isActive
                          ? "text-[var(--a3-on-ink)]"
                          : "text-[var(--a3-ink)]"
                      }`}
                    >
                      {stage.milestone}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Mobile & Small Tablet Responsive Architectural Plinth Grid */}
      <div className="grid grid-cols-1 border-b border-[var(--a3-line)] sm:grid-cols-2 md:hidden">
        {APPROACH_CONTENT.stages.map((stage, idx) => {
          const isActive = mobileActiveIndex === idx;
          return (
            <button
              key={stage.index}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                setMobileActiveIndex((prev) => (prev === idx ? null : idx))
              }
              className={`relative flex min-h-[210px] w-full cursor-pointer flex-col overflow-hidden border-0 border-t border-[var(--a3-ink)]/75 bg-transparent p-0 text-left focus-visible:outline-offset-[-3px] ${
                idx % 2 === 0 ? "sm:border-r sm:border-[var(--a3-line)]" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 origin-bottom bg-[var(--a3-ink)] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isActive ? "scale-y-100" : "scale-y-0"
                }`}
              />

              <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                <div className="flex flex-col">
                  <span
                    className={`text-xs tracking-[0.04em] tabular-nums transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]/60"
                        : "text-[var(--a3-mute)]"
                    }`}
                  >
                    {stage.index}
                  </span>
                  <h3
                    className={`m-0 mt-4 font-display text-[1.75rem] font-normal leading-[1.06] tracking-[-0.025em] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]"
                        : "text-[var(--a3-ink)]"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`m-0 mt-2 max-w-[28ch] text-[0.875rem] leading-[1.55] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]/75"
                        : "text-[var(--a3-soft)]"
                    }`}
                  >
                    {stage.lead}
                  </p>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.3,
                          ease: STUDIO_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 overflow-hidden bg-[#141417]">
                          <img
                            src={stage.image}
                            alt={stage.imageAlt}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover object-[50%_28%]"
                          />
                        </div>
                        <p className="m-0 mt-3 text-[0.875rem] leading-[1.6] text-[var(--a3-on-ink)]/78">
                          {stage.description}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="pt-6">
                  <span
                    className={`block text-[0.6875rem] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]/55"
                        : "text-[var(--a3-mute)]"
                    }`}
                  >
                    Deliverable
                  </span>
                  <span
                    className={`mt-1 block text-[0.875rem] font-normal tracking-[-0.01em] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]"
                        : "text-[var(--a3-ink)]"
                    }`}
                  >
                    {stage.milestone}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
