import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "../lib/motion";
import { MagneticButton } from "./MotionPrimitives";
import { useSmoothScroll } from "./SmoothScrollProvider";

const WATERMARK_RAILS = [
  "M 0 360 L 240 120 Q 290 70 370 70 L 1200 70",
  "M 120 360 L 310 170 Q 350 130 415 130 L 1200 130",
  "M 240 360 L 380 220 Q 410 190 460 190 L 1200 190",
] as const;

export function StudioReelSection() {
  const { handleAnchor } = useSmoothScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const widthVw = useTransform(smooth, [0, 0.85], ["20vw", "100vw"]);
  const heightVh = useTransform(smooth, [0, 0.85], ["14vh", "100vh"]);
  const topPct = useTransform(smooth, [0, 0.85], ["43%", "0%"]);
  const radiusPx = useTransform(smooth, [0, 0.85], [160, 0]);
  const imgScale = useTransform(smooth, [0, 1], [1.08, 1]);

  const textFade = useTransform(smooth, [0, 0.36], [1, 0]);
  const topLineY = useTransform(smooth, [0, 0.55], [0, -110]);
  const botLineY = useTransform(smooth, [0, 0.55], [0, 110]);

  const railDashOffset = useTransform(smooth, [0.4, 0.92], [1500, 0]);
  const captionOpacity = useTransform(smooth, [0.62, 0.9], [0, 1]);
  const captionY = useTransform(smooth, [0.62, 0.9], [20, 0]);

  return (
    <section aria-label="Studio reel" className="relative bg-[var(--a3-bg)]">
      {/* Mobile Uncluttered Showcase */}
      <div className="flex flex-col gap-8 px-[5vw] py-20 md:hidden">
        <h2 className="m-0 text-center font-display text-[clamp(2.75rem,12vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.035em] text-[var(--a3-ink)]">
          Ideas in{" "}
          <span className="font-light text-[var(--a3-mute)]">Motion.</span>
        </h2>

        <div className="flex flex-col gap-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--a3-footer-bg)]">
            <img
              src="/images/studio-reel.jpg"
              alt="Sunlit minimalist European creative technology studio interior with clean shadows across a worktable"
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-4 pt-1">
            <p className="m-0 max-w-md text-[0.9375rem] leading-[1.58] text-[var(--a3-soft)]">
              Built by Three. Shipped as One. Design, engineering, and product
              thinking working as a single studio.
            </p>
            <a
              href="#works"
              onClick={handleAnchor}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-2 pl-4 pr-2 text-xs font-medium text-[var(--a3-on-ink)]"
            >
              <span>Explore Selected Works</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)]">
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Scroll-Expanding Capsule -> Full-Bleed Cinema */}
      <div
        ref={trackRef}
        className={`hidden md:block ${
          reducedMotion ? "h-auto px-[5vw] py-24" : "h-[230vh]"
        }`}
      >
        <div
          className={
            reducedMotion
              ? "relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[var(--a3-footer-bg)]"
              : "sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
          }
        >
          {/* Centered Monumental Split Headline */}
          {!reducedMotion ? (
            <motion.h2
              style={{ opacity: textFade }}
              className="pointer-events-none absolute inset-0 z-10 m-0 flex flex-col items-center justify-center px-[5vw] text-center font-display text-[clamp(3.25rem,8vw,7.25rem)] font-medium leading-[0.9] tracking-[-0.038em] text-[var(--a3-ink)]"
            >
              <motion.span
                style={{ y: topLineY }}
                className="block whitespace-nowrap"
              >
                Ideas in
              </motion.span>
              {/* Exact slot height reserved for centered expanding studio capsule */}
              <span aria-hidden="true" className="block h-[20vh] shrink-0" />
              <motion.span
                style={{ y: botLineY }}
                className="block font-light text-[var(--a3-mute)]"
              >
                Motion.
              </motion.span>
            </motion.h2>
          ) : null}

          {/* Expanding Studio Capsule */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    width: widthVw,
                    height: heightVh,
                    top: topPct,
                    borderRadius: radiusPx,
                  }
            }
            className={
              reducedMotion
                ? "relative size-full overflow-hidden"
                : "absolute left-1/2 z-20 -translate-x-1/2 overflow-hidden bg-[var(--a3-footer-bg)] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] will-change-[width,height,top,border-radius]"
            }
          >
            <motion.img
              src="/images/studio-reel.jpg"
              alt="Sunlit minimalist European creative technology studio interior with clean geometric shadows"
              className="size-full object-cover"
              style={reducedMotion ? undefined : { scale: imgScale }}
            />

            {/* Animated 3-Stroke A3Flow Architectural Watermark */}
            <svg
              viewBox="0 0 1200 400"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -right-[6%] top-[10%] w-[70%] max-w-4xl text-white/25"
            >
              {WATERMARK_RAILS.map((d) => (
                <motion.path
                  key={d}
                  d={d}
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="1500 2000"
                  style={
                    reducedMotion
                      ? undefined
                      : { strokeDashoffset: railDashOffset }
                  }
                />
              ))}
            </svg>

            {/* Bottom Scrim & Manifesto Overlay */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: reducedMotion ? 1 : captionOpacity }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/16 to-transparent"
            />
            <motion.div
              style={{
                opacity: reducedMotion ? 1 : captionOpacity,
                y: reducedMotion ? 0 : captionY,
              }}
              className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-6 px-[5vw] pb-[5vh] text-white"
            >
              <p className="m-0 max-w-lg font-display text-[clamp(1.25rem,2vw,1.875rem)] font-normal leading-[1.3] tracking-[-0.02em] text-white/95">
                Built by Three. Shipped as One. Design, engineering, and product
                thinking working as a single studio.
              </p>

              <MagneticButton strength={0.2}>
                <a
                  href="#works"
                  onClick={handleAnchor}
                  className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-medium text-[#111111] transition-transform hover:scale-[1.02]"
                >
                  <span>Explore Selected Works</span>
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#111111] text-white">
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </a>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
