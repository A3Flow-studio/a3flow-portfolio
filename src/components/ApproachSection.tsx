import { APPROACH_CONTENT } from "../data/a3flowContent";
import { Reveal } from "./Reveal";

const TIMELINE_SPANS = [
  { colStart: 1, colSpan: 3, tone: "bg-[var(--a3-subtle)] text-[var(--a3-ink)]" },
  { colStart: 3, colSpan: 3, tone: "bg-[var(--a3-line-strong)]/40 text-[var(--a3-ink)]" },
  { colStart: 5, colSpan: 4, tone: "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]" },
  { colStart: 8, colSpan: 3, tone: "bg-[var(--a3-subtle)] text-[var(--a3-ink)] border border-[var(--a3-line-strong)]" },
] as const;

export function ApproachSection() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[var(--a3-line)] pt-12 md:flex-row md:items-end">
          <Reveal className="flex flex-col gap-3">
            <h2
              id="approach-heading"
              className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
            >
              How We{" "}
              <span className="font-light text-[var(--a3-mute)]">Work</span>
            </h2>
            <p className="m-0 max-w-md text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
              {APPROACH_CONTENT.description}
            </p>
          </Reveal>
          <span className="text-xs text-[var(--a3-mute)]">
            {APPROACH_CONTENT.note}
          </span>
        </div>

        {/* 10-Column Stepped Phase Chart (Desktop) */}
        <div className="hidden md:block" aria-hidden="true">
          <div className="relative rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-surface)]/55 px-6 py-8">
            {/* Subtle vertical rhythm lines */}
            <div className="pointer-events-none absolute inset-x-6 inset-y-4 grid grid-cols-10">
              {Array.from({ length: 10 }).map((_, idx) => (
                <div
                  key={idx}
                  className="border-r border-[var(--a3-line)]/70 first:border-l"
                />
              ))}
            </div>

            {/* 4 Stepped Phase Bars */}
            <div className="relative flex flex-col gap-3.5">
              {APPROACH_CONTENT.stages.map((stage, idx) => {
                const span = TIMELINE_SPANS[idx];
                return (
                  <div
                    key={stage.index}
                    className="grid grid-cols-10 items-center"
                  >
                    <div
                      style={{
                        gridColumn: `${span.colStart} / span ${span.colSpan}`,
                      }}
                      className={`flex h-12 items-center justify-between gap-3 rounded-full px-5 text-xs font-medium ${span.tone}`}
                    >
                      <span className="font-display text-sm tracking-[-0.01em]">
                        {stage.title}
                      </span>
                      <span className="opacity-70 tabular-nums">
                        {stage.index}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-Column Editorial Phase Breakdown */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {APPROACH_CONTENT.stages.map((stage, idx) => (
            <Reveal key={stage.index} delay={idx * 60}>
              <article className="flex flex-col gap-3 border-t border-[var(--a3-line)] pt-5">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
