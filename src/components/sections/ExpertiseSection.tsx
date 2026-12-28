import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EXPERTISE_CONTENT } from "../../data/a3flowContent";
import { A3FlowMark } from "../brand/A3FlowMark";
import {
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../ui/MotionPrimitives";

export function ExpertiseSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        {/* Header */}
        <div className="flex flex-col gap-10">
          <HairlineDraw />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <h2
                id="expertise-heading"
                className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
              >
                <MaskedLineReveal>
                  Our{" "}
                  <span className="font-light text-[var(--a3-mute)]">
                    Expertise
                  </span>
                </MaskedLineReveal>
              </h2>
              <p className="m-0 max-w-lg text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
                {EXPERTISE_CONTENT.description}
              </p>
            </div>
            <span className="text-xs text-[var(--a3-mute)] tabular-nums">
              {EXPERTISE_CONTENT.range}
            </span>
          </div>
        </div>

        {/* 12-Column Editorial Split: Sticky Sculptural Mark + Smooth Accordion */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          {/* Left Sticky A3FlowMark */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col">
            <div className="sticky top-28 flex flex-col items-start gap-6">
              <motion.div
                key={activeIndex}
                initial={{ scale: 0.97 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, ease: STUDIO_EASE }}
                className="flex size-56 items-center justify-center rounded-3xl border border-[var(--a3-line)] bg-[var(--a3-surface)] p-10 transition-colors"
              >
                <A3FlowMark
                  className="size-full text-[var(--a3-ink)] transition-opacity duration-300"
                  strokeWidth={10}
                  activeStroke={activeIndex as 0 | 1 | 2}
                />
              </motion.div>
              <div className="flex flex-col gap-1 text-xs text-[var(--a3-mute)]">
                <span className="font-medium text-[var(--a3-ink)]">
                  Stroke {EXPERTISE_CONTENT.disciplines[activeIndex].index} —{" "}
                  {EXPERTISE_CONTENT.disciplines[activeIndex].title}
                </span>
                <span>
                  {EXPERTISE_CONTENT.disciplines[activeIndex].microcopy}
                </span>
              </div>
            </div>
          </div>

          {/* Right Expandable Discipline Rows */}
          <div className="flex flex-col border-t border-[var(--a3-line)] lg:col-span-8">
            {EXPERTISE_CONTENT.disciplines.map((discipline, index) => {
              const isOpen = activeIndex === index;
              return (
                <div
                  key={discipline.index}
                  className="border-b border-[var(--a3-line)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-7 text-left sm:py-9"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                        {discipline.index}
                      </span>
                      <span className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--a3-ink)] transition-opacity group-hover:opacity-75">
                        {discipline.title}
                      </span>
                    </div>

                    <span
                      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--a3-line)] text-[var(--a3-ink)] transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 border-[var(--a3-ink)] bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                          : ""
                      }`}
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key={`exp-${discipline.index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: STUDIO_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-5 pb-8 pl-0 sm:pb-10 sm:pl-14">
                          <p className="m-0 max-w-2xl font-display text-xl font-normal leading-[1.3] tracking-[-0.02em] text-[var(--a3-ink)] sm:text-2xl">
                            {discipline.headline}
                          </p>
                          <p className="m-0 max-w-2xl text-[0.9375rem] leading-[1.7] text-[var(--a3-soft)]">
                            {discipline.detailedDescription}
                          </p>
                          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 pt-1">
                            {discipline.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="rounded-full border border-[var(--a3-line)] bg-[var(--a3-surface)] px-3.5 py-1.5 text-xs text-[var(--a3-soft)]"
                              >
                                {cap}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
