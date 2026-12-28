import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { APPROACH_CONTENT } from "../../data/a3flowContent";
import {
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../ui/MotionPrimitives";

const BAR_SPECS = [
  { desktop: "ml-[0%] w-[30%]", mobile: "ml-[0%] w-[52%]" },
  { desktop: "ml-[23%] w-[30%]", mobile: "ml-[16%] w-[52%]" },
  { desktop: "ml-[46%] w-[32%]", mobile: "ml-[32%] w-[52%]" },
  { desktop: "ml-[70%] w-[30%]", mobile: "ml-[48%] w-[52%]" },
] as const;

export function ApproachSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const activeIndex = hoveredIndex ?? pinnedIndex;
  const activeStage =
    activeIndex !== null ? APPROACH_CONTENT.stages[activeIndex] : null;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      {/* Subtle 8-Column Swiss Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[5vw] inset-y-0 grid grid-cols-8"
      >
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className={`border-r border-[var(--a3-line)]/50 ${
              idx === 0 ? "border-l border-l-[var(--a3-line)]/50" : ""
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col">
        {/* Top Header */}
        <div className="flex flex-col gap-7">
          <HairlineDraw />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-2.5">
              <h2
                id="approach-heading"
                className="m-0 font-display text-[clamp(2.5rem,4.8vw,4.25rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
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

        {/* Desktop Interactive Pure Swiss Caliper Gantt + Quiet Reading Corner */}
        <div className="relative mt-16 hidden md:block lg:mt-20">
          <div
            onMouseLeave={() => setHoveredIndex(null)}
            className="flex flex-col gap-10 lg:gap-14"
          >
            {APPROACH_CONTENT.stages.map((stage, idx) => {
              const spec = BAR_SPECS[idx];
              const isActive = activeIndex === idx;
              const isDimmed = activeIndex !== null && activeIndex !== idx;
              const isPinned = pinnedIndex === idx;

              return (
                <motion.div
                  key={stage.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.06,
                    ease: STUDIO_EASE,
                  }}
                  className="w-full"
                >
                  <button
                    type="button"
                    aria-pressed={isPinned}
                    aria-controls="approach-detail-panel"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                    onBlur={() => setHoveredIndex(null)}
                    onClick={() =>
                      setPinnedIndex((prev) => (prev === idx ? null : idx))
                    }
                    className={`group flex min-h-[56px] cursor-pointer flex-col justify-end gap-3 border-0 bg-transparent p-0 text-left transition-opacity duration-300 focus-visible:outline-offset-4 ${
                      spec.desktop
                    } ${isDimmed ? "opacity-28" : "opacity-100"}`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                        {stage.index}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.25rem,1.75vw,1.625rem)] font-medium tracking-[-0.025em] text-[var(--a3-ink)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? "translate-x-1"
                            : "group-hover:translate-x-1"
                        }`}
                      >
                        {stage.title}
                      </span>
                    </div>

                    {/* Crisp Architectural Caliper Bar (|──────────────|) */}
                    <div
                      aria-hidden="true"
                      className="relative flex h-2.5 w-full items-center"
                    >
                      <span className="block h-2.5 w-px bg-[var(--a3-ink)]" />
                      <span
                        className={`block flex-1 bg-[var(--a3-ink)] transition-[height] duration-250 ${
                          isActive ? "h-[2px]" : "h-px"
                        }`}
                      />
                      <span className="block h-2.5 w-px bg-[var(--a3-ink)]" />
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Dedicated Reading Corner (empty lower-left triangle on lg+, reserved slot on md) */}
          <div
            id="approach-detail-panel"
            aria-live="polite"
            className="mt-10 min-h-[156px] lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:min-h-0 lg:w-[40%] lg:max-w-[420px]"
          >
            <AnimatePresence mode="wait">
              {activeStage ? (
                <motion.article
                  key={activeStage.index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: STUDIO_EASE }}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums">
                      {activeStage.index} / 04
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-[var(--a3-line-strong)]"
                    />
                    <span className="text-xs font-medium text-[var(--a3-ink)]">
                      {activeStage.title}
                    </span>
                  </div>

                  <p className="m-0 font-display text-[1.0625rem] font-medium leading-[1.35] tracking-[-0.015em] text-[var(--a3-ink)]">
                    {activeStage.lead}
                  </p>

                  <p className="m-0 max-w-[42ch] text-[0.875rem] leading-[1.65] text-[var(--a3-soft)]">
                    {activeStage.description}
                  </p>

                  <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-[var(--a3-line)] pt-2.5">
                    <span className="text-[0.6875rem] text-[var(--a3-mute)]">
                      Deliverable
                    </span>
                    <span className="text-xs font-medium text-[var(--a3-ink)]">
                      {activeStage.milestone}
                    </span>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Clean Interactive Stepped Caliper List */}
        <div className="mt-12 flex flex-col gap-6 md:hidden">
          {APPROACH_CONTENT.stages.map((stage, idx) => {
            const spec = BAR_SPECS[idx];
            const isOpen = mobileOpenIndex === idx;
            return (
              <div key={stage.index} className="flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`approach-mobile-detail-${stage.index}`}
                  onClick={() =>
                    setMobileOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                  className={`flex min-h-[48px] cursor-pointer flex-col justify-end gap-2.5 border-0 bg-transparent p-0 text-left transition-opacity duration-250 focus-visible:outline-offset-4 ${
                    spec.mobile
                  } ${
                    mobileOpenIndex !== null && !isOpen
                      ? "opacity-45"
                      : "opacity-100"
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[0.6875rem] text-[var(--a3-mute)] tabular-nums">
                      {stage.index}
                    </span>
                    <span className="font-display text-lg font-medium tracking-[-0.02em] text-[var(--a3-ink)]">
                      {stage.title}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex h-2 w-full items-center"
                  >
                    <span className="block h-2 w-px bg-[var(--a3-ink)]" />
                    <span
                      className={`block flex-1 bg-[var(--a3-ink)] transition-[height] duration-200 ${
                        isOpen ? "h-[2px]" : "h-px"
                      }`}
                    />
                    <span className="block h-2 w-px bg-[var(--a3-ink)]" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`approach-mobile-detail-${stage.index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-2 pb-2 pt-1">
                        <p className="m-0 font-display text-[0.9375rem] font-medium text-[var(--a3-ink)]">
                          {stage.lead}
                        </p>
                        <p className="m-0 text-[0.875rem] leading-[1.65] text-[var(--a3-soft)]">
                          {stage.description}
                        </p>
                        <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-[var(--a3-line)] pt-2.5">
                          <span className="text-[0.6875rem] text-[var(--a3-mute)]">
                            Deliverable
                          </span>
                          <span className="text-xs font-medium text-[var(--a3-ink)]">
                            {stage.milestone}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Clean Closing Hairline */}
        <div
          aria-hidden="true"
          className="mt-16 h-px w-full bg-[var(--a3-line)] lg:mt-20"
        />
      </div>
    </section>
  );
}
