import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type PointerEvent, useEffect, useId, useRef, useState } from "react";
import {
  BRAND,
  HERO_CONTENT,
  HERO_PAVILION_SCENE,
} from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { ArchPortalWallSvg, ArchWindowPortal } from "./ArchWindowPortal";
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
          ? "flex flex-col items-end gap-1.5 text-right"
          : "flex flex-col items-start gap-1.5 sm:items-end sm:text-right"
      }
    >
      <div className="overflow-hidden px-3 -mx-3 py-2 -my-1.5">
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

      <div className="overflow-hidden px-1 -mx-1 pb-2 -mb-1">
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
          className={`group relative inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[var(--a3-ink)] transition-colors ${
            isEnd ? "hover:text-[var(--a3-cobalt-ink)]" : ""
          }`}
        >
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
      className={`inline-flex items-start justify-center font-display leading-[0.88] tracking-[-0.048em] text-[var(--a3-ink)] ${className}`}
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
  const { handleAnchor } = useSmoothScroll();
  const [portalHovered, setPortalHovered] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [topRowInactive, setTopRowInactive] = useState(false);
  const [cinemaInteractive, setCinemaInteractive] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const rawClipId = useId();
  const outsideArchClipId = `${rawClipId.replace(/[^a-zA-Z0-9_-]/g, "")}-outside-arch-clip`;

  const navHiddenRef = useRef(false);
  const isZoomingRef = useRef(false);
  const topRowInactiveRef = useRef(false);
  const cinemaInteractiveRef = useRef(false);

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
  const exteriorScaleBase = useTransform(scrollYProgress, [0, 0.92], [1.08, 1.0]);
  const exteriorScale = useTransform(
    () => exteriorScaleBase.get() + portalHoverSpring.get() * 0.032
  );
  const interiorVignetteOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const topRowOpacity = useTransform(scrollYProgress, [0.02, 0.24], [1, 0]);
  const topLeftY = useTransform(scrollYProgress, [0.02, 0.24], [0, -44]);
  const topRightY = useTransform(scrollYProgress, [0.02, 0.24], [0, -24]);

  const wordmarkOpacity = useTransform(scrollYProgress, [0.02, 0.25], [1, 0]);
  const wordmarkY = useTransform(scrollYProgress, [0.02, 0.25], [0, 60]);
  const wordmarkScale = useTransform(scrollYProgress, [0.02, 0.28], [1, 1.045]);

  const railOpacity = useTransform(scrollYProgress, [0.46, 0.64], [0, 1]);
  const railDash0 = useTransform(scrollYProgress, [0.46, 0.82], [1500, 0]);
  const railDash1 = useTransform(scrollYProgress, [0.5, 0.86], [1500, 0]);
  const railDash2 = useTransform(scrollYProgress, [0.54, 0.9], [1500, 0]);
  const railDashes = [railDash0, railDash1, railDash2];

  const scrimOpacity = useTransform(scrollYProgress, [0.58, 0.86], [0, 1]);
  const manifestoRuleScale = useTransform(scrollYProgress, [0.58, 0.84], [0, 1]);
  const leadOpacity = useTransform(scrollYProgress, [0.62, 0.84], [0, 1]);
  const leadY = useTransform(scrollYProgress, [0.62, 0.84], [24, 0]);
  const subOpacity = useTransform(scrollYProgress, [0.68, 0.9], [0, 1]);
  const subY = useTransform(scrollYProgress, [0.68, 0.9], [18, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.66, 0.9], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.66, 0.9], [20, 0]);

  const showHoverWords = portalHovered && !isZooming;

  useEffect(() => {
    portalHoverValue.set(showHoverWords ? 1 : 0);
  }, [showHoverWords, portalHoverValue]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop || reducedMotion) {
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

    const syncProgress = (p: number) => {
      const hideNav = p > 0.02 && p < 0.92;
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
  }, [scrollYProgress, isDesktop, reducedMotion, onPortalZoomChange]);

  const handleEnterPanorama = () => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const targetTop =
      trackEl.offsetTop + trackEl.offsetHeight - window.innerHeight;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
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

  return (
    <section
      id="top"
      aria-label={`${BRAND.name} | ${BRAND.category}`}
      className="relative bg-[var(--a3-bg)]"
    >
      {!reducedMotion ? (
        <div
          ref={trackRef}
          className="relative hidden h-[235vh] bg-[var(--a3-bg)] md:block"
        >
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="sticky top-0 h-svh min-h-[680px] w-full overflow-hidden bg-[var(--a3-bg)]"
          >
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
                    x: exteriorParallaxX,
                    y: exteriorParallaxY,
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
              />
            </div>

            <div
              style={{ clipPath: `url(#${outsideArchClipId})` }}
              className="pointer-events-none absolute inset-0 z-[24]"
            >
              <motion.div
                style={{
                  opacity: wordmarkOpacity,
                  y: wordmarkY,
                  scale: wordmarkScale,
                }}
                className={`absolute inset-x-0 bottom-0 origin-bottom select-none px-[4vw] pb-[1.1vw] ${
                  isZooming ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                <div className="text-center">
                  <HeroWordmark
                    ready={ready}
                    reducedMotion={reducedMotion}
                    className="text-[min(19vw,28svh)] lg:text-[min(18.5vw,28svh)]"
                  />
                </div>
              </motion.div>
            </div>

            <div className="pointer-events-none absolute inset-0 z-[25]">
              <div
                inert={isZooming || topRowInactive}
                className={`absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-[5vw] pt-24 sm:pt-28 ${
                  isZooming || topRowInactive
                    ? "pointer-events-none"
                    : "pointer-events-auto"
                }`}
              >
                <motion.h1
                  style={{ opacity: topRowOpacity, y: topLeftY }}
                  className="m-0 max-w-[27rem] font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]"
                >
                  <HeroEditorialCopy
                    ready={ready}
                    reducedMotion={reducedMotion}
                  />
                </motion.h1>

                <motion.div style={{ opacity: topRowOpacity, y: topRightY }}>
                  <HeroStatusColumn
                    ready={ready}
                    reducedMotion={reducedMotion}
                    align="end"
                  />
                </motion.div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[46%] grid -translate-y-1/2 grid-cols-[1fr_minmax(15rem,23vw)_1fr] items-center px-[5vw]"
              >
                <div className="justify-self-end overflow-hidden py-1.5 pl-4 pr-[clamp(1.5rem,4vw,4.5rem)]">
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
                    className="block select-none font-display text-[clamp(2rem,4vw,3.75rem)] font-light leading-none tracking-[-0.03em]"
                  >
                    Ideas
                  </motion.span>
                </div>

                <div />

                <div className="justify-self-start overflow-hidden py-1.5 pl-[clamp(1.5rem,4vw,4.5rem)] pr-4">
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
                    className="block select-none font-display text-[clamp(2rem,4vw,3.75rem)] font-light leading-none tracking-[-0.03em]"
                  >
                    Motion.
                  </motion.span>
                </div>
              </div>
            </div>

            <button
              type="button"
              tabIndex={isZooming ? -1 : 0}
              onMouseEnter={() => setPortalHovered(true)}
              onMouseLeave={() => setPortalHovered(false)}
              onFocus={() => setPortalHovered(true)}
              onBlur={() => setPortalHovered(false)}
              onClick={handleEnterPanorama}
              aria-label="Enter the architectural pavilion panorama"
              className={`absolute left-1/2 top-[46%] z-30 aspect-[300/430] w-[clamp(12rem,20.5vw,18.5rem)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-t-full border-0 bg-transparent p-0 focus-visible:outline-offset-6 ${
                isZooming ? "pointer-events-none" : "pointer-events-auto"
              }`}
            />

            <motion.svg
              viewBox="0 0 1200 400"
              fill="none"
              aria-hidden="true"
              style={{ opacity: railOpacity }}
              className="pointer-events-none absolute -right-[6%] top-[10%] z-30 w-[70%] max-w-4xl text-[var(--a3-footer-bg)]/15"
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
                  "linear-gradient(to top, color-mix(in srgb, var(--a3-footer-bg) 72%, transparent) 0%, color-mix(in srgb, var(--a3-footer-bg) 26%, transparent) 55%, transparent 100%)",
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[44%]"
            />

            <div
              inert={!cinemaInteractive}
              className={`absolute inset-x-0 bottom-0 z-30 px-[5vw] pb-[5vh] text-[var(--a3-footer-ink)] ${
                cinemaInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <motion.div
                aria-hidden="true"
                style={{ scaleX: manifestoRuleScale }}
                className="mb-6 h-px w-full origin-left bg-[var(--a3-footer-ink)]/25"
              />

              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-lg">
                  <motion.p
                    style={{ opacity: leadOpacity, y: leadY }}
                    className="m-0 font-display text-[clamp(1.35rem,2.15vw,2rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--a3-footer-ink)]"
                  >
                    Built by Three. Shipped as One.
                  </motion.p>
                  <motion.p
                    style={{ opacity: subOpacity, y: subY }}
                    className="m-0 mt-2 font-display text-[clamp(1rem,1.35vw,1.25rem)] font-normal leading-[1.42] tracking-[-0.012em] text-[var(--a3-footer-ink)]/82"
                  >
                    Design, engineering, and product thinking working as a single
                    studio.
                  </motion.p>
                </div>

                <motion.div style={{ opacity: ctaOpacity, y: ctaY }}>
                  <MagneticButton strength={0.2}>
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
                      className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--a3-footer-ink)] py-2 pl-5 pr-2 text-sm font-medium text-[var(--a3-footer-bg)] transition-colors hover:opacity-95"
                    >
                      <span>Explore Selected Works</span>
                      <span className="relative inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-[var(--a3-footer-bg)] text-[var(--a3-footer-ink)] transition-colors duration-300 group-hover:bg-[var(--a3-lime)] group-hover:text-[var(--a3-lime-on)]">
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
      ) : null}

      <div className={reducedMotion ? "block" : "md:hidden"}>
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex h-svh min-h-[680px] flex-col justify-between overflow-hidden bg-[var(--a3-bg)] px-[5vw] pb-[2vw] pt-24 sm:pt-28"
        >
          <HeroQuietWall
            ready={ready}
            hovered={portalHovered}
            springX={springX}
            springY={springY}
          />

          <div className="relative z-20 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-start">
            <h1 className="m-0 max-w-[27rem] font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]">
              <HeroEditorialCopy ready={ready} reducedMotion={reducedMotion} />
            </h1>

            <HeroStatusColumn
              ready={ready}
              reducedMotion={reducedMotion}
              align="responsive"
            />
          </div>

          <div className="pointer-events-none relative z-30 my-auto flex flex-col items-center justify-center">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.84, y: 24 }}
              animate={
                ready || reducedMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.84, y: 24 }
              }
              transition={{
                duration: 0.88,
                delay: 0.14,
                ease: STUDIO_EASE,
              }}
              className="pointer-events-auto"
            >
              <ArchWindowPortal
                image={HERO_PAVILION_SCENE.image}
                imageAlt={HERO_PAVILION_SCENE.imageAlt}
                label={HERO_PAVILION_SCENE.label}
                springX={springX}
                springY={springY}
                onHoverChange={setPortalHovered}
              />
            </motion.div>
          </div>

          <div className="relative z-20 -mx-[1vw] pb-[0.6vw] select-none">
            <div className="text-center">
              <HeroWordmark
                ready={ready}
                reducedMotion={reducedMotion}
                className="pointer-events-auto text-[min(21vw,24svh)] sm:text-[min(19.5vw,25svh)]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 px-[5vw] py-16 md:py-24">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: STUDIO_EASE }}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--a3-subtle)] md:aspect-[16/9]"
          >
            <img
              src={HERO_PAVILION_SCENE.image}
              alt={HERO_PAVILION_SCENE.imageAlt}
              className="size-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: STUDIO_EASE }}
            className="flex flex-col items-start gap-4 pt-1 md:flex-row md:items-end md:justify-between"
          >
            <p className="m-0 max-w-lg text-[0.9375rem] leading-[1.58] text-[var(--a3-soft)] md:font-display md:text-[clamp(1.25rem,2vw,1.75rem)] md:leading-[1.32] md:tracking-[-0.02em] md:text-[var(--a3-ink)]">
              Built by Three. Shipped as One. Design, engineering, and product
              thinking working as a single studio.
            </p>
            <motion.a
              href="#works"
              onClick={handleAnchor}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-2 pl-4 pr-2 text-xs font-medium text-[var(--a3-on-ink)] md:text-sm"
            >
              <span>Explore Selected Works</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)] transition-colors duration-300 group-hover:bg-[var(--a3-lime)] group-hover:text-[var(--a3-lime-on)] md:size-7">
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
