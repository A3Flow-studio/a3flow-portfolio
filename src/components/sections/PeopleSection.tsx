import { motion } from "motion/react";
import { PEOPLE_CONTENT } from "../../data/a3flowContent";
import { A3FlowMark } from "../brand/A3FlowMark";
import {
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../ui/MotionPrimitives";

export function PeopleSection() {
  return (
    <section
      id="people"
      aria-labelledby="people-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-10">
          <HairlineDraw />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <h2
                id="people-heading"
                className="m-0 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)]"
              >
                <MaskedLineReveal>
                  Three Perspectives.{" "}
                  <span className="font-light text-[var(--a3-mute)]">
                    One Direction.
                  </span>
                </MaskedLineReveal>
              </h2>
              <p className="m-0 max-w-2xl text-[0.9375rem] leading-[1.68] text-[var(--a3-soft)]">
                {PEOPLE_CONTENT.intro}
              </p>
            </div>
            <span className="text-xs text-[var(--a3-mute)]">
              {PEOPLE_CONTENT.microcopy}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {PEOPLE_CONTENT.members.map((member, idx) => (
            <motion.article
              key={member.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.68,
                delay: idx * 0.08,
                ease: STUDIO_EASE,
              }}
              className="group flex flex-col gap-5"
            >
              {/* Crisp Architectural Plate Highlighting Each Founder's Stroke */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-surface)] p-12 sm:p-14"
              >
                <A3FlowMark
                  className="size-full max-w-[11rem] text-[var(--a3-ink)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  strokeWidth={10}
                  activeStroke={member.activeStroke}
                />
              </motion.div>

              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="m-0 font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)]">
                    {member.name}
                  </h3>
                  <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                    {member.index}
                  </span>
                </div>
                <p className="m-0 text-xs font-medium text-[var(--a3-mute)]">
                  {member.role}
                </p>
                <p className="m-0 pt-1 text-[0.875rem] leading-[1.65] text-[var(--a3-soft)]">
                  {member.bio}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {member.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--a3-line)] px-3 py-1 text-xs text-[var(--a3-mute)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
