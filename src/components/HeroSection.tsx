import { ArrowUpRight } from "lucide-react";
import { type PointerEvent, useState } from "react";
import {
  BRAND,
  HERO_CONTENT,
  HERO_DECK_CARDS,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";

const FAN_OFFSETS = [
  { rotate: 0, x: 0, y: 0, scale: 1, z: 40 },
  { rotate: -6.5, x: -24, y: 10, scale: 0.96, z: 30 },
  { rotate: 5.5, x: 24, y: 14, scale: 0.93, z: 20 },
  { rotate: -2.5, x: -8, y: -12, scale: 0.9, z: 10 },
] as const;

export function HeroSection() {
  const [frontIndex, setFrontIndex] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const total = HERO_DECK_CARDS.length;
  const activeCard = HERO_DECK_CARDS[frontIndex];

  const handleCycle = () => {
    setFrontIndex((prev) => (prev + 1) % total);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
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
        <h1 className="m-0 max-w-[26rem] font-display text-[clamp(1.0625rem,1.45vw,1.35rem)] font-normal leading-[1.38] tracking-[-0.015em] text-[var(--a3-ink)]">
          <strong className="font-semibold">{HERO_CONTENT.introPrefix}</strong>
          <span className="text-[var(--a3-soft)]">{HERO_CONTENT.introBody}</span>
        </h1>

        <div className="flex flex-col items-start gap-1.5 sm:items-end sm:text-right">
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
        </div>
      </div>

      {/* Center Interactive Fanned Card Stack */}
      <div className="pointer-events-none relative z-30 my-auto flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={handleCycle}
          aria-label={`Cycle studio deck — showing ${activeCard.index} of 0${total}: ${activeCard.label}`}
          className="group pointer-events-auto relative aspect-[3/4] w-[clamp(11.5rem,21vw,19rem)] cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-offset-8"
        >
          {HERO_DECK_CARDS.map((card, i) => {
            const slot = (i - frontIndex + total) % total;
            const offset = FAN_OFFSETS[slot];
            const depthFactor = slot === 0 ? 1 : 0.45 + slot * 0.15;
            const px = reducedMotion ? 0 : parallax.x * 10 * depthFactor;
            const py = reducedMotion ? 0 : parallax.y * 8 * depthFactor;
            const isFront = slot === 0;

            return (
              <div
                key={card.id}
                style={{
                  zIndex: offset.z,
                  transform: `translate3d(${offset.x + px}px, ${offset.y + py}px, 0) rotate(${offset.rotate}deg) scale(${offset.scale})`,
                  transition: reducedMotion
                    ? "none"
                    : "transform 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                }}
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
              </div>
            );
          })}
        </button>

        {/* Quiet Deck Indicator */}
        <div className="pointer-events-auto mt-5 flex items-center gap-3 text-xs text-[var(--a3-mute)]">
          <span className="tabular-nums text-[var(--a3-ink)]">
            {activeCard.index} / 0{total}
          </span>
          <span aria-hidden="true" className="h-px w-6 bg-[var(--a3-line-strong)]" />
          <span>{activeCard.label}</span>
          <span className="hidden text-[var(--a3-mute)]/75 sm:inline">
            · Click to shuffle
          </span>
        </div>
      </div>

      {/* Bottom Monumental Edge-to-Edge Wordmark */}
      <div className="relative z-10 -mx-[1vw] -mb-[0.6vw] select-none overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none text-center font-display text-[21.5vw] font-bold leading-[0.82] tracking-[-0.048em] text-[var(--a3-ink)] sm:text-[20vw] lg:text-[18.8vw]"
        >
          A3Flow
          <span className="ml-[0.04em] inline-block align-top text-[0.34em] font-medium leading-[1.35]">
            ®
          </span>
        </div>
      </div>
    </section>
  );
}
