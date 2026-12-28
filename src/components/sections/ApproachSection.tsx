import { motion } from "motion/react";
import { useState } from "react";
import { APPROACH_CONTENT } from "../../data/a3flowContent";
import {
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../ui/MotionPrimitives";

const TIMELINE_SPANS = [
  { colStart: 1, colSpan: 3, tone: "bg-[var(--a3-subtle)] text-[var(--a3-ink)]" },
  {
    colStart: 3,
    colSpan: 3,
    tone: "bg-[var(--a3-line-strong)]/40 text-[var(--a3-ink)]",
  },
  { colStart: 5, colSpan: 4, tone: "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]" },
  {
    colStart: 8,
    colSpan: 3,
    tone: "bg-[var(--a3-subtle)] text-[var(--a3-ink)] border border-[var(--a3-line-strong)]",
  },
] as const;

export function ApproachSection() {
  const [activeStage, setActiveStage] = useState<number | null>(null);

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        {/* Header */}
        <div className="flex flex-col gap-10">
          <HairlineDraw />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <h2
                id="approach-heading"
                className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
              >
                <MaskedLineReveal>
                  How We{" "}
                  <span className="font-light text-[var(--a3-mute)]">Work</span>
                </MaskedLineReveal>
              </h2>
              <p className="m-0 max-w-md text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
                {APPROACH_CONTENT.description}
              </p>
            </div>
            <span className="text-xs text-[var(--a3-mute)]">
              {APPROACH_CONTENT.note}
            </span>
          </div>
        </div>

        {/* 10-Column Interactive Stepped Phase Chart (Desktop) */}
        <div
          className="hidden md:block"
          onMouseLeave={() => setActiveStage(null)}
        >
          <div className="relative rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-surface)]/55 px-6 py-8">
            {/* Subtle vertical rhythm lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 inset-y-4 grid grid-cols-10"
            >
              {Array.from({ length: 10 }).map((_, idx) => (
                <div
                  key={idx}
                  className="border-r border-[var(--a3-line)]/70 first:border-l"
                />
              ))}
            </div>

            {/* 4 Stepped Animated Phase Bars */}
            <div className="relative flex flex-col gap-3.5">
              {APPROACH_CONTENT.stages.map((stage, idx) => {
                const span = TIMELINE_SPANS[idx];
                const dimmed = activeStage !== null && activeStage !== idx;
                return (
                  <div
                    key={stage.index}
                    className="grid grid-cols-10 items-center"
                  >
                    <motion.div
                      initial={{ scaleX: 0, opacity: 0.3 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.72,
                        delay: idx * 0.1,
                        ease: STUDIO_EASE,
                      }}
                      style={{
                        gridColumn: `${span.colStart} / span ${span.colSpan}`,
                      }}
                      className="origin-left"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveStage(idx)}
                        onFocus={() => setActiveStage(idx)}
                        onClick={() =>
                          setActiveStage((prev) => (prev === idx ? null : idx))
                        }
                        className={`flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-full border-0 px-5 text-xs font-medium transition-opacity duration-200 ${span.tone} ${
                          dimmed ? "opacity-35" : "opacity-100"
                        }`}
                      >
                        <span className="font-display text-sm tracking-[-0.01em]">
                          {stage.title}
                        </span>
                        <span className="opacity-70 tabular-nums">
                          {stage.index}
                        </span>
                      </button>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-Column Interactive Editorial Phase Breakdown */}
        <div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
          onMouseLeave={() => setActiveStage(null)}
        >
          {APPROACH_CONTENT.stages.map((stage, idx) => {
            const dimmed = activeStage !== null && activeStage !== idx;
            const highlighted = activeStage === idx;
            return (
              <motion.div
                key={stage.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.07,
                  ease: STUDIO_EASE,
                }}
              >
                <article
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`flex h-full flex-col gap-3 border-t pt-5 transition-[opacity,border-color] duration-250 ${
                    highlighted
                      ? "border-[var(--a3-ink)] opacity-100"
                      : dimmed
                        ? "border-[var(--a3-line)] opacity-45"
                        : "border-[var(--a3-line)] opacity-100"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="m-0 font-display text-2xl font-medium tracking-[-0.025em] text-[var(--a3-ink)]">
                      {stage.title}
                    </h3>
                    <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                      {stage.index}
                    </span>
                  </div>
                  <p className="m-0 text-sm font-medium text-[var(--a3-ink)]">
                    {stage.lead}
                  </p>
                  <p className="m-0 text-[0.875rem] leading-[1.65] text-[var(--a3-soft)]">
                    {stage.description}
                  </p>
                  <span className="pt-1 text-xs text-[var(--a3-mute)]">
                    {stage.microcopy}
                  </span>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
