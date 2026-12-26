import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import {
  BRAND,
  HERO_CONTENT,
  type HeroDeckCard,
  HERO_PAVILION_SCENE,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { ArchPortalWallSvg, ArchWindowPortal } from "./ArchWindowPortal";
import { HeroQuietWall } from "./HeroQuietWall";
import {
  MagneticButton,
  MaskedLineReveal,
  STUDIO_EASE,
} from "./MotionPrimitives";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface HeroSectionProps {
  ready?: boolean;
  onPortalZoomChange?: (zooming: boolean) => void;
}

const PAVILION_CARD: HeroDeckCard = {
  id: "pavilion-panorama",
  index: "01",
  label: HERO_PAVILION_SCENE.label,
  image: HERO_PAVILION_SCENE.image,
  imageAlt: HERO_PAVILION_SCENE.imageAlt,
};

const WATERMARK_RAILS = [
  "M 0 360 L 240 120 Q 290 70 370 70 L 1200 70",
  "M 120 360 L 310 170 Q 350 130 415 130 L 1200 130",
  "M 240 360 L 380 220 Q 410 190 460 190 L 1200 190",
] as const;

export function HeroSection({
  ready = true,
  onPortalZoomChange,
}: HeroSectionProps) {
  const { handleAnchor } = useSmoothScroll();
  const [portalHovered, setPortalHovered] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [cinemaInteractive, setCinemaInteractive] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const navHiddenRef = useRef(false);
  const isZoomingRef = useRef(false);
  const cinemaInteractiveRef = useRef(false);

  /* Smooth pointer spring solely for tactile inside-looking-out window parallax */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springX = useSpring(px, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(py, { stiffness: 120, damping: 24, mass: 0.6 });

  /* Direct 1:1 scroll progress (no double-smoothing spring on top of Lenis) */
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  /* Layer 1: Single continuous full-bleed exterior panorama (zero swap, zero gap) */
  const exteriorParallaxX = useTransform(springX, [-1, 1], [14, -14]);
  const exteriorParallaxY = useTransform(springY, [-1, 1], [10, -10]);
  const exteriorScale = useTransform(scrollYProgress, [0, 0.92], [1.08, 1.0]);
  const interiorVignetteOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  /* Layer 2: Carved plaster wall apron expanding past viewport edges */
  const wallScale = useTransform(
    scrollYProgress,
    [0, 0.22, 0.45, 0.68, 0.84],
    [1, 1.5, 2.9, 6.5, 12.8]
  );
  const wallY = useTransform(scrollYProgress, [0, 0.5], ["0%", "4%"]);
  const wallOpacity = useTransform(scrollYProgress, [0.76, 0.86], [1, 0]);

  /* Layer 3: Surrounding Hero UI receding cleanly as camera walks outside */
  const topRowOpacity = useTransform(scrollYProgress, [0.02, 0.24], [1, 0]);
  const topRowY = useTransform(scrollYProgress, [0.02, 0.24], [0, -34]);
  const captionHintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0.02, 0.25], [1, 0]);
  const wordmarkY = useTransform(scrollYProgress, [0.02, 0.25], [0, 52]);

  /* Layer 4: Full panorama watermark rails, bottom scrim, manifesto & CTA */
  const railOpacity = useTransform(scrollYProgress, [0.46, 0.64], [0, 1]);
  const railDashOffset = useTransform(scrollYProgress, [0.5, 0.88], [1500, 0]);
  const scrimOpacity = useTransform(scrollYProgress, [0.58, 0.86], [0, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.64, 0.88], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.64, 0.88], [20, 0]);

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

  const showHoverWords = portalHovered && !isZooming;

  return (
    <section
      id="top"
      aria-label={`${BRAND.name} — ${BRAND.category}`}
      className="relative bg-[var(--a3-bg)]"
    >
      {/* Desktop Sticky Continuous Exterior Portal Zoom (Option 1B-2) */}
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
            {/* Layer 1: Single Full-Bleed Exterior Panorama from 0% to 100% */}
            <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[var(--a3-subtle)]">
              <motion.div
                style={{ x: exteriorParallaxX, y: exteriorParallaxY }}
                className="absolute -inset-[3%] will-change-transform"
              >
                <motion.div
                  initial={reducedMotion ? false : { scale: 1.05 }}
                  animate={{ scale: ready ? 1 : 1.05 }}
                  transition={{ duration: 0.85, ease: STUDIO_EASE }}
                  className="size-full will-change-transform"
                >
                  <motion.img
                    src={HERO_PAVILION_SCENE.image}
                    alt={HERO_PAVILION_SCENE.imageAlt}
                    draggable={false}
                    style={{ scale: exteriorScale }}
                    className="size-full object-cover object-center will-change-transform"
                  />
                </motion.div>
              </motion.div>

              {/* Soft overcast window daylight falloff fading as you step outside */}
              <motion.div
                aria-hidden="true"
                style={{
                  opacity: interiorVignetteOpacity,
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 34%, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.08) 100%)",
                }}
                className="absolute inset-0"
              />
            </div>

            {/* Layer 2: Carved Plaster Wall Apron + Roman Arch Reveal (always scale:1, opacity:1 from frame 0) */}
            <motion.div
              aria-hidden="true"
              style={{
                scale: wallScale,
                y: wallY,
                opacity: wallOpacity,
              }}
              className="pointer-events-none absolute left-1/2 top-[46%] z-20 aspect-[300/430] w-[clamp(12rem,20.5vw,18.5rem)] -translate-x-1/2 -translate-y-1/2 will-change-[transform,opacity]"
            >
              <ArchPortalWallSvg springX={springX} springY={springY} />
            </motion.div>

            {/* Layer 3: Surrounding Hero Editorial UI (recedes gracefully on scroll) */}
            <div className="pointer-events-none absolute inset-0 z-[25]">
              {/* Top Editorial Row */}
              <motion.div
                style={{ opacity: topRowOpacity, y: topRowY }}
                className={`absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-[5vw] pt-24 sm:pt-28 will-change-[opacity,transform] ${
                  isZooming ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                <h1 className="m-0 max-w-[27rem] font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]">
                  <MaskedLineReveal active={ready} delay={0.08}>
                    <strong className="font-semibold">
                      {HERO_CONTENT.introPrefix}
                    </strong>
                    <span className="text-[var(--a3-soft)]">
                      {HERO_CONTENT.introBody}
                    </span>
                  </MaskedLineReveal>
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={
                    ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                  }
                  transition={{ duration: 0.65, delay: 0.2, ease: STUDIO_EASE }}
                  className="flex flex-col items-end gap-1.5 text-right"
                >
                  <p className="m-0 text-xs tracking-[0.02em] text-[var(--a3-mute)]">
                    {HERO_CONTENT.availability}
                  </p>
                  <a
                    href={HERO_CONTENT.secondaryCta.href}
                    target="_blank"
                    rel="noreferrer"
                    className="a3-link-line text-[0.8125rem] font-medium text-[var(--a3-ink)]"
                  >
                    <span>{HERO_CONTENT.secondaryCta.label}</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </motion.div>
              </motion.div>

              {/* Flanking Quiet Editorial Hover Reveal ("Ideas" / "Motion.") */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[46%] grid -translate-y-1/2 grid-cols-[1fr_minmax(15rem,23vw)_1fr] items-center px-[5vw]"
              >
                <div className="justify-self-end overflow-hidden pr-[clamp(1.5rem,4vw,4.5rem)]">
                  <motion.span
                    initial={false}
                    animate={{
                      opacity: showHoverWords ? 1 : 0,
                      y: showHoverWords ? "0%" : "105%",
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

                <div className="justify-self-start overflow-hidden pl-[clamp(1.5rem,4vw,4.5rem)]">
                  <motion.span
                    initial={false}
                    animate={{
                      opacity: showHoverWords ? 1 : 0,
                      y: showHoverWords ? "0%" : "105%",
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

              {/* Non-scaling spacer wrapper guaranteeing zero overlap below Arch Window sill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[46%] aspect-[300/430] w-[clamp(12rem,20.5vw,18.5rem)] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  style={{ opacity: captionHintOpacity }}
                  className="absolute left-1/2 top-full mt-4 -translate-x-1/2 will-change-opacity"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={
                      ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                    }
                    transition={{
                      duration: 0.55,
                      delay: 0.12,
                      ease: STUDIO_EASE,
                    }}
                    className="flex items-center gap-2.5 whitespace-nowrap text-xs tracking-[0.02em] text-[var(--a3-mute)]"
                  >
                    <span className="h-px w-5 bg-[var(--a3-line-strong)]" />
                    <span>{HERO_PAVILION_SCENE.caption}</span>
                  </motion.div>
                </motion.div>
              </div>

              {/* Bottom Interactive Monumental Wordmark */}
              <motion.div
                style={{ opacity: wordmarkOpacity, y: wordmarkY }}
                className={`absolute inset-x-0 bottom-0 select-none overflow-hidden px-[4vw] pb-[1.4vw] will-change-[opacity,transform] ${
                  isZooming ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                <MaskedLineReveal active={ready} delay={0.22}>
                  <div className="text-center">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-start justify-center font-display text-[20vw] leading-[0.82] tracking-[-0.048em] text-[var(--a3-ink)] lg:text-[18.8vw]"
                    >
                      {"A3Flow".split("").map((char, idx) => (
                        <span
                          key={`${char}-${idx}`}
                          className="a3-hero-glyph inline-block cursor-default"
                        >
                          {char}
                        </span>
                      ))}
                      <span className="ml-[0.04em] inline-block align-top text-[0.34em] font-medium leading-[1.35]">
                        ®
                      </span>
                    </span>
                  </div>
                </MaskedLineReveal>
              </motion.div>
            </div>

            {/* Layer 4: Interactive Arch Hit-Target + Full Panorama Overlay */}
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

            {/* Subtle 3-Stroke A3Flow Architectural Watermark Rails in upper-right pale sky */}
            <motion.svg
              viewBox="0 0 1200 400"
              fill="none"
              aria-hidden="true"
              style={{ opacity: railOpacity }}
              className="pointer-events-none absolute -right-[6%] top-[10%] z-30 w-[70%] max-w-4xl text-[#111111]/15"
            >
              {WATERMARK_RAILS.map((d) => (
                <motion.path
                  key={d}
                  d={d}
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="1500 2000"
                  style={{ strokeDashoffset: railDashOffset }}
                />
              ))}
            </motion.svg>

            {/* Refined Bottom Scrim (keeps pavilion & overcast sky bright and luminous) */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: scrimOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[42%] bg-gradient-to-t from-[#0B0B0D]/68 via-[#0B0B0D]/24 to-transparent"
            />

            {/* Full Panorama Manifesto & Primary Works CTA */}
            <motion.div
              style={{ opacity: captionOpacity, y: captionY }}
              className={`absolute inset-x-0 bottom-0 z-30 flex flex-wrap items-end justify-between gap-6 px-[5vw] pb-[5vh] text-white will-change-[opacity,transform] ${
                cinemaInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <p className="m-0 max-w-lg font-display text-[clamp(1.25rem,2vw,1.875rem)] font-normal leading-[1.3] tracking-[-0.02em] text-white/95">
                Built by Three. Shipped as One. Design, engineering, and product
                thinking working as a single studio.
              </p>

              <MagneticButton strength={0.2}>
                <a
                  href="#works"
                  onClick={handleAnchor}
                  tabIndex={cinemaInteractive ? 0 : -1}
                  className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-medium text-[#111111] transition-transform hover:scale-[1.02]"
                >
                  <span>Explore Selected Works</span>
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#111111] text-white">
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      ) : null}

      {/* Mobile & Reduced-Motion Clean Static Hero + Matching Pavilion Panorama */}
      <div className={reducedMotion ? "block" : "md:hidden"}>
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex min-h-[680px] h-svh flex-col justify-between overflow-hidden bg-[var(--a3-bg)] px-[5vw] pb-[2vw] pt-24 sm:pt-28"
        >
          <HeroQuietWall
            ready={ready}
            hovered={portalHovered}
            springX={springX}
            springY={springY}
          />

          <div className="relative z-20 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-start">
            <h1 className="m-0 max-w-[27rem] font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]">
              <MaskedLineReveal active={ready} delay={0.08}>
                <strong className="font-semibold">
                  {HERO_CONTENT.introPrefix}
                </strong>
                <span className="text-[var(--a3-soft)]">
                  {HERO_CONTENT.introBody}
                </span>
              </MaskedLineReveal>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.65, delay: 0.2, ease: STUDIO_EASE }}
              className="flex flex-col items-start gap-1.5 sm:items-end sm:text-right"
            >
              <p className="m-0 text-xs tracking-[0.02em] text-[var(--a3-mute)]">
                {HERO_CONTENT.availability}
              </p>
              <a
                href={HERO_CONTENT.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="a3-link-line text-[0.8125rem] font-medium text-[var(--a3-ink)]"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </motion.div>
          </div>

          <div className="pointer-events-none relative z-30 my-auto flex flex-col items-center justify-center">
            <div className="pointer-events-auto">
              <ArchWindowPortal
                activeCard={PAVILION_CARD}
                total={1}
                springX={springX}
                springY={springY}
                onHoverChange={setPortalHovered}
                onCycle={() => {}}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.55, delay: 0.12, ease: STUDIO_EASE }}
              className="mt-4 flex items-center gap-2.5 text-xs tracking-[0.02em] text-[var(--a3-mute)]"
            >
              <span className="h-px w-5 bg-[var(--a3-line-strong)]" />
              <span>{HERO_PAVILION_SCENE.caption}</span>
            </motion.div>
          </div>

          <div className="relative z-20 -mx-[1vw] -mb-[0.6vw] select-none overflow-hidden">
            <MaskedLineReveal active={ready} delay={0.22}>
              <div className="text-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-auto inline-flex items-start justify-center font-display text-[21.5vw] leading-[0.82] tracking-[-0.048em] text-[var(--a3-ink)] sm:text-[20vw] lg:text-[18.8vw]"
                >
                  {"A3Flow".split("").map((char, idx) => (
                    <span
                      key={`${char}-${idx}`}
                      className="a3-hero-glyph inline-block cursor-default"
                    >
                      {char}
                    </span>
                  ))}
                  <span className="ml-[0.04em] inline-block align-top text-[0.34em] font-medium leading-[1.35]">
                    ®
                  </span>
                </span>
              </div>
            </MaskedLineReveal>
          </div>
        </div>

        {/* Uncluttered Pavilion Panorama Showcase directly below */}
        <div className="flex flex-col gap-6 px-[5vw] py-16 md:py-24">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--a3-subtle)] md:aspect-[16/9]">
            <img
              src={HERO_PAVILION_SCENE.image}
              alt={HERO_PAVILION_SCENE.imageAlt}
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-4 pt-1 md:flex-row md:items-end md:justify-between">
            <p className="m-0 max-w-lg text-[0.9375rem] leading-[1.58] text-[var(--a3-soft)] md:font-display md:text-[clamp(1.25rem,2vw,1.75rem)] md:leading-[1.32] md:tracking-[-0.02em] md:text-[var(--a3-ink)]">
              Built by Three. Shipped as One. Design, engineering, and product
              thinking working as a single studio.
            </p>
            <a
              href="#works"
              onClick={handleAnchor}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-2 pl-4 pr-2 text-xs font-medium text-[var(--a3-on-ink)] md:text-sm"
            >
              <span>Explore Selected Works</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)] md:size-7">
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
