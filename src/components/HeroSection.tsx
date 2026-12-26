import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import {
  BRAND,
  HERO_CONTENT,
  HERO_DECK_CARDS,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { MaskedLineReveal, STUDIO_EASE } from "./MotionPrimitives";

interface HeroSectionProps {
  ready?: boolean;
}

const FAN_OFFSETS = [
  { rotate: 0, x: 0, y: 0, scale: 1, z: 40 },
  { rotate: -6.5, x: -24, y: 10, scale: 0.96, z: 30 },
  { rotate: 5.5, x: 24, y: 14, scale: 0.93, z: 20 },
  { rotate: -2.5, x: -8, y: -12, scale: 0.9, z: 10 },
] as const;

export function HeroSection({ ready = true }: HeroSectionProps) {
  const [frontIndex, setFrontIndex] = useState(0);
  const [deckPaused, setDeckPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const dragStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springX = useSpring(px, { stiffness: 140, damping: 24, mass: 0.5 });
  const springY = useSpring(py, { stiffness: 140, damping: 24, mass: 0.5 });
  const backX = useTransform(springX, [-1, 1], [-14, 14]);
  const backY = useTransform(springY, [-1, 1], [-10, 10]);
  const frontX = useTransform(springX, [-1, 1], [-7, 7]);
  const frontY = useTransform(springY, [-1, 1], [-5, 5]);

  const total = HERO_DECK_CARDS.length;
  const activeCard = HERO_DECK_CARDS[frontIndex];

  useEffect(() => {
    if (!ready || reducedMotion || deckPaused) return;
    const timer = window.setInterval(() => {
      setFrontIndex((prev) => (prev + 1) % total);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [ready, reducedMotion, deckPaused, total]);

  const handleCycle = (direction = 1) => {
    setFrontIndex((prev) => (prev + direction + total) % total);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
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

      {/* Center Auto-Shuffling Fanned Card Stack (pauses softly on hover) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={
          ready
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.94, y: 18 }
        }
        transition={{ duration: 0.78, delay: 0.14, ease: STUDIO_EASE }}
        className="pointer-events-none relative z-30 my-auto flex flex-col items-center justify-center"
      >
        <button
          type="button"
          onMouseEnter={() => setDeckPaused(true)}
          onMouseLeave={() => setDeckPaused(false)}
          onFocus={() => setDeckPaused(true)}
          onBlur={() => setDeckPaused(false)}
          onPointerDown={(event) => {
            dragStartX.current = event.clientX;
            didSwipe.current = false;
          }}
          onPointerUp={(event) => {
            if (dragStartX.current === null) return;
            const delta = event.clientX - dragStartX.current;
            dragStartX.current = null;
            if (Math.abs(delta) > 36) {
              didSwipe.current = true;
              handleCycle(delta < 0 ? 1 : -1);
            }
          }}
          onClick={() => {
            if (didSwipe.current) {
              didSwipe.current = false;
              return;
            }
            handleCycle(1);
          }}
          aria-label={`Studio highlight ${activeCard.index} of 0${total}: ${activeCard.label}`}
          className="group pointer-events-auto relative aspect-[3/4] w-[clamp(11.5rem,21vw,19rem)] cursor-pointer touch-pan-y border-0 bg-transparent p-0 focus-visible:outline-offset-8"
        >
          {HERO_DECK_CARDS.map((card, i) => {
            const slot = (i - frontIndex + total) % total;
            const offset = FAN_OFFSETS[slot];
            const isFront = slot === 0;

            return (
              <motion.div
                key={card.id}
                style={{
                  zIndex: offset.z,
                  x: reducedMotion ? 0 : isFront ? frontX : backX,
                  y: reducedMotion ? 0 : isFront ? frontY : backY,
                }}
                initial={false}
                animate={{
                  rotate: offset.rotate,
                  scale: offset.scale,
                  translateX: offset.x,
                  translateY: offset.y,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 24, mass: 0.7 }
                }
                className="absolute inset-0 overflow-hidden rounded-2xl bg-[var(--a3-surface)] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.28)] ring-1 ring-black/8 dark:ring-white/10"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  draggable={false}
                  loading={isFront ? "eager" : "lazy"}
                  className={`size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFront ? "group-hover:scale-[1.03]" : ""
                  }`}
                />
                {!isFront ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/10"
                  />
                ) : null}
              </motion.div>
            );
          })}
        </button>

        {/* Quiet Plate Counter (No Shuffle Instruction Hints) */}
        <div className="pointer-events-auto mt-5 flex items-center gap-3 text-xs text-[var(--a3-mute)]">
          <span className="tabular-nums text-[var(--a3-ink)]">
            {activeCard.index} / 0{total}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-6 bg-[var(--a3-line-strong)]"
          />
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
