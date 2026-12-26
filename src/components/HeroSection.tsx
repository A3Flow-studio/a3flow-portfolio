import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { type PointerEvent, useEffect, useState } from "react";
import {
  BRAND,
  HERO_CONTENT,
  HERO_DECK_CARDS,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { ArchWindowPortal } from "./ArchWindowPortal";
import { HeroQuietWall } from "./HeroQuietWall";
import { MaskedLineReveal, STUDIO_EASE } from "./MotionPrimitives";

interface HeroSectionProps {
  ready?: boolean;
}

const CYCLE_MS = 3600;

export function HeroSection({ ready = true }: HeroSectionProps) {
  const [frontIndex, setFrontIndex] = useState(0);
  const [portalHovered, setPortalHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springX = useSpring(px, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(py, { stiffness: 120, damping: 24, mass: 0.6 });

  const total = HERO_DECK_CARDS.length;
  const activeCard = HERO_DECK_CARDS[frontIndex];

  useEffect(() => {
    if (!ready || reducedMotion || portalHovered) return;
    const timer = window.setInterval(() => {
      setFrontIndex((prev) => (prev + 1) % total);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [ready, reducedMotion, portalHovered, total]);

  const handleCycle = (direction = 1) => {
    setFrontIndex((prev) => (prev + direction + total) % total);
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
      aria-label={`${BRAND.name} — ${BRAND.category}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[680px] h-svh flex-col justify-between overflow-hidden bg-[var(--a3-bg)] px-[5vw] pb-[2vw] pt-24 sm:pt-28"
    >
      {/* Pure Quiet Plaster Wall & Editorial Hover Reveal */}
      <HeroQuietWall
        ready={ready}
        hovered={portalHovered}
        springX={springX}
        springY={springY}
      />

      {/* Top Editorial Row */}
      <div className="relative z-20 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-start">
        <h1 className="m-0 max-w-[27rem] font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]">
          <MaskedLineReveal active={ready} delay={0.08}>
            <strong className="font-semibold">{HERO_CONTENT.introPrefix}</strong>
            <span className="text-[var(--a3-soft)]">{HERO_CONTENT.introBody}</span>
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

      {/* Center Flush-In-Wall Arch Window (1-Point Inside-Out Perspective) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.8, delay: 0.14, ease: STUDIO_EASE }}
        className="pointer-events-none relative z-30 my-auto flex flex-col items-center justify-center"
      >
        <div className="pointer-events-auto">
          <ArchWindowPortal
            activeCard={activeCard}
            total={total}
            springX={springX}
            springY={springY}
            onHoverChange={setPortalHovered}
            onCycle={handleCycle}
          />
        </div>

        {/* Quiet Museum Plate Index + Auto-Cycle Hairline Progress */}
        <div className="pointer-events-auto mt-5 flex items-center gap-3 text-xs text-[var(--a3-mute)]">
          <span className="tabular-nums text-[var(--a3-ink)]">
            {activeCard.index} / 0{total}
          </span>
          <span
            aria-hidden="true"
            className="relative h-px w-10 overflow-hidden bg-[var(--a3-line-strong)]/45"
          >
            {ready && !reducedMotion && !portalHovered ? (
              <motion.span
                key={`prog-${frontIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                className="block size-full origin-left bg-[var(--a3-ink)]"
              />
            ) : (
              <span className="block size-full bg-[var(--a3-ink)]/65" />
            )}
          </span>
          <span>{activeCard.label}</span>
        </div>
      </motion.div>

      {/* Bottom Interactive Monumental Wordmark (Per-Glyph Bold 700 -> Regular 400 on Hover) */}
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
    </section>
  );
}
