import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { APPROACH_CONTENT } from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { HairlineDraw } from "../ui/MotionPrimitives";

const CALM_APPROACH_EASE = [0.16, 1, 0.3, 1] as const;
const RESTING_HEIGHTS = ["50%", "66.6667%", "83.3333%", "100%"] as const;
const EXPANDED_DROP_Y = ["0%", "25%", "40%", "50%"] as const;
const COUNTER_UP_Y = ["0%", "-25%", "-40%", "-50%"] as const;
const SEGMENT_INDICES = [0, 1, 2, 3] as const;
const MOBILE_STEP_INDENTS = [
  "ml-0",
  "ml-5 min-[375px]:ml-6",
  "ml-10 min-[375px]:ml-12",
  "ml-[3.75rem] min-[375px]:ml-[4.5rem]",
] as const;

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
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageRectRef = useRef<DOMRect | null>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, amount: 0.25 });
  const stageInView = useInView(stageRef, { once: true, amount: 0.2 });
  const stageNearViewport = useInView(stageRef, {
    once: true,
    margin: "600px 0px",
  });
  const mobileInView = useInView(mobileRef, { once: true, amount: 0.1 });

  const showHeader = headerInView || reducedMotion;
  const showStage = stageInView || reducedMotion;
  const showMobile = mobileInView || reducedMotion;

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lastPhotoIndex, setLastPhotoIndex] = useState(0);
  const [prevPhotoIndex, setPrevPhotoIndex] = useState(0);
  const [wipeDirection, setWipeDirection] = useState<"left" | "right">("right");
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number | null>(
    null
  );
  const [hasStaircaseSettled, setHasStaircaseSettled] = useState(reducedMotion);

  const photoPx = useMotionValue(0);
  const photoSpringX = useSpring(photoPx, {
    stiffness: 120,
    damping: 24,
    mass: 0.6,
  });
  const photoParallaxX = useTransform(photoSpringX, [-1, 1], [12, -12]);

  useEffect(() => {
    if (!stageNearViewport) return;
    APPROACH_CONTENT.stages.forEach((stage) => {
      const img = new Image();
      img.src = stage.image;
    });
  }, [stageNearViewport]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateRect = () => {
      stageRectRef.current = el.getBoundingClientRect();
    };
    updateRect();
    const ro = new ResizeObserver(updateRect);
    ro.observe(el);
    window.addEventListener("resize", updateRect, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateRect);
    };
  }, []);

  useEffect(() => {
    if (!showStage || hasStaircaseSettled) return;
    const timerId = window.setTimeout(() => {
      setHasStaircaseSettled(true);
    }, 950);
    return () => window.clearTimeout(timerId);
  }, [showStage, hasStaircaseSettled]);

  const activateStage = (idx: number) => {
    if (!hasStaircaseSettled) {
      setHasStaircaseSettled(true);
    }
    if (hoveredIndex !== null && hoveredIndex !== idx) {
      setPrevPhotoIndex(hoveredIndex);
      setWipeDirection(idx > hoveredIndex ? "right" : "left");
    } else if (hoveredIndex === null) {
      setPrevPhotoIndex(idx);
    }
    setHoveredIndex(idx);
    setLastPhotoIndex(idx);
  };

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect =
      stageRectRef.current ?? event.currentTarget.getBoundingClientRect();
    stageRectRef.current = rect;
    if (rect.width <= 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    photoPx.set(nx);
  };

  const handleStageMouseLeave = () => {
    setHoveredIndex(null);
    photoPx.set(0);
  };

  const isExpanded = hoveredIndex !== null;
  const activePhotoStage = APPROACH_CONTENT.stages[lastPhotoIndex];
  const prevPhotoStage = APPROACH_CONTENT.stages[prevPhotoIndex];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-[var(--a3-bg)] pt-16 md:pt-24 lg:pt-32"
    >
      <div className="px-5 md:px-[5vw]">
        <div className="hidden md:block">
          <HairlineDraw />
        </div>
        <div
          ref={headerRef}
          className="flex flex-col items-start justify-between gap-3 pb-7 pt-2 md:flex-row md:items-baseline md:gap-6 md:pb-8 md:pt-10 lg:pb-10"
        >
          <h2
            id="approach-heading"
            className="m-0 font-display text-[clamp(2.35rem,10vw,3rem)] font-light leading-[0.98] tracking-[-0.035em] text-[var(--a3-ink)] md:text-[clamp(2.75rem,6vw,5.25rem)]"
          >
            <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em] [margin-right:0.22em]">
              <motion.span
                initial={reducedMotion ? false : { y: "112%" }}
                animate={showHeader ? { y: "0%" } : { y: "112%" }}
                transition={{
                  duration: 0.78,
                  delay: 0.04,
                  ease: CALM_APPROACH_EASE,
                }}
                className="inline-block font-medium md:font-normal"
              >
                How We
              </motion.span>
            </span>
            <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em]">
              <motion.span
                initial={reducedMotion ? false : { y: "112%" }}
                animate={showHeader ? { y: "0%" } : { y: "112%" }}
                transition={{
                  duration: 0.78,
                  delay: 0.12,
                  ease: CALM_APPROACH_EASE,
                }}
                className="inline-block text-[var(--a3-mute)]"
              >
                Work
              </motion.span>
            </span>
          </h2>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={showHeader ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{
              duration: 0.65,
              delay: 0.16,
              ease: CALM_APPROACH_EASE,
            }}
            className="m-0 text-sm leading-[1.5] text-[var(--a3-mute)] md:max-w-sm md:text-right md:text-[0.9375rem] md:leading-[1.55] md:text-[var(--a3-soft)]"
          >
            {APPROACH_CONTENT.description}
          </motion.p>
        </div>
      </div>

      <div
        ref={stageRef}
        onMouseEnter={() => {
          if (stageRef.current) {
            stageRectRef.current = stageRef.current.getBoundingClientRect();
          }
        }}
        onPointerMove={handleStagePointerMove}
        onMouseLeave={handleStageMouseLeave}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setHoveredIndex(null);
            photoPx.set(0);
          }
        }}
        className="relative hidden h-[540px] w-full overflow-hidden border-b border-[var(--a3-line)] md:block lg:h-[640px]"
      >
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
            duration: reducedMotion ? 0.01 : 0.52,
            ease: CALM_APPROACH_EASE,
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-10 grid h-1/2 grid-cols-4 border-t border-[var(--a3-line)]"
        >
          <div className="col-span-1 flex flex-col justify-between border-r border-[var(--a3-line)] bg-[var(--a3-bg)] p-7 lg:p-10">
            <div>
              <div className="flex items-center justify-between gap-2 text-[0.6875rem] text-[var(--a3-mute)]">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full transition-colors duration-300 ${STAGE_ACCENTS[lastPhotoIndex].dot}`}
                  />
                  <span>{activePhotoStage.title}</span>
                </span>
                <span className="tabular-nums">
                  {activePhotoStage.index} / 04
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-3 grid grid-cols-4 gap-1.5"
              >
                {SEGMENT_INDICES.map((segIdx) => {
                  const filled = segIdx <= lastPhotoIndex;
                  return (
                    <span
                      key={segIdx}
                      className="h-[2px] overflow-hidden bg-[var(--a3-line)]"
                    >
                      <motion.span
                        initial={false}
                        animate={{ scaleX: filled ? 1 : 0 }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.42,
                          ease: CALM_APPROACH_EASE,
                        }}
                        className={`block h-full w-full origin-left transition-colors duration-300 ${STAGE_ACCENTS[lastPhotoIndex].bar}`}
                      />
                    </span>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePhotoStage.index}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.28,
                  ease: CALM_APPROACH_EASE,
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

          <div className="relative col-span-3 overflow-hidden bg-[var(--a3-footer-bg)]">
            <motion.div
              style={reducedMotion ? undefined : { x: photoParallaxX }}
              className="absolute inset-y-0 -inset-x-[2%]"
            >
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
                  duration: reducedMotion ? 0.01 : 0.56,
                  ease: CALM_APPROACH_EASE,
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
                        : 1.06,
                  }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.7,
                    ease: CALM_APPROACH_EASE,
                  }}
                  className="size-full object-cover object-[50%_28%]"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative z-20 grid h-full w-full grid-cols-4 items-end">
          {APPROACH_CONTENT.stages.map((stage, idx) => {
            const isActive = hoveredIndex === idx;
            const isInactivePeer = isExpanded && !isActive;

            return (
              <motion.article
                key={stage.index}
                tabIndex={0}
                style={{ height: RESTING_HEIGHTS[idx] }}
                initial={false}
                animate={{
                  y: !showStage
                    ? "100%"
                    : isExpanded
                      ? EXPANDED_DROP_Y[idx]
                      : "0%",
                }}
                transition={{
                  duration: reducedMotion
                    ? 0.01
                    : hasStaircaseSettled || isExpanded
                      ? 0.48
                      : 0.85,
                  delay:
                    reducedMotion || isExpanded || hasStaircaseSettled
                      ? 0
                      : idx * 0.08,
                  ease: CALM_APPROACH_EASE,
                }}
                onMouseEnter={() => activateStage(idx)}
                onFocus={() => activateStage(idx)}
                className={`relative flex cursor-default flex-col overflow-hidden border-t bg-[var(--a3-bg)] transition-colors duration-300 focus-visible:outline-offset-[-3px] ${
                  isExpanded
                    ? "border-[var(--a3-line)]"
                    : "border-[var(--a3-ink)]/75"
                } ${idx < 3 ? "border-r border-[var(--a3-line)]" : ""}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-[var(--a3-ink)] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${STAGE_ACCENTS[idx].bar} ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                <div
                  className={`relative z-10 flex flex-col p-7 transition-opacity duration-300 lg:p-10 ${
                    isInactivePeer ? "opacity-50" : "opacity-100"
                  }`}
                >
                  <span className="overflow-hidden py-0.5">
                    <motion.span
                      initial={reducedMotion ? false : { y: "115%" }}
                      animate={showStage ? { y: "0%" } : { y: "115%" }}
                      transition={{
                        duration: 0.58,
                        delay: hasStaircaseSettled ? 0 : idx * 0.08 + 0.14,
                        ease: CALM_APPROACH_EASE,
                      }}
                      className={`block text-xs tracking-[0.04em] tabular-nums transition-colors duration-300 ${
                        isActive
                          ? STAGE_ACCENTS[idx].activeIndex
                          : "text-[var(--a3-mute)]"
                      }`}
                    >
                      {stage.index}
                    </motion.span>
                  </span>

                  <span className="mt-5 block overflow-hidden py-[0.06em] -my-[0.06em] lg:mt-6">
                    <motion.h3
                      initial={reducedMotion ? false : { y: "112%" }}
                      animate={
                        showStage
                          ? {
                              y: isActive && !reducedMotion ? -3 : 0,
                            }
                          : { y: "112%" }
                      }
                      transition={
                        hasStaircaseSettled
                          ? { type: "spring", stiffness: 360, damping: 28 }
                          : {
                              duration: 0.68,
                              delay: idx * 0.08 + 0.2,
                              ease: CALM_APPROACH_EASE,
                            }
                      }
                      className={`m-0 font-display text-[clamp(1.65rem,2.3vw,2.25rem)] font-normal leading-[1.06] tracking-[-0.025em] transition-colors duration-300 ${
                        isActive
                          ? "text-[var(--a3-on-ink)]"
                          : "text-[var(--a3-ink)]"
                      }`}
                    >
                      {stage.title}
                    </motion.h3>
                  </span>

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

                <motion.div
                  initial={false}
                  animate={{ y: isExpanded ? COUNTER_UP_Y[idx] : "0%" }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.48,
                    ease: CALM_APPROACH_EASE,
                  }}
                  className={`pointer-events-none absolute inset-0 z-10 flex flex-col justify-end p-7 transition-opacity duration-300 lg:p-10 ${
                    isInactivePeer ? "opacity-50" : "opacity-100"
                  }`}
                >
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
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div
        ref={mobileRef}
        className="flex flex-col pb-12 md:hidden"
      >
        {APPROACH_CONTENT.stages.map((stage, idx) => {
          const isActive = mobileActiveIndex === idx;
          return (
            <motion.button
              key={stage.index}
              type="button"
              aria-pressed={isActive}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={
                showMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.62,
                delay: idx * 0.07,
                ease: CALM_APPROACH_EASE,
              }}
              whileTap={reducedMotion ? undefined : { scale: 0.99 }}
              onClick={() =>
                setMobileActiveIndex((prev) => (prev === idx ? null : idx))
              }
              className={`relative flex w-auto cursor-pointer flex-col overflow-hidden bg-transparent p-0 text-left focus-visible:outline-offset-[-3px] ${
                MOBILE_STEP_INDENTS[idx]
              } ${
                idx === 0
                  ? "border-0 border-t border-[var(--a3-line-strong)]"
                  : "border-0 border-t border-l border-[var(--a3-line-strong)]"
              }`}
            >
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

              <div
                className={`relative z-10 flex flex-1 flex-col justify-between px-5 py-6 ${
                  idx === 3 ? "pb-8" : ""
                }`}
              >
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
                    className={`m-0 mt-2.5 font-display text-[1.75rem] font-normal leading-[1.1] tracking-[-0.025em] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]"
                        : "text-[var(--a3-ink)]"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`m-0 mt-2 max-w-[28ch] text-[0.875rem] leading-[1.5] transition-colors duration-300 ${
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
                          duration: reducedMotion ? 0.01 : 0.34,
                          ease: CALM_APPROACH_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={
                            reducedMotion
                              ? false
                              : { clipPath: "inset(12% 0% 0% 0%)" }
                          }
                          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                          transition={{
                            duration: reducedMotion ? 0.01 : 0.45,
                            ease: CALM_APPROACH_EASE,
                          }}
                          className="mt-4 overflow-hidden bg-[var(--a3-footer-bg)]"
                        >
                          <img
                            src={stage.image}
                            alt={stage.imageAlt}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover object-[50%_28%]"
                          />
                        </motion.div>
                        <p className="m-0 mt-3 text-[0.875rem] leading-[1.6] text-[var(--a3-on-ink)]/78">
                          {stage.description}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="pt-5">
                  <span
                    className={`block text-xs transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]/55"
                        : "text-[var(--a3-mute)]"
                    }`}
                  >
                    Deliverable
                  </span>
                  <span
                    className={`mt-1 block text-[0.9rem] font-normal tracking-[-0.01em] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--a3-on-ink)]"
                        : "text-[var(--a3-ink)]"
                    }`}
                  >
                    {stage.milestone}
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
