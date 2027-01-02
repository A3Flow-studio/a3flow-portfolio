import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import {
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";
import { useSmoothScroll } from "../layout/SmoothScrollProvider";
import {
  type WaterBayBound,
  WaterRippleWebGL,
  type WaterRippleWebGLHandle,
} from "../services/WaterRippleWebGL";

interface ServiceChapter {
  id: string;
  index: string;
  title: string;
  mobileLines: readonly [string, string];
  description: string;
  center: number;
  clipLeft: number;
  clipRight: number;
}

const SERVICE_CHAPTERS: readonly ServiceChapter[] = [
  {
    id: "ui-ux-systems",
    index: "01",
    title: "UI/UX & Design Systems",
    mobileLines: ["UI/UX &", "Design Systems"],
    description:
      "Interfaces and design systems shaped for clarity and engineering speed.",
    center: 13.83,
    clipLeft: 7.8,
    clipRight: 19.85,
  },
  {
    id: "web-platforms",
    index: "02",
    title: "Web Platforms",
    mobileLines: ["Web", "Platforms"],
    description:
      "Websites and web applications, designed and engineered as one piece.",
    center: 25.89,
    clipLeft: 19.85,
    clipRight: 31.91,
  },
  {
    id: "mobile-apps",
    index: "03",
    title: "Mobile Apps",
    mobileLines: ["Mobile", "Apps"],
    description:
      "iOS and Android applications built around touch, speed, and everyday calm.",
    center: 37.94,
    clipLeft: 31.91,
    clipRight: 43.97,
  },
  {
    id: "saas-systems",
    index: "04",
    title: "SaaS & Custom Systems",
    mobileLines: ["SaaS &", "Custom Systems"],
    description:
      "Dashboards, internal tools, and custom extensions built for daily load.",
    center: 50.0,
    clipLeft: 43.97,
    clipRight: 56.03,
  },
  {
    id: "ai-automation",
    index: "05",
    title: "AI & Automation",
    mobileLines: ["AI &", "Automation"],
    description:
      "Applied AI workflows and integrations that remove repetitive manual work.",
    center: 62.03,
    clipLeft: 56.03,
    clipRight: 68.06,
  },
  {
    id: "motion-3d-web",
    index: "06",
    title: "Motion & 3D Web",
    mobileLines: ["Motion &", "3D Web"],
    description:
      "Fluid UI choreography and lightweight 3D crafted for 60fps browsers.",
    center: 74.09,
    clipLeft: 68.06,
    clipRight: 80.12,
  },
  {
    id: "game-interactive",
    index: "07",
    title: "Game & Interactive Web",
    mobileLines: ["Game &", "Interactive Web"],
    description:
      "Playful real-time browser experiences with crisp loops and feedback.",
    center: 86.15,
    clipLeft: 80.12,
    clipRight: 92.2,
  },
];

const TOTAL_SERVICES = SERVICE_CHAPTERS.length;
const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

const BUILDING_DARK_SRC = "/images/building-dark.webp";
const BUILDING_LIT_SRC = "/images/building-lit.webp";
const WATER_DARK_SRC = "/images/water-dark.webp";
const WATER_LIT_SRC = "/images/water-lit.webp";
const GRAIN_TILE_SRC = "/images/film-grain-tile.png";

const BAY_BOUNDS: readonly WaterBayBound[] = SERVICE_CHAPTERS.map((s) => ({
  clipLeft: s.clipLeft,
  clipRight: s.clipRight,
  center: s.center,
}));

function SplitServiceTitle({
  lines,
  reducedMotion,
}: {
  lines: readonly string[];
  reducedMotion: boolean;
}) {
  let globalCharIndex = 0;

  return (
    <span className="block select-none">
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <span key={`${line}-${lineIdx}`} className="block">
            {words.map((word, wordIdx) => {
              const chars = Array.from(word);
              return (
                <span
                  key={`${word}-${wordIdx}`}
                  className="inline-flex whitespace-nowrap [margin-right:0.24em] last:[margin-right:0]"
                >
                  {chars.map((char, cIdx) => {
                    const idx = globalCharIndex++;
                    return (
                      <span
                        key={`${char}-${idx}-${cIdx}`}
                        className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] pt-[0.06em] -mt-[0.06em]"
                      >
                        <motion.span
                          className="inline-block"
                          initial={
                            reducedMotion
                              ? { opacity: 0, y: "0%" }
                              : { opacity: 0, y: "106%" }
                          }
                          animate={{ opacity: 1, y: "0%" }}
                          exit={
                            reducedMotion
                              ? { opacity: 0, y: "0%" }
                              : { opacity: 0, y: "-90%" }
                          }
                          transition={
                            reducedMotion
                              ? { duration: 0.24, ease: "easeOut" }
                              : {
                                  y: {
                                    duration: 0.85,
                                    delay: 0.06 + idx * 0.016,
                                    ease: CINEMA_EASE,
                                  },
                                  opacity: {
                                    duration: 0.56,
                                    delay: 0.04 + idx * 0.016,
                                    ease: CINEMA_EASE,
                                  },
                                }
                          }
                        >
                          {char}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

export interface ServicesSectionProps {
  asPageHero?: boolean;
  onOpenService?: (serviceId: string) => void;
}

function ServicesColonnadeStage({
  asPageHero = false,
  onOpenService,
}: ServicesSectionProps) {
  const { scrollToY } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isMdUp = useMediaQuery("(min-width: 768px)");
  const isFineHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const isTablet = useMediaQuery("(min-width: 640px) and (max-width: 1023px)");
  const waterRipplesEnabled = isDesktop && isFineHover && !reducedMotion;

  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mobileNavRailRef = useRef<HTMLElement | null>(null);
  const mobileTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const desktopTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isManualJumpRef = useRef(false);
  const manualJumpTimerRef = useRef<number | null>(null);
  const waterRippleRef = useRef<WaterRippleWebGLHandle>(null);
  const prevBayIndexRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(1);
  const [hoveredBayIndex, setHoveredBayIndex] = useState<number | null>(null);
  const [bayIgnited, setBayIgnited] = useState(reducedMotion);
  const [webglWaterReady, setWebglWaterReady] = useState(false);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const inView = useInView(stageRef, { once: true, amount: 0.16 });
  const isStageNearViewport = useInView(runwayRef, { margin: "240px 0px" });
  const hasApproached = useInView(runwayRef, {
    once: true,
    margin: "800px 0px",
  });
  const entered = asPageHero || inView || reducedMotion;
  const ambientPausedClass = isStageNearViewport ? "" : "a3-anim-paused";

  useEffect(() => {
    if (!asPageHero && !hasApproached) return;
    [
      BUILDING_DARK_SRC,
      BUILDING_LIT_SRC,
      WATER_DARK_SRC,
      WATER_LIT_SRC,
      GRAIN_TILE_SRC,
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [asPageHero, hasApproached]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (reducedMotion) {
      setBayIgnited(true);
      return;
    }
    if (!entered || bayIgnited) return;
    const timerId = window.setTimeout(() => {
      setBayIgnited(true);
      if (waterRipplesEnabled) {
        waterRippleRef.current?.disturb(
          SERVICE_CHAPTERS[activeIndexRef.current].center / 100,
          0.24,
          0.58,
          3.0
        );
      }
    }, 520);
    return () => window.clearTimeout(timerId);
  }, [entered, bayIgnited, reducedMotion, waterRipplesEnabled]);

  useEffect(() => {
    if (!isDesktop || !isFineHover) {
      setHoveredBayIndex(null);
    }
  }, [isDesktop, isFineHover]);

  const syncIndexFromProgress = useCallback((progress: number) => {
    const clamped = Math.max(0, Math.min(0.9999, progress));
    const nextIdx = Math.min(
      TOTAL_SERVICES - 1,
      Math.floor(clamped * TOTAL_SERVICES)
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  }, []);

  useEffect(() => {
    return () => {
      if (manualJumpTimerRef.current !== null) {
        window.clearTimeout(manualJumpTimerRef.current);
        manualJumpTimerRef.current = null;
      }
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reducedMotion || isManualJumpRef.current) return;
    syncIndexFromProgress(latest);
  });

  useEffect(() => {
    const btn = mobileTabRefs.current[activeIndex];
    if (!btn) return;
    const parent = btn.parentElement;
    if (!parent || parent.scrollWidth <= parent.clientWidth + 4) return;
    const targetLeft =
      btn.offsetLeft - parent.clientWidth * 0.5 + btn.offsetWidth * 0.5;
    parent.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [activeIndex, reducedMotion]);

  useEffect(() => {
    if (prevBayIndexRef.current === null) {
      prevBayIndexRef.current = activeIndex;
      return;
    }
    if (prevBayIndexRef.current !== activeIndex) {
      prevBayIndexRef.current = activeIndex;
      if (waterRipplesEnabled && bayIgnited) {
        waterRippleRef.current?.disturb(
          SERVICE_CHAPTERS[activeIndex].center / 100,
          0.24,
          0.62,
          3.0
        );
      }
    }
  }, [activeIndex, waterRipplesEnabled, bayIgnited]);

  const handleStageWaterPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!waterRipplesEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    if (ny < 0.7463 || ny > 1 || nx < 0 || nx > 1) {
      waterRippleRef.current?.resetPointer();
      return;
    }

    waterRippleRef.current?.disturb(nx, (ny - 0.7463) / 0.2537, 0.26, 2.2);
  };

  const handleStageWaterPointerLeave = () => {
    waterRippleRef.current?.resetPointer();
    setHoveredBayIndex(null);
  };

  const handleStageWaterPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!waterRipplesEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    if (ny < 0.7463 || ny > 1 || nx < 0 || nx > 1) return;

    waterRippleRef.current?.disturb(nx, (ny - 0.7463) / 0.2537, 0.95, 3.4);
  };

  const jumpToService = useCallback(
    (idx: number) => {
      const clampedIdx = Math.max(0, Math.min(TOTAL_SERVICES - 1, idx));
      setActiveIndex(clampedIdx);

      if (reducedMotion) return;
      const el = runwayRef.current;
      if (!el) return;

      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      const runwayTop = el.getBoundingClientRect().top + window.scrollY;
      const stopFraction = (clampedIdx + 0.5) / TOTAL_SERVICES;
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
    [reducedMotion, scrollToY, scrollYProgress, syncIndexFromProgress]
  );

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const target = event.target as Node | null;
    if (target && mobileNavRailRef.current?.contains(target)) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const target = event.target as Node | null;
    if (target && mobileNavRailRef.current?.contains(target)) {
      touchStartRef.current = null;
      return;
    }
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && activeIndex < TOTAL_SERVICES - 1) {
        jumpToService(activeIndex + 1);
      } else if (dx > 0 && activeIndex > 0) {
        jumpToService(activeIndex - 1);
      }
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
    refList: Array<HTMLButtonElement | null>
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = (idx + 1) % TOTAL_SERVICES;
      jumpToService(next);
      refList[next]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = (idx - 1 + TOTAL_SERVICES) % TOTAL_SERVICES;
      jumpToService(prev);
      refList[prev]?.focus();
    }
  };

  const activeService = SERVICE_CHAPTERS[activeIndex];
  const hoveredService =
    isDesktop &&
    isFineHover &&
    bayIgnited &&
    hoveredBayIndex !== null &&
    hoveredBayIndex !== activeIndex
      ? SERVICE_CHAPTERS[hoveredBayIndex]
      : null;

  const mobileScale = isTablet ? 1.65 : 2.4;
  const minCenterPct = 50 / mobileScale;
  const maxCenterPct = 100 - minCenterPct;
  const clampedCenter = Math.max(
    minCenterPct,
    Math.min(maxCenterPct, activeService.center)
  );

  const renderArchitecturalArtwork = (
    interactiveDoorways: boolean,
    skipStaticLitWater: boolean
  ) => (
    <div className="relative size-full">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 0.08, ease: CINEMA_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[50vw] top-[74.65%] h-[25.35%]"
          style={{
            background:
              "linear-gradient(180deg, var(--a3-pool-0) 0%, var(--a3-pool-1) 13%, var(--a3-pool-2) 41%, var(--a3-pool-3) 68%, var(--a3-pool-4) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[50vw] top-full h-[40svh] bg-[var(--a3-pool-4)]"
        />

        <img
          src={WATER_DARK_SRC}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="a3-services-water-dark pointer-events-none absolute inset-x-0 top-[74.63%] h-[25.37%] w-full object-fill"
        />

        {bayIgnited && !skipStaticLitWater ? (
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={`water-${activeService.id}`}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.24, ease: "easeOut" }
                  : { duration: 0.85, ease: CINEMA_EASE }
              }
              style={{
                clipPath: `inset(0% ${(100 - activeService.clipRight).toFixed(2)}% 0% ${activeService.clipLeft.toFixed(2)}%)`,
              }}
              className="pointer-events-none absolute inset-0 will-change-[opacity]"
            >
              <img
                src={WATER_LIT_SRC}
                alt=""
                draggable={false}
                className="absolute inset-x-0 top-[74.63%] h-[25.37%] w-full object-fill"
              />
            </motion.div>
          </AnimatePresence>
        ) : null}

        {!skipStaticLitWater ? (
          <AnimatePresence>
            {hoveredService ? (
              <motion.div
                key={`water-hover-${hoveredService.id}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.28 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: CINEMA_EASE }}
                style={{
                  clipPath: `inset(0% ${(100 - hoveredService.clipRight).toFixed(2)}% 0% ${hoveredService.clipLeft.toFixed(2)}%)`,
                }}
                className="pointer-events-none absolute inset-0 will-change-[opacity]"
              >
                <img
                  src={WATER_LIT_SRC}
                  alt=""
                  draggable={false}
                  className="absolute inset-x-0 top-[74.63%] h-[25.37%] w-full object-fill"
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
        ) : null}
      </motion.div>

      <div
        style={{ clipPath: "inset(0% 0% 25.37% 0%)" }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: entered ? 1 : 0, y: entered ? 0 : 28 }}
          transition={{ duration: 1.05, ease: CINEMA_EASE }}
          className="relative size-full"
        >
          <img
            src={BUILDING_DARK_SRC}
            alt="Minimalist brutalist concrete pavilion with seven recessed doorways"
            draggable={false}
            className="a3-services-building-dark pointer-events-none absolute left-[5%] top-[32.5926%] h-[42.037%] w-[90%] object-fill"
          />

          <AnimatePresence mode="sync">
            {bayIgnited ? (
              <motion.div
                key={`bldg-${activeService.id}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0.24, ease: "easeOut" }
                    : { duration: 0.85, ease: CINEMA_EASE }
                }
                style={{
                  clipPath: `inset(0% ${(100 - activeService.clipRight).toFixed(2)}% 0% ${activeService.clipLeft.toFixed(2)}%)`,
                }}
                className="pointer-events-none absolute inset-0"
              >
                <img
                  src={BUILDING_LIT_SRC}
                  alt=""
                  draggable={false}
                  className={`absolute left-[5%] top-[32.5926%] h-[42.037%] w-[90%] object-fill ${
                    reducedMotion
                      ? ""
                      : `a3-bay-breathe ${ambientPausedClass}`
                  }`}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>

          <AnimatePresence>
            {hoveredService ? (
              <motion.div
                key={`bldg-hover-${hoveredService.id}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.28 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: CINEMA_EASE }}
                style={{
                  clipPath: `inset(0% ${(100 - hoveredService.clipRight).toFixed(2)}% 0% ${hoveredService.clipLeft.toFixed(2)}%)`,
                }}
                className="pointer-events-none absolute inset-0"
              >
                <img
                  src={BUILDING_LIT_SRC}
                  alt=""
                  draggable={false}
                  className="absolute left-[5%] top-[32.5926%] h-[42.037%] w-[90%] object-fill"
                />
              </motion.div>
            ) : null}
          </AnimatePresence>

          <AnimatePresence>
            {bayIgnited ? (
              <motion.div
                key={`spill-${activeService.id}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: CINEMA_EASE }}
                style={{
                  left: `${activeService.center - 4.5}%`,
                  width: "9%",
                  top: "73.2%",
                  height: "2.2%",
                  background:
                    "radial-gradient(ellipse 65% 100% at 50% 50%, rgba(255, 214, 146, 0.28) 0%, rgba(255, 198, 118, 0.08) 55%, transparent 100%)",
                }}
                className={`pointer-events-none absolute ${
                  reducedMotion ? "" : `a3-bay-breathe ${ambientPausedClass}`
                }`}
              />
            ) : null}
          </AnimatePresence>

          {!reducedMotion ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[7.8%] top-[32.6%] h-[42.03%] w-[84.4%] overflow-hidden"
            >
              <div
                className={`a3-concrete-light absolute -inset-y-1/4 left-0 w-1/2 ${ambientPausedClass}`}
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255,252,244,0.16) 48%, rgba(255,252,244,0.03) 76%, transparent 100%)",
                }}
              />
            </div>
          ) : null}
        </motion.div>
      </div>

      {interactiveDoorways ? (
        <div className="pointer-events-none absolute inset-0 z-20">
          {SERVICE_CHAPTERS.map((service, idx) => {
            const canOpenActive = Boolean(onOpenService) && idx === activeIndex;
            return (
              <button
                key={service.id}
                type="button"
                tabIndex={-1}
                aria-label={
                  canOpenActive
                    ? `Open ${service.title} details`
                    : `Illuminate ${service.title}`
                }
                onMouseEnter={() => {
                  if (isDesktop && isFineHover) setHoveredBayIndex(idx);
                }}
                onMouseLeave={() =>
                  setHoveredBayIndex((prev) => (prev === idx ? null : prev))
                }
                onClick={() => {
                  if (canOpenActive && onOpenService) {
                    onOpenService(service.id);
                    return;
                  }
                  jumpToService(idx);
                }}
                style={{
                  left: `${service.clipLeft}%`,
                  width: `${(service.clipRight - service.clipLeft).toFixed(2)}%`,
                  top: "40%",
                  height: "35%",
                }}
                className="pointer-events-auto absolute cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none"
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );

  return (
    <div
      ref={runwayRef}
      className={
        reducedMotion
          ? "relative min-h-svh"
          : "relative h-[340svh] lg:h-[460svh]"
      }
    >
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`${
          reducedMotion ? "relative min-h-svh" : "sticky top-0 h-svh"
        } w-full overflow-hidden bg-[var(--a3-sky-top)]`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(180deg, var(--a3-sky-top) 0%, var(--a3-sky-mid) 56%, var(--a3-sky-bot) 100%)",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 48% at 50% 24%, rgba(255,255,255,0.28) 0%, transparent 74%)",
            }}
          />
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: entered ? 1 : 0, y: entered ? 0 : 12 }}
          transition={{ duration: 0.8, delay: 0.12, ease: CINEMA_EASE }}
          className="pointer-events-none absolute inset-x-0 top-0 z-30"
        >
          <div
            className={`mx-auto flex w-full max-w-[1680px] flex-col gap-1 px-5 pt-[max(4.5rem,calc(env(safe-area-inset-top)+4rem))] sm:flex-row sm:items-baseline sm:justify-between sm:px-8 sm:pt-24 lg:px-[5vw] ${
              asPageHero ? "lg:pt-24" : "lg:pt-20"
            }`}
          >
            {asPageHero ? (
              <h1
                id="services-heading"
                className="m-0 font-display text-[1.0625rem] font-medium tracking-[-0.02em] text-[var(--a3-ink)] sm:text-lg"
              >
                Our{" "}
                <span className="font-light text-[var(--a3-mute)]">
                  Services
                </span>
              </h1>
            ) : (
              <h2
                id="services-heading"
                className="m-0 font-display text-[1.0625rem] font-medium tracking-[-0.02em] text-[var(--a3-ink)] sm:text-lg"
              >
                Our{" "}
                <span className="font-light text-[var(--a3-mute)]">
                  Services
                </span>
              </h2>
            )}
            <p className="m-0 font-sans text-xs tracking-[0.01em] text-[var(--a3-soft)] sm:text-right sm:text-[0.8125rem]">
              Seven disciplines, one studio.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: entered ? 1 : 0, y: entered ? 0 : 12 }}
          transition={{ duration: 0.8, delay: 0.22, ease: CINEMA_EASE }}
          className="pointer-events-none absolute inset-x-0 top-[19svh] z-20 px-5 text-center sm:top-[16svh] lg:top-[13.5svh]"
        >
          <div className="mx-auto max-w-[1160px]">
            <span className="sr-only" aria-live="polite">
              {activeService.index} of {TOTAL_SERVICES}: {activeService.title}.{" "}
              {activeService.description}
            </span>

            {isMdUp ? (
              <div className="relative min-h-[1.06em] text-[clamp(2.85rem,5.8vw,5.4rem)]">
                <AnimatePresence mode="sync" initial={false}>
                  {entered ? (
                    <motion.h3
                      key={activeService.id}
                      aria-hidden="true"
                      className="m-0 font-display text-[1em] font-normal leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)] [&:not(:first-child)]:absolute [&:not(:first-child)]:inset-x-0 [&:not(:first-child)]:top-0"
                    >
                      <SplitServiceTitle
                        lines={[activeService.title]}
                        reducedMotion={reducedMotion}
                      />
                    </motion.h3>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <div className="relative min-h-[2.05em] text-[clamp(2.25rem,10.2vw,3.35rem)]">
                <AnimatePresence mode="sync" initial={false}>
                  {entered ? (
                    <motion.h3
                      key={activeService.id}
                      aria-hidden="true"
                      className="m-0 font-display text-[1em] font-normal leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)] [&:not(:first-child)]:absolute [&:not(:first-child)]:inset-x-0 [&:not(:first-child)]:top-0"
                    >
                      <SplitServiceTitle
                        lines={activeService.mobileLines}
                        reducedMotion={reducedMotion}
                      />
                    </motion.h3>
                  ) : null}
                </AnimatePresence>
              </div>
            )}

            <div className="mx-auto mt-3 min-h-[2.6rem] max-w-xl sm:mt-4">
              <AnimatePresence mode="wait">
                {entered ? (
                  <motion.p
                    key={activeService.id}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reducedMotion ? 0 : -4 }}
                    transition={{
                      duration: reducedMotion ? 0.22 : 0.65,
                      ease: CINEMA_EASE,
                    }}
                    className="m-0 font-sans text-xs leading-[1.55] text-[var(--a3-soft)] sm:text-[0.9375rem]"
                  >
                    {activeService.description}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>

            {onOpenService ? (
              <div className="mt-1 flex justify-center">
                <button
                  type="button"
                  onClick={() => onOpenService(activeService.id)}
                  className="pointer-events-auto group inline-flex min-h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-1 text-xs font-medium text-[var(--a3-ink)] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
                >
                  <span className="inline-flex items-center gap-1.5 border-b border-[var(--a3-ink)]/45 pb-0.5">
                    <span>Explore discipline</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </button>
              </div>
            ) : null}
          </div>
        </motion.div>

        {isDesktop ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
            <div
              onPointerMove={handleStageWaterPointerMove}
              onPointerLeave={handleStageWaterPointerLeave}
              onPointerDown={handleStageWaterPointerDown}
              className="pointer-events-auto relative aspect-[16/9] w-full max-w-[calc(100svh*2.02)]"
            >
              {renderArchitecturalArtwork(true, webglWaterReady)}

              <WaterRippleWebGL
                ref={waterRippleRef}
                bays={BAY_BOUNDS}
                activeIndex={activeIndex}
                hoveredIndex={waterRipplesEnabled ? hoveredBayIndex : null}
                litEnabled={bayIgnited}
                enabled={waterRipplesEnabled && (asPageHero || hasApproached)}
                active={isStageNearViewport}
                onReadyChange={setWebglWaterReady}
                darkSrc={WATER_DARK_SRC}
                litSrc={WATER_LIT_SRC}
                className="pointer-events-none absolute inset-x-0 bottom-0 top-[74.63%] z-[15] h-[25.37%] w-full"
              />

            <LayoutGroup id="services-bay-rail-desktop">
              <nav
                aria-label="Service disciplines"
                className="pointer-events-none absolute bottom-[5.2%] left-[7.8%] z-30 grid w-[84.4%] grid-cols-7 items-start text-center"
              >
                {SERVICE_CHAPTERS.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.button
                      key={service.id}
                      ref={(el) => {
                        desktopTabRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-current={isActive ? "step" : undefined}
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{
                        opacity: entered ? 1 : 0,
                        y: entered ? 0 : 10,
                      }}
                      transition={{
                        duration: 0.65,
                        delay: 0.36 + idx * 0.045,
                        ease: CINEMA_EASE,
                      }}
                      onMouseEnter={() => {
                        if (isDesktop && isFineHover) setHoveredBayIndex(idx);
                      }}
                      onMouseLeave={() =>
                        setHoveredBayIndex((prev) =>
                          prev === idx ? null : prev
                        )
                      }
                      onClick={() => jumpToService(idx)}
                      onKeyDown={(event) =>
                        handleTabKeyDown(event, idx, desktopTabRefs.current)
                      }
                      className="pointer-events-auto group flex min-h-11 cursor-pointer flex-col items-center border-0 bg-transparent px-1 py-1 text-center focus-visible:outline-offset-4"
                    >
                      <span
                        className={`font-sans text-[11px] tracking-[0.04em] tabular-nums transition-colors duration-500 ${
                          isActive
                            ? "text-[var(--a3-footer-ink)]"
                            : "text-[var(--a3-footer-ink)]/50 group-hover:text-[var(--a3-footer-ink)]/80"
                        }`}
                      >
                        {service.index}
                      </span>
                      <span
                        className={`mt-1 font-sans text-xs leading-tight tracking-[-0.01em] transition-colors duration-500 ${
                          isActive
                            ? "font-medium text-[var(--a3-footer-ink)]"
                            : "font-normal text-[var(--a3-footer-ink)]/58 group-hover:text-[var(--a3-footer-ink)]/90"
                        }`}
                      >
                        {service.title}
                      </span>
                      <span className="relative mt-2.5 h-[2px] w-7">
                        {isActive ? (
                          <motion.span
                            layoutId="services-bay-vermilion"
                            aria-hidden="true"
                            transition={
                              reducedMotion
                                ? { duration: 0.2 }
                                : {
                                    type: "spring",
                                    visualDuration: 0.48,
                                    bounce: 0,
                                  }
                            }
                            className="absolute inset-0 rounded-full bg-[var(--a3-vermilion)]"
                          />
                        ) : null}
                      </span>
                    </motion.button>
                  );
                })}
              </nav>
            </LayoutGroup>
          </div>
        </div>
        ) : (
        <>
        <div className="pointer-events-none absolute inset-x-0 bottom-[6.25rem] z-10 sm:bottom-[3.5rem]">
          <motion.div
            initial={false}
            animate={{ x: `-${clampedCenter.toFixed(2)}%` }}
            transition={
              reducedMotion
                ? { duration: 0.24, ease: "easeOut" }
                : { duration: 0.95, ease: CINEMA_EASE }
            }
            className="relative left-1/2 aspect-[16/9] w-[240vw] sm:w-[165vw] will-change-transform"
          >
            {renderArchitecturalArtwork(false, false)}
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-30">
          <LayoutGroup id="services-bay-rail-mobile">
            <nav
              ref={mobileNavRailRef}
              aria-label="Service disciplines"
              className="a3-no-scrollbar flex items-start gap-6 overflow-x-auto px-6 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-2 md:pb-8"
            >
              {SERVICE_CHAPTERS.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    ref={(el) => {
                      mobileTabRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => jumpToService(idx)}
                    onKeyDown={(event) =>
                      handleTabKeyDown(event, idx, mobileTabRefs.current)
                    }
                    className="flex min-h-11 shrink-0 cursor-pointer flex-col items-center border-0 bg-transparent px-1 py-1 text-center focus-visible:outline-offset-4"
                  >
                    <span
                      className={`font-sans text-[11px] tracking-[0.04em] tabular-nums transition-colors duration-500 ${
                        isActive
                          ? "text-[var(--a3-footer-ink)]"
                          : "text-[var(--a3-footer-ink)]/50"
                      }`}
                    >
                      {service.index}
                    </span>
                    <span
                      className={`mt-1 whitespace-nowrap font-sans text-xs tracking-[-0.01em] transition-colors duration-500 ${
                        isActive
                          ? "font-medium text-[var(--a3-footer-ink)]"
                          : "font-normal text-[var(--a3-footer-ink)]/58"
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="relative mt-2 h-[2px] w-7">
                      {isActive ? (
                        <motion.span
                          layoutId="services-bay-vermilion-mobile"
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0.2 }
                              : {
                                  type: "spring",
                                  visualDuration: 0.48,
                                  bounce: 0,
                                }
                          }
                          className="absolute inset-0 rounded-full bg-[var(--a3-vermilion)]"
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </nav>
          </LayoutGroup>
        </div>
        </>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[25] opacity-[0.024]"
          style={{
            backgroundImage: `url('${GRAIN_TILE_SRC}')`,
            backgroundRepeat: "repeat",
          }}
        />
      </div>
    </div>
  );
}

export function ServicesSection({
  asPageHero = false,
  onOpenService,
}: ServicesSectionProps = {}) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[var(--a3-sky-top)] text-[var(--a3-ink)]"
    >
      <ServicesColonnadeStage
        asPageHero={asPageHero}
        onOpenService={onOpenService}
      />
    </section>
  );
}
