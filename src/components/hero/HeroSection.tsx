import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  BRAND,
  HERO_CONTENT,
  HERO_PAVILION_SCENE,
} from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import {
  type ArchLayout,
  ArchPortalWallSvg,
  ArchWindowPortal,
} from "./ArchWindowPortal";
import { HeroQuietWall } from "./HeroQuietWall";
import { MagneticButton, STUDIO_EASE } from "../ui/MotionPrimitives";
import { useSmoothScroll } from "../layout/SmoothScrollProvider";

interface HeroSectionProps {
  ready?: boolean;
  onPortalZoomChange?: (zooming: boolean) => void;
}

const WATERMARK_RAILS = [
  "M 0 360 L 240 120 Q 290 70 370 70 L 1200 70",
  "M 120 360 L 310 170 Q 350 130 415 130 L 1200 130",
  "M 240 360 L 380 220 Q 410 190 460 190 L 1200 190",
] as const;

const WORDMARK_CHARS = "A3Flow".split("");

const INTRO_WORDS = [
  { text: HERO_CONTENT.introPrefix, isPrefix: true },
  ...HERO_CONTENT.introBody
    .trim()
    .split(/\s+/)
    .map((text) => ({ text, isPrefix: false })),
];

function AvailabilityBeacon({
  ready,
  reducedMotion,
}: {
  ready: boolean;
  reducedMotion: boolean;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={reducedMotion ? false : { scale: 0 }}
      animate={ready || reducedMotion ? { scale: 1 } : { scale: 0 }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 20,
        delay: reducedMotion ? 0 : 0.46,
      }}
      className="relative inline-flex size-2 shrink-0 items-center justify-center"
    >
      <span className="a3-beacon-ring absolute inset-0 rounded-full bg-[var(--a3-vermilion)]" />
      <span className="relative size-1.5 rounded-full bg-[var(--a3-vermilion)]" />
    </motion.span>
  );
}

function KineticArrowUpRight() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex size-3.5 shrink-0 overflow-hidden"
    >
      <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-hover:translate-x-full" />
      <ArrowUpRight className="absolute inset-0 size-3.5 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

function HeroEditorialCopy({
  ready,
  reducedMotion,
}: {
  ready: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
      <span className="sr-only">
        {HERO_CONTENT.introPrefix}
        {HERO_CONTENT.introBody}
      </span>
      <span aria-hidden="true">
        {INTRO_WORDS.map((word, idx) => (
          <span
            key={`${word.text}-${idx}`}
            className="inline-block overflow-hidden px-[0.04em] -mx-[0.04em] py-[0.14em] -my-[0.14em] align-bottom [margin-right:0.28em] last:[margin-right:0]"
          >
            <motion.span
              initial={
                reducedMotion
                  ? { y: "0%", opacity: 1 }
                  : { y: "115%", opacity: 0.01 }
              }
              animate={
                ready || reducedMotion
                  ? { y: "0%", opacity: 1 }
                  : { y: "115%", opacity: 0.01 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.68,
                delay: reducedMotion ? 0 : 0.26 + idx * 0.022,
                ease: STUDIO_EASE,
              }}
              className={`inline-block ${
                word.isPrefix
                  ? "font-semibold text-[var(--a3-ink)]"
                  : "text-[var(--a3-soft)]"
              }`}
            >
              {word.text}
            </motion.span>
          </span>
        ))}
      </span>
    </>
  );
}

function HeroStatusColumn({
  ready,
  reducedMotion,
  align = "end",
}: {
  ready: boolean;
  reducedMotion: boolean;
  align?: "end" | "responsive";
}) {
  const isEnd = align === "end";
  return (
    <div
      className={
        isEnd
          ? "flex flex-col items-end gap-0.5 text-right"
          : "flex flex-col items-start gap-0.5 sm:items-end sm:text-right"
      }
    >
      <div className="overflow-hidden px-3 -mx-3 py-1.5 -my-1">
        <motion.p
          initial={
            reducedMotion ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }
          }
          animate={
            ready || reducedMotion
              ? { y: "0%", opacity: 1 }
              : { y: "120%", opacity: 0 }
          }
          transition={{
            duration: reducedMotion ? 0 : 0.68,
            delay: reducedMotion ? 0 : 0.34,
            ease: STUDIO_EASE,
          }}
          className="m-0 inline-flex items-center gap-2 text-xs tracking-[0.02em] text-[var(--a3-mute)]"
        >
          <AvailabilityBeacon ready={ready} reducedMotion={reducedMotion} />
          <span>{HERO_CONTENT.availability}</span>
        </motion.p>
      </div>

      <div className="overflow-hidden px-1 -mx-1">
        <motion.a
          initial={
            reducedMotion ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }
          }
          animate={
            ready || reducedMotion
              ? { y: "0%", opacity: 1 }
              : { y: "120%", opacity: 0 }
          }
          transition={{
            duration: reducedMotion ? 0 : 0.68,
            delay: reducedMotion ? 0 : 0.44,
            ease: STUDIO_EASE,
          }}
          href={HERO_CONTENT.secondaryCta.href}
          target="_blank"
          rel="noreferrer"
          className={`group inline-flex min-h-11 items-center text-[0.8125rem] font-medium text-[var(--a3-ink)] transition-colors ${
            isEnd ? "hover:text-[var(--a3-cobalt-ink)]" : ""
          }`}
        >
          <span className="relative inline-flex items-center gap-1.5">
            <span>{HERO_CONTENT.secondaryCta.label}</span>
            <KineticArrowUpRight />
            <motion.span
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={ready || reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.54,
                ease: STUDIO_EASE,
              }}
              className="absolute inset-x-0 -bottom-[3px] h-px origin-left bg-current transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-95 group-hover:opacity-60"
            />
          </span>
        </motion.a>
      </div>
    </div>
  );
}

function HeroWordmark({
  ready,
  reducedMotion,
  className,
}: {
  ready: boolean;
  reducedMotion: boolean;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-start font-display leading-[0.88] tracking-[-0.04em] text-[var(--a3-ink)] ${className}`}
    >
      {WORDMARK_CHARS.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          whileHover={reducedMotion ? undefined : { y: -6 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="inline-block"
        >
          <span className="inline-block overflow-hidden px-[0.03em] -mx-[0.03em] py-[0.14em] -my-[0.14em]">
            <motion.span
              className="a3-hero-glyph inline-block cursor-default"
              initial={
                reducedMotion
                  ? { opacity: 1, y: "0%" }
                  : { y: "112%", opacity: 0.01 }
              }
              animate={
                ready || reducedMotion
                  ? { y: "0%", opacity: 1 }
                  : { y: "112%", opacity: 0.01 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.78,
                delay: reducedMotion ? 0 : 0.34 + idx * 0.048,
                ease: STUDIO_EASE,
              }}
            >
              {char}
            </motion.span>
          </span>
        </motion.span>
      ))}
      <motion.span
        initial={
          reducedMotion
            ? { opacity: 1, y: 0, rotate: 0 }
            : { opacity: 0, y: 12, rotate: -8 }
        }
        animate={
          ready || reducedMotion
            ? { opacity: 1, y: 0, rotate: 0 }
            : { opacity: 0, y: 12, rotate: -8 }
        }
        transition={{
          duration: reducedMotion ? 0 : 0.56,
          delay: reducedMotion ? 0 : 0.66,
          ease: STUDIO_EASE,
        }}
        className="ml-[0.04em] inline-block align-top text-[0.34em] font-medium leading-[1.35]"
      >
        ®
      </motion.span>
    </span>
  );
}

export function HeroSection({
  ready = true,
  onPortalZoomChange,
}: HeroSectionProps) {
  const { handleAnchor, scrollToY } = useSmoothScroll();
  const [portalHovered, setPortalHovered] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [topRowInactive, setTopRowInactive] = useState(false);
  const [cinemaInteractive, setCinemaInteractive] = useState(false);
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
      : true
  );
  const [archLayout, setArchLayout] = useState<ArchLayout | null>(null);

  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const rawClipId = useId();
  const outsideArchClipId = `${rawClipId.replace(/[^a-zA-Z0-9_-]/g, "")}-outside-arch-clip`;

  const navHiddenRef = useRef(false);
  const isZoomingRef = useRef(false);
  const topRowInactiveRef = useRef(false);
  const cinemaInteractiveRef = useRef(false);
  const archLayoutRef = useRef<ArchLayout | null>(null);

  const handleArchLayoutChange = useCallback((next: ArchLayout) => {
    const prev = archLayoutRef.current;
    if (
      prev &&
      prev.mode === next.mode &&
      Math.abs(prev.baseW - next.baseW) < 0.5 &&
      Math.abs(prev.baseH - next.baseH) < 0.5 &&
      Math.abs(prev.cx - next.cx) < 0.5 &&
      Math.abs(prev.cy - next.cy) < 0.5
    ) {
      return;
    }
    archLayoutRef.current = next;
    setArchLayout(next);
  }, []);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springX = useSpring(px, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(py, { stiffness: 120, damping: 24, mass: 0.6 });

  const portalHoverValue = useMotionValue(0);
  const portalHoverSpring = useSpring(portalHoverValue, {
    stiffness: 160,
    damping: 26,
    mass: 0.7,
  });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const exteriorParallaxX = useTransform(springX, [-1, 1], [14, -14]);
  const exteriorParallaxY = useTransform(springY, [-1, 1], [10, -10]);
  const exteriorScaleBase = useTransform(scrollYProgress, [0, 0.92], [1.08, 1.0], {
    clamp: true,
  });
  const exteriorScale = useTransform(
    () => exteriorScaleBase.get() + portalHoverSpring.get() * 0.032
  );
  const interiorVignetteOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0], {
    clamp: true,
  });

  const topRowOpacity = useTransform(scrollYProgress, [0.02, 0.24], [1, 0], {
    clamp: true,
  });
  const topLeftY = useTransform(scrollYProgress, [0.02, 0.24], [0, -40], {
    clamp: true,
  });
  const topRightY = useTransform(scrollYProgress, [0.02, 0.24], [0, -24], {
    clamp: true,
  });
  const mobileBottomY = useTransform(scrollYProgress, [0.02, 0.24], [0, 28], {
    clamp: true,
  });

  const wordmarkOpacity = useTransform(scrollYProgress, [0.02, 0.25], [1, 0], {
    clamp: true,
  });
  const wordmarkY = useTransform(scrollYProgress, [0.02, 0.25], [0, 56], {
    clamp: true,
  });
  const wordmarkScale = useTransform(scrollYProgress, [0.02, 0.28], [1, 1.045], {
    clamp: true,
  });

  /* Scroll-driven flanking reveal for touch tablets (no hover) */
  const touchFlankOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.11, 0.2, 0.3],
    [0, 0.88, 0.88, 0],
    { clamp: true }
  );
  const touchFlankY = useTransform(
    scrollYProgress,
    [0.02, 0.11, 0.3],
    [18, 0, -10],
    { clamp: true }
  );

  const railOpacity = useTransform(scrollYProgress, [0.46, 0.64], [0, 1], {
    clamp: true,
  });
  const railDash0 = useTransform(scrollYProgress, [0.46, 0.82], [1500, 0], {
    clamp: true,
  });
  const railDash1 = useTransform(scrollYProgress, [0.5, 0.86], [1500, 0], {
    clamp: true,
  });
  const railDash2 = useTransform(scrollYProgress, [0.54, 0.9], [1500, 0], {
    clamp: true,
  });
  const railDashes = [railDash0, railDash1, railDash2];

  const scrimOpacity = useTransform(scrollYProgress, [0.58, 0.86], [0, 1], {
    clamp: true,
  });
  const manifestoRuleScale = useTransform(
    scrollYProgress,
    [0.58, 0.84],
    [0, 1],
    { clamp: true }
  );
  const leadOpacity = useTransform(scrollYProgress, [0.62, 0.84], [0, 1], {
    clamp: true,
  });
  const leadY = useTransform(scrollYProgress, [0.62, 0.84], [24, 0], {
    clamp: true,
  });
  const subOpacity = useTransform(scrollYProgress, [0.68, 0.9], [0, 1], {
    clamp: true,
  });
  const subY = useTransform(scrollYProgress, [0.68, 0.9], [18, 0], {
    clamp: true,
  });
  const ctaOpacity = useTransform(scrollYProgress, [0.66, 0.9], [0, 1], {
    clamp: true,
  });
  const ctaY = useTransform(scrollYProgress, [0.66, 0.9], [20, 0], {
    clamp: true,
  });

  const showHoverWords = canHover && portalHovered && !isZooming;

  useEffect(() => {
    portalHoverValue.set(showHoverWords ? 1 : 0);
  }, [showHoverWords, portalHoverValue]);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setCanHover(mq.matches);
      if (!mq.matches) {
        setPortalHovered(false);
        px.set(0);
        py.set(0);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [px, py]);

  useEffect(() => {
    if (reducedMotion) {
      if (navHiddenRef.current) {
        navHiddenRef.current = false;
        onPortalZoomChange?.(false);
      }
      if (isZoomingRef.current) {
        isZoomingRef.current = false;
        setIsZooming(false);
      }
      if (topRowInactiveRef.current) {
        topRowInactiveRef.current = false;
        setTopRowInactive(false);
      }
      if (cinemaInteractiveRef.current) {
        cinemaInteractiveRef.current = false;
        setCinemaInteractive(false);
      }
      return;
    }

    const syncProgress = (rawP: number) => {
      const p = Math.max(0, Math.min(1, rawP));
      const revealThreshold = window.innerWidth < 768 ? 0.85 : 0.92;
      const hideNav = p > 0.02 && p < revealThreshold;
      if (hideNav !== navHiddenRef.current) {
        navHiddenRef.current = hideNav;
        onPortalZoomChange?.(hideNav);
      }

      const zooming = p > 0.03;
      if (zooming !== isZoomingRef.current) {
        isZoomingRef.current = zooming;
        setIsZooming(zooming);
        if (zooming) {
          setPortalHovered(false);
        }
      }

      const rowInactive = p > 0.24;
      if (rowInactive !== topRowInactiveRef.current) {
        topRowInactiveRef.current = rowInactive;
        setTopRowInactive(rowInactive);
      }

      const interactive = p > 0.72;
      if (interactive !== cinemaInteractiveRef.current) {
        cinemaInteractiveRef.current = interactive;
        setCinemaInteractive(interactive);
      }
    };

    syncProgress(scrollYProgress.get());
    const unsub = scrollYProgress.on("change", syncProgress);
    return () => {
      unsub();
      if (navHiddenRef.current) {
        navHiddenRef.current = false;
        onPortalZoomChange?.(false);
      }
    };
  }, [scrollYProgress, reducedMotion, onPortalZoomChange]);

  const handleEnterPanorama = () => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const targetTop =
      trackEl.offsetTop + trackEl.offsetHeight - window.innerHeight;
    scrollToY(targetTop);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || !canHover) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    const nx = (localX / rect.width) * 2 - 1;
    const ny = (localY / rect.height) * 2 - 1;
    px.set(nx);
    py.set(ny);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const isLandscapeShort = archLayout?.mode === "landscape-short";

  const wordmarkSizeClass = isLandscapeShort
    ? "text-[min(14vw,20svh)]"
    : "text-[min(17.5vw,21svh)] lg:text-[min(18.5vw,25svh)]";

  const flankGridStyle = archLayout
    ? {
        top: `${Math.round(archLayout.cy)}px`,
        gridTemplateColumns: `1fr ${Math.round(archLayout.baseW + 24)}px 1fr`,
      }
    : undefined;

  return (
    <section
      id="top"
      aria-label={`${BRAND.name} | ${BRAND.category}`}
      className="relative bg-[var(--a3-bg)]"
    >
      <h1 className="sr-only">
        {HERO_CONTENT.introPrefix}
        {HERO_CONTENT.introBody}
      </h1>

      {!reducedMotion ? (
        <div
          ref={trackRef}
          className="relative h-[160svh] bg-[var(--a3-bg)] md:h-[195svh] lg:h-[220svh] xl:h-[235svh]"
        >
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="sticky top-0 h-svh w-full overflow-hidden bg-[var(--a3-bg)]"
          >
            {/* Layer 1: Exterior Architectural Pavilion World */}
            <motion.div
              initial={{ scale: 1.14, opacity: 0.35 }}
              animate={{
                scale: ready ? 1 : 1.14,
                opacity: ready ? 1 : 0.35,
              }}
              transition={{
                duration: 1.05,
                delay: 0.12,
                ease: STUDIO_EASE,
              }}
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[var(--a3-subtle)]"
            >
              <div className="absolute -inset-[3%]">
                <motion.img
                  src={HERO_PAVILION_SCENE.image}
                  alt={HERO_PAVILION_SCENE.imageAlt}
                  draggable={false}
                  style={{
                    scale: exteriorScale,
                    x: canHover ? exteriorParallaxX : 0,
                    y: canHover ? exteriorParallaxY : 0,
                  }}
                  className="size-full object-cover object-center"
                />
              </div>

              <motion.div
                aria-hidden="true"
                style={{
                  opacity: interiorVignetteOpacity,
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 34%, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.08) 100%)",
                }}
                className="absolute inset-0"
              />
            </motion.div>

            {/* Layer 2: 1:1 Viewport Carved Limewash Plaster Wall Cutout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
            >
              <ArchPortalWallSvg
                scrollYProgress={scrollYProgress}
                springX={springX}
                springY={springY}
                outsideArchClipId={outsideArchClipId}
                ready={ready}
                reducedMotion={reducedMotion}
                onLayoutChange={handleArchLayoutChange}
              />
            </div>

            {/* Layer 3 (Desktop/Tablet): Monumental Wordmark Clipped Outside Arch */}
            <div
              style={{ clipPath: `url(#${outsideArchClipId})` }}
              className="pointer-events-none absolute inset-0 z-[24] hidden md:block"
            >
              <motion.div
                style={{
                  opacity: wordmarkOpacity,
                  y: wordmarkY,
                  scale: wordmarkScale,
                }}
                className={`absolute inset-x-0 origin-bottom select-none px-[4vw] pb-[1.1vw] ${
                  isLandscapeShort ? "bottom-1" : "bottom-0"
                } ${isZooming ? "pointer-events-none" : "pointer-events-auto"}`}
              >
                <div className="text-center">
                  <HeroWordmark
                    ready={ready}
                    reducedMotion={reducedMotion}
                    className={`justify-center ${wordmarkSizeClass}`}
                  />
                </div>
              </motion.div>
            </div>

            {/* Layer 4 (Mobile < md): Screen 1 Editorial Composition */}
            <div
              inert={isZooming || topRowInactive}
              className={`absolute inset-0 z-[25] md:hidden ${
                isZooming || topRowInactive
                  ? "pointer-events-none"
                  : "pointer-events-auto"
              }`}
            >
              {/* Top block: centered availability + left-aligned "Ideas in" */}
              <motion.div
                style={{ opacity: topRowOpacity, y: topLeftY }}
                className={`absolute inset-x-0 px-6 ${
                  isLandscapeShort
                    ? "top-14"
                    : "top-[max(3.75rem,calc(env(safe-area-inset-top)+3.25rem))]"
                }`}
              >
                <div className="flex justify-center">
                  <p className="m-0 inline-flex items-center gap-2 text-xs tracking-[0.02em] text-[var(--a3-mute)]">
                    <AvailabilityBeacon
                      ready={ready}
                      reducedMotion={reducedMotion}
                    />
                    <span>{HERO_CONTENT.availability}</span>
                  </p>
                </div>

                {!isLandscapeShort ? (
                  <p
                    aria-hidden="true"
                    className="m-0 mt-3.5 font-display text-[clamp(1.65rem,6.8vw,2.1rem)] font-light leading-none tracking-[-0.025em] text-[var(--a3-soft)]"
                  >
                    Ideas in
                  </p>
                ) : null}
              </motion.div>

              {/* Bottom block: right-aligned "Motion.", A3Flow®, summary, Fiverr link */}
              {!isLandscapeShort ? (
                <motion.div
                  style={{ opacity: topRowOpacity, y: mobileBottomY }}
                  className="absolute inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] px-6"
                >
                  <p
                    aria-hidden="true"
                    className="m-0 text-right font-display text-[clamp(1.65rem,6.8vw,2.1rem)] font-light leading-none tracking-[-0.025em] text-[var(--a3-soft)]"
                  >
                    Motion.
                  </p>

                  <div className="mt-1 select-none">
                    <HeroWordmark
                      ready={ready}
                      reducedMotion={reducedMotion}
                      className="justify-start text-[clamp(3.35rem,19.5vw,5rem)]"
                    />
                  </div>

                  <p className="m-0 mt-2.5 max-w-[21rem] text-[0.875rem] leading-[1.45] text-[var(--a3-soft)]">
                    {HERO_CONTENT.mobileSummary}
                  </p>

                  <div className="mt-0.5">
                    <a
                      href={HERO_CONTENT.secondaryCta.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex min-h-11 items-center text-[0.8125rem] font-medium text-[var(--a3-ink)]"
                    >
                      <span className="relative inline-flex items-center gap-1.5">
                        <span>{HERO_CONTENT.secondaryCta.label}</span>
                        <KineticArrowUpRight />
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-[3px] h-px bg-current"
                        />
                      </span>
                    </a>
                  </div>
                </motion.div>
              ) : null}
            </div>

            {/* Layer 4 (Desktop/Tablet >= md): Top Editorial Copy + Status Column */}
            <div className="pointer-events-none absolute inset-0 z-[25] hidden md:block">
              <div
                inert={isZooming || topRowInactive}
                className={`mx-auto flex w-full max-w-[1680px] items-start justify-between gap-4 px-8 pt-24 lg:px-[5vw] lg:pt-28 ${
                  isLandscapeShort ? "!pt-14" : ""
                } ${
                  isZooming || topRowInactive
                    ? "pointer-events-none"
                    : "pointer-events-auto"
                }`}
              >
                <motion.p
                  style={{ opacity: topRowOpacity, y: topLeftY }}
                  className={`m-0 max-w-[27rem] text-balance font-display font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)] ${
                    isLandscapeShort
                      ? "max-w-[20rem] text-sm leading-[1.32]"
                      : "text-[clamp(1.0625rem,1.45vw,1.35rem)]"
                  }`}
                >
                  <HeroEditorialCopy
                    ready={ready}
                    reducedMotion={reducedMotion}
                  />
                </motion.p>

                <motion.div style={{ opacity: topRowOpacity, y: topRightY }}>
                  <HeroStatusColumn
                    ready={ready}
                    reducedMotion={reducedMotion}
                    align="end"
                  />
                </motion.div>
              </div>

              {/* Flanking "Ideas / Motion." — hover on fine pointers, scroll-reveal on touch tablets */}
              <div
                aria-hidden="true"
                style={flankGridStyle}
                className={`pointer-events-none absolute inset-x-0 grid -translate-y-1/2 items-center px-[5vw] ${
                  !archLayout
                    ? "top-[47%] grid-cols-[1fr_minmax(15rem,23vw)_1fr]"
                    : ""
                }`}
              >
                <div className="justify-self-end overflow-hidden py-1.5 pl-4 pr-[clamp(1rem,3.2vw,4rem)]">
                  {canHover ? (
                    <motion.span
                      initial={false}
                      animate={{
                        opacity: showHoverWords ? 1 : 0,
                        y: showHoverWords ? "0%" : "105%",
                        x: showHoverWords ? -8 : 0,
                      }}
                      transition={{
                        duration: showHoverWords ? 0.62 : 0.36,
                        ease: STUDIO_EASE,
                      }}
                      style={{
                        color: "var(--a3-quiet-type)",
                        textShadow: "var(--a3-quiet-type-shadow)",
                      }}
                      className="block select-none font-display text-[clamp(1.85rem,3.8vw,3.75rem)] font-light leading-none tracking-[-0.03em]"
                    >
                      Ideas
                    </motion.span>
                  ) : (
                    <motion.span
                      style={{
                        opacity: touchFlankOpacity,
                        y: touchFlankY,
                        color: "var(--a3-quiet-type)",
                        textShadow: "var(--a3-quiet-type-shadow)",
                      }}
                      className="block select-none font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-light leading-none tracking-[-0.03em]"
                    >
                      Ideas
                    </motion.span>
                  )}
                </div>

                <div />

                <div className="justify-self-start overflow-hidden py-1.5 pl-[clamp(1rem,3.2vw,4rem)] pr-4">
                  {canHover ? (
                    <motion.span
                      initial={false}
                      animate={{
                        opacity: showHoverWords ? 1 : 0,
                        y: showHoverWords ? "0%" : "105%",
                        x: showHoverWords ? 8 : 0,
                      }}
                      transition={{
                        duration: showHoverWords ? 0.62 : 0.36,
                        delay: showHoverWords ? 0.06 : 0,
                        ease: STUDIO_EASE,
                      }}
                      style={{
                        color: "var(--a3-quiet-type)",
                        textShadow: "var(--a3-quiet-type-shadow)",
                      }}
                      className="block select-none font-display text-[clamp(1.85rem,3.8vw,3.75rem)] font-light leading-none tracking-[-0.03em]"
                    >
                      Motion.
                    </motion.span>
                  ) : (
                    <motion.span
                      style={{
                        opacity: touchFlankOpacity,
                        y: touchFlankY,
                        color: "var(--a3-quiet-type)",
                        textShadow: "var(--a3-quiet-type-shadow)",
                      }}
                      className="block select-none font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-light leading-none tracking-[-0.03em]"
                    >
                      Motion.
                    </motion.span>
                  )}
                </div>
              </div>
            </div>

            {/* Layer 5: Interactive Arch Hitbox Matching Exact SVG Geometry */}
            <button
              type="button"
              tabIndex={isZooming ? -1 : 0}
              onMouseEnter={() => {
                if (canHover) setPortalHovered(true);
              }}
              onMouseLeave={() => setPortalHovered(false)}
              onFocus={() => {
                if (canHover) setPortalHovered(true);
              }}
              onBlur={() => setPortalHovered(false)}
              onClick={handleEnterPanorama}
              aria-label="Enter the architectural pavilion panorama"
              style={
                archLayout
                  ? {
                      left: `${archLayout.cx}px`,
                      top: `${archLayout.cy}px`,
                      width: `${archLayout.baseW}px`,
                      height: `${archLayout.baseH}px`,
                    }
                  : undefined
              }
              className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-t-full border-0 bg-transparent p-0 focus-visible:outline-offset-6 ${
                !archLayout
                  ? "left-1/2 top-[47%] aspect-[300/430] w-[clamp(11rem,20.5vw,18.5rem)]"
                  : ""
              } ${isZooming ? "pointer-events-none" : "pointer-events-auto"}`}
            />

            {/* Layer 6: Watermark Rails, Bottom Scrim & Panorama Manifesto CTA (Screen 2) */}
            <motion.svg
              viewBox="0 0 1200 400"
              fill="none"
              aria-hidden="true"
              style={{ opacity: railOpacity }}
              className="pointer-events-none absolute -right-[6%] top-[10%] z-30 hidden w-[70%] max-w-4xl text-[var(--a3-footer-bg)]/15 md:block"
            >
              {WATERMARK_RAILS.map((d, idx) => (
                <motion.path
                  key={d}
                  d={d}
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="1500 2000"
                  style={{ strokeDashoffset: railDashes[idx] }}
                />
              ))}
            </motion.svg>

            <motion.div
              aria-hidden="true"
              style={{
                opacity: scrimOpacity,
                background:
                  "linear-gradient(to top, color-mix(in srgb, var(--a3-footer-bg) 86%, transparent) 0%, color-mix(in srgb, var(--a3-footer-bg) 34%, transparent) 58%, transparent 100%)",
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[58%] md:h-[44%]"
            />

            <div
              inert={!cinemaInteractive}
              className={`absolute inset-x-0 bottom-0 z-30 text-[var(--a3-footer-ink)] ${
                cinemaInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="mx-auto w-full max-w-[1680px] px-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:px-8 md:pb-[5vh] lg:px-[5vw]">
                <motion.div
                  aria-hidden="true"
                  style={{ scaleX: manifestoRuleScale }}
                  className="mb-6 hidden h-px w-full origin-left bg-[var(--a3-footer-ink)]/25 md:block"
                />

                <div className="flex flex-col items-stretch gap-5 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-6">
                  <div className="max-w-lg">
                    <motion.p
                      style={{ opacity: leadOpacity, y: leadY }}
                      className="m-0 font-display text-[clamp(1.75rem,7.8vw,2.15rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[var(--a3-footer-ink)] md:text-[clamp(1.35rem,2.15vw,2rem)] md:leading-[1.2]"
                    >
                      Built by Three.
                      <br className="md:hidden" />{" "}
                      Shipped as One.
                    </motion.p>
                    <motion.p
                      style={{ opacity: subOpacity, y: subY }}
                      className="m-0 mt-2.5 font-display text-[0.9375rem] font-normal leading-[1.45] tracking-[-0.012em] text-[var(--a3-footer-ink)]/82 md:mt-2 md:text-[clamp(1rem,1.35vw,1.25rem)] md:leading-[1.42]"
                    >
                      Design, engineering, and product thinking working as a
                      single studio.
                    </motion.p>
                  </div>

                  <motion.div
                    style={{ opacity: ctaOpacity, y: ctaY }}
                    className="w-full md:w-auto"
                  >
                    <MagneticButton
                      className="w-full md:inline-flex md:w-auto"
                      strength={0.2}
                    >
                      <motion.a
                        href="#works"
                        onClick={handleAnchor}
                        tabIndex={cinemaInteractive ? 0 : -1}
                        whileTap={{ scale: 0.97 }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 28,
                        }}
                        className="group inline-flex min-h-14 w-full shrink-0 items-center justify-between gap-3 rounded-full bg-[var(--a3-footer-ink)] py-2 pl-6 pr-2 text-[0.9375rem] font-medium text-[var(--a3-footer-bg)] transition-colors hover:opacity-95 md:min-h-11 md:w-auto md:justify-start md:pl-5 md:text-sm"
                      >
                        <span>Explore Selected Works</span>
                        <span className="relative inline-flex size-10 items-center justify-center overflow-hidden rounded-full bg-[var(--a3-footer-bg)] text-[var(--a3-footer-ink)] transition-colors duration-300 group-hover:bg-[var(--a3-lime)] group-hover:text-[var(--a3-lime-on)] md:size-8">
                          <span className="relative inline-flex size-4 overflow-hidden">
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
                            />
                            <ArrowRight
                              aria-hidden="true"
                              className="absolute inset-0 size-4 -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                            />
                          </span>
                        </span>
                      </motion.a>
                    </MagneticButton>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Static Reduced-Motion Fallback mirroring Mobile Screens 1 & 2 and Desktop */
        <div>
          <div className="relative min-h-svh w-full overflow-hidden bg-[var(--a3-bg)]">
            <HeroQuietWall
              ready={ready}
              hovered={portalHovered}
              springX={springX}
              springY={springY}
            />

            {/* Mobile Reduced-Motion Screen 1 */}
            <div className="relative z-20 flex min-h-svh flex-col justify-between px-6 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-[max(4.25rem,calc(env(safe-area-inset-top)+3.75rem))] md:hidden">
              <div>
                <div className="flex justify-center">
                  <p className="m-0 inline-flex items-center gap-2 text-xs tracking-[0.02em] text-[var(--a3-mute)]">
                    <AvailabilityBeacon
                      ready={ready}
                      reducedMotion={reducedMotion}
                    />
                    <span>{HERO_CONTENT.availability}</span>
                  </p>
                </div>
                <p
                  aria-hidden="true"
                  className="m-0 mt-4 font-display text-[1.75rem] font-light leading-none tracking-[-0.025em] text-[var(--a3-soft)]"
                >
                  Ideas in
                </p>
              </div>

              <div className="my-4 flex justify-center">
                <ArchWindowPortal
                  image={HERO_PAVILION_SCENE.image}
                  imageAlt={HERO_PAVILION_SCENE.imageAlt}
                  label={HERO_PAVILION_SCENE.label}
                  springX={springX}
                  springY={springY}
                  onHoverChange={setPortalHovered}
                />
              </div>

              <div>
                <p
                  aria-hidden="true"
                  className="m-0 text-right font-display text-[1.75rem] font-light leading-none tracking-[-0.025em] text-[var(--a3-soft)]"
                >
                  Motion.
                </p>
                <div className="mt-1 select-none">
                  <HeroWordmark
                    ready={ready}
                    reducedMotion={reducedMotion}
                    className="justify-start text-[clamp(3.35rem,19.5vw,5rem)]"
                  />
                </div>
                <p className="m-0 mt-2.5 max-w-[21rem] text-[0.875rem] leading-[1.45] text-[var(--a3-soft)]">
                  {HERO_CONTENT.mobileSummary}
                </p>
                <a
                  href={HERO_CONTENT.secondaryCta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-0.5 inline-flex min-h-11 items-center text-[0.8125rem] font-medium text-[var(--a3-ink)]"
                >
                  <span className="relative inline-flex items-center gap-1.5">
                    <span>{HERO_CONTENT.secondaryCta.label}</span>
                    <KineticArrowUpRight />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[3px] h-px bg-current"
                    />
                  </span>
                </a>
              </div>
            </div>

            {/* Desktop/Tablet Reduced-Motion */}
            <div className="relative z-20 mx-auto hidden min-h-svh w-full max-w-[1680px] flex-col justify-between gap-6 px-8 pb-6 pt-28 md:flex lg:px-[5vw]">
              <div className="flex items-start justify-between gap-4">
                <p className="m-0 max-w-[27rem] text-balance font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]">
                  <HeroEditorialCopy
                    ready={ready}
                    reducedMotion={reducedMotion}
                  />
                </p>

                <HeroStatusColumn
                  ready={ready}
                  reducedMotion={reducedMotion}
                  align="end"
                />
              </div>

              <div className="my-auto flex flex-col items-center justify-center py-2">
                <ArchWindowPortal
                  image={HERO_PAVILION_SCENE.image}
                  imageAlt={HERO_PAVILION_SCENE.imageAlt}
                  label={HERO_PAVILION_SCENE.label}
                  springX={springX}
                  springY={springY}
                  onHoverChange={setPortalHovered}
                />
              </div>

              <div className="pb-[0.6vw] select-none">
                <div className="text-center">
                  <HeroWordmark
                    ready={ready}
                    reducedMotion={reducedMotion}
                    className="justify-center text-[min(18.5vw,25svh)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Screen 2 Reduced-Motion Panorama */}
          <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-6 px-5 py-16 sm:px-8 md:py-24 lg:px-[5vw]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--a3-subtle)] md:aspect-[16/9]">
              <img
                src={HERO_PAVILION_SCENE.image}
                alt={HERO_PAVILION_SCENE.imageAlt}
                className="size-full object-cover"
              />
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(to top, color-mix(in srgb, var(--a3-footer-bg) 86%, transparent) 0%, color-mix(in srgb, var(--a3-footer-bg) 30%, transparent) 55%, transparent 100%)",
                }}
                className="absolute inset-x-0 bottom-0 h-[62%] md:hidden"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 text-[var(--a3-footer-ink)] md:hidden">
                <p className="m-0 font-display text-[1.75rem] font-medium leading-[1.12] tracking-[-0.025em]">
                  Built by Three.
                  <br />
                  Shipped as One.
                </p>
                <p className="m-0 text-[0.9375rem] leading-[1.45] text-[var(--a3-footer-ink)]/82">
                  Design, engineering, and product thinking working as a single
                  studio.
                </p>
                <a
                  href="#works"
                  onClick={handleAnchor}
                  className="inline-flex min-h-14 w-full items-center justify-between gap-3 rounded-full bg-[var(--a3-footer-ink)] py-2 pl-6 pr-2 text-[0.9375rem] font-medium text-[var(--a3-footer-bg)]"
                >
                  <span>Explore Selected Works</span>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--a3-footer-bg)] text-[var(--a3-footer-ink)]">
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </a>
              </div>
            </div>

            <div className="hidden flex-row items-end justify-between gap-6 pt-1 md:flex">
              <p className="m-0 max-w-lg font-display text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.32] tracking-[-0.02em] text-[var(--a3-ink)]">
                Built by Three. Shipped as One. Design, engineering, and product
                thinking working as a single studio.
              </p>
              <a
                href="#works"
                onClick={handleAnchor}
                className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-2 pl-5 pr-2 text-sm font-medium text-[var(--a3-on-ink)]"
              >
                <span>Explore Selected Works</span>
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)] transition-colors duration-300 group-hover:bg-[var(--a3-lime)] group-hover:text-[var(--a3-lime-on)]">
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
