import { ArrowDownRight } from "lucide-react";
import {
  LayoutGroup,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import { useId, useRef, useState } from "react";
import { STUDIO_CONTENT } from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { useSmoothScroll } from "../layout/SmoothScrollProvider";

const CALM_STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

const STUDIO_FACTS = [
  { value: "03", label: "Founders" },
  { value: "07", label: "Disciplines" },
  { value: "00", label: "Handoff Layers" },
] as const;

const STUDIO_PILLARS = [
  {
    index: "01",
    title: "Direct Founder Access",
    summary: "Work straight with studio principals",
  },
  {
    index: "02",
    title: "Zero Handoff Gaps",
    summary: "Design and code built together",
  },
  {
    index: "03",
    title: "Clear Phase Sign-Offs",
    summary: "Defined milestones with transparent approval",
  },
  {
    index: "04",
    title: "Direct or Fiverr Escrow",
    summary: "Flexible engagement on your terms",
  },
] as const;

export function StudioSection() {
  const { handleAnchor } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const groupId = useId();

  const headerRef = useRef<HTMLDivElement>(null);
  const spreadRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, amount: 0.25 });
  const spreadInView = useInView(spreadRef, { once: true, amount: 0.2 });
  const stripInView = useInView(stripRef, { once: true, amount: 0.2 });

  const showHeader = headerInView || reducedMotion;
  const showSpread = spreadInView || reducedMotion;
  const showStrip = stripInView || reducedMotion;

  const { scrollYProgress: spreadScroll } = useScroll({
    target: spreadRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(spreadScroll, [0, 1], [-22, 22]);
  const imageScale = useTransform(spreadScroll, [0, 1], [1.09, 1.02]);

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="bg-[var(--a3-bg)] px-0 py-16 md:px-[5vw] md:py-24 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 md:gap-14 lg:gap-16">
        <div
          ref={headerRef}
          className="grid grid-cols-1 gap-5 px-5 md:gap-8 md:px-0 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-4 lg:pt-2">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--a3-ink)]">
              <motion.span
                aria-hidden="true"
                initial={reducedMotion ? false : { scale: 0, rotate: -90 }}
                animate={
                  showHeader
                    ? { scale: 1, rotate: 0 }
                    : { scale: 0, rotate: -90 }
                }
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="size-2 shrink-0 bg-[var(--a3-vermilion)]"
              />
              <span className="overflow-hidden py-0.5">
                <motion.span
                  initial={reducedMotion ? false : { y: "115%" }}
                  animate={showHeader ? { y: "0%" } : { y: "115%" }}
                  transition={{
                    duration: 0.65,
                    delay: 0.05,
                    ease: CALM_STUDIO_EASE,
                  }}
                  className="block"
                >
                  {STUDIO_CONTENT.label}
                </motion.span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 md:gap-6 lg:col-span-8">
            <h2
              id="studio-heading"
              className="m-0 font-display text-[clamp(2rem,8.4vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[var(--a3-ink)] md:text-[clamp(2rem,4.1vw,3.65rem)]"
            >
              <span className="block overflow-hidden py-[0.08em] -my-[0.08em]">
                <motion.span
                  initial={reducedMotion ? false : { y: "112%" }}
                  animate={showHeader ? { y: "0%" } : { y: "112%" }}
                  transition={{
                    duration: 0.78,
                    delay: 0.04,
                    ease: CALM_STUDIO_EASE,
                  }}
                  className="block"
                >
                  Where design clarity
                </motion.span>
              </span>
              <span className="block overflow-hidden py-[0.08em] -my-[0.08em]">
                <motion.span
                  initial={reducedMotion ? false : { y: "112%" }}
                  animate={showHeader ? { y: "0%" } : { y: "112%" }}
                  transition={{
                    duration: 0.78,
                    delay: 0.12,
                    ease: CALM_STUDIO_EASE,
                  }}
                  className="block"
                >
                  meets technical ambition.
                </motion.span>
              </span>
            </h2>

            <div className="overflow-hidden px-1 -mx-1">
              <motion.a
                href={STUDIO_CONTENT.cta.href}
                onClick={handleAnchor}
                initial={reducedMotion ? false : { y: "115%", opacity: 0 }}
                animate={
                  showHeader
                    ? { y: "0%", opacity: 1 }
                    : { y: "115%", opacity: 0 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.2,
                  ease: CALM_STUDIO_EASE,
                }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex min-h-11 items-center font-display text-base font-medium text-[var(--a3-ink)] transition-colors hover:text-[var(--a3-vermilion-ink)]"
              >
                <span className="relative inline-flex items-center gap-2">
                  <span>{STUDIO_CONTENT.cta.label}</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-flex size-4 shrink-0 overflow-hidden"
                  >
                    <ArrowDownRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:translate-y-full motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                    <ArrowDownRight className="absolute inset-0 size-4 -translate-x-full -translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden" />
                  </span>
                  <motion.span
                    aria-hidden="true"
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    animate={showHeader ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.3,
                      ease: CALM_STUDIO_EASE,
                    }}
                    className="absolute inset-x-0 -bottom-[3px] h-px origin-left bg-current transition-colors"
                  />
                </span>
              </motion.a>
            </div>
          </div>
        </div>

        <div
          ref={spreadRef}
          className="grid grid-cols-1 lg:grid-cols-[65fr_35fr]"
        >
          <motion.div
            initial={
              reducedMotion
                ? false
                : { clipPath: "inset(100% 0% 0% 0%)" }
            }
            animate={
              showSpread
                ? { clipPath: "inset(0% 0% 0% 0%)" }
                : { clipPath: "inset(100% 0% 0% 0%)" }
            }
            transition={{ duration: 0.95, ease: CALM_STUDIO_EASE }}
            className="relative aspect-[4/3] overflow-hidden bg-[var(--a3-subtle)] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[400px] xl:min-h-[440px]"
          >
            <motion.img
              src="/images/studio-monograph-concrete.jpg"
              alt="Minimalist cast-in-place architectural concrete cantilever meeting a luminous warm alabaster wall in overcast daylight"
              draggable={false}
              style={
                reducedMotion
                  ? undefined
                  : { y: imageY, scale: imageScale }
              }
              className="size-full object-cover object-center"
            />
          </motion.div>

          {/* Mobile & Tablet (< lg): Horizontal 3-column warm stone facts bar */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={showSpread ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: 0.78,
              delay: 0.12,
              ease: CALM_STUDIO_EASE,
            }}
            className="grid grid-cols-3 bg-[var(--a3-floor-wing)] px-5 py-7 md:px-9 md:py-8 lg:hidden"
          >
            {STUDIO_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className="flex flex-col items-start gap-2 pr-2 first:pl-0 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-[var(--a3-line-strong)] [&:not(:first-child)]:pl-4 md:[&:not(:first-child)]:pl-6"
              >
                <span className="overflow-hidden py-[0.06em] -my-[0.06em]">
                  <motion.span
                    initial={reducedMotion ? false : { y: "110%" }}
                    animate={showSpread ? { y: "0%" } : { y: "110%" }}
                    transition={{
                      duration: 0.74,
                      delay: 0.14 + idx * 0.1,
                      ease: CALM_STUDIO_EASE,
                    }}
                    className="block font-display text-[clamp(2.15rem,9.5vw,3rem)] font-light leading-none tracking-[-0.03em] text-[var(--a3-ink)] tabular-nums"
                  >
                    {fact.value}
                  </motion.span>
                </span>
                <span className="text-xs font-normal leading-tight text-[var(--a3-soft)]">
                  {fact.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Desktop (>= lg): Vertical 3-row warm stone facts slab */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={showSpread ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: 0.78,
              delay: 0.12,
              ease: CALM_STUDIO_EASE,
            }}
            className="hidden flex-col justify-between bg-[var(--a3-floor-wing)] px-9 py-8 lg:flex"
          >
            {STUDIO_FACTS.map((fact, idx) => (
              <div key={fact.label} className="flex flex-1 flex-col justify-center">
                {idx > 0 ? (
                  <motion.div
                    aria-hidden="true"
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    animate={showSpread ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.16 + idx * 0.08,
                      ease: CALM_STUDIO_EASE,
                    }}
                    className="h-px w-full origin-left bg-[var(--a3-line-strong)]"
                  />
                ) : null}

                <div className="group flex items-baseline justify-between gap-4 py-6 sm:py-7">
                  <span className="overflow-hidden py-[0.06em] -my-[0.06em]">
                    <motion.span
                      initial={reducedMotion ? false : { y: "110%" }}
                      animate={showSpread ? { y: "0%" } : { y: "110%" }}
                      transition={{
                        duration: 0.74,
                        delay: 0.14 + idx * 0.1,
                        ease: CALM_STUDIO_EASE,
                      }}
                      className="block font-display text-[clamp(2.6rem,4.3vw,3.9rem)] font-light leading-none tracking-[-0.03em] text-[var(--a3-ink)] tabular-nums"
                    >
                      {fact.value}
                    </motion.span>
                  </span>

                  <span className="overflow-hidden py-0.5">
                    <motion.span
                      initial={reducedMotion ? false : { y: "115%" }}
                      animate={showSpread ? { y: "0%" } : { y: "115%" }}
                      transition={{
                        duration: 0.62,
                        delay: 0.2 + idx * 0.1,
                        ease: CALM_STUDIO_EASE,
                      }}
                      className="block text-xs font-medium tracking-[0.01em] text-[var(--a3-soft)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    >
                      {fact.label}
                    </motion.span>
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div ref={stripRef}>
          {/* Mobile (< md): 4 hairline-separated single-line pillar rows */}
          <div className="px-5 md:hidden">
            <ul className="m-0 list-none divide-y divide-[var(--a3-line)] border-y border-[var(--a3-line)] p-0">
              {STUDIO_PILLARS.map((pillar, idx) => (
                <motion.li
                  key={pillar.index}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={
                    showStrip ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                  }
                  transition={{
                    duration: 0.56,
                    delay: idx * 0.06,
                    ease: CALM_STUDIO_EASE,
                  }}
                  className="flex items-baseline gap-4 py-6"
                >
                  <span className="w-6 shrink-0 text-xs font-normal text-[var(--a3-mute)] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="m-0 font-display text-[1.2rem] font-normal leading-[1.25] tracking-[-0.02em] text-[var(--a3-ink)]">
                    {pillar.title}
                  </h3>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tablet & Desktop (>= md): Interactive 4-column pillar grid */}
          <LayoutGroup id={groupId}>
            <div
              onMouseLeave={() => setHoveredIndex(null)}
              className="hidden gap-x-8 gap-y-8 md:grid md:grid-cols-2 lg:grid-cols-4"
            >
              {STUDIO_PILLARS.map((pillar, idx) => {
                const isActive = hoveredIndex === pillar.index;
                const isDimmed = hoveredIndex !== null && !isActive;

                return (
                  <div
                    key={pillar.index}
                    tabIndex={0}
                    onMouseEnter={() => setHoveredIndex(pillar.index)}
                    onFocus={() => setHoveredIndex(pillar.index)}
                    onBlur={() => setHoveredIndex(null)}
                    className={`relative flex flex-col gap-2.5 pt-5 transition-opacity duration-300 focus-visible:outline-offset-6 ${
                      isDimmed ? "opacity-45" : "opacity-100"
                    }`}
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={reducedMotion ? false : { scaleX: 0 }}
                      animate={showStrip ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{
                        duration: 0.72,
                        delay: idx * 0.08,
                        ease: CALM_STUDIO_EASE,
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[var(--a3-line-strong)]"
                    />

                    {isActive ? (
                      <motion.span
                        layoutId={`${groupId}-pillar-bar`}
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="pointer-events-none absolute inset-x-0 -top-px h-[2px] bg-[var(--a3-vermilion)]"
                      />
                    ) : null}

                    <span className="overflow-hidden py-0.5">
                      <motion.span
                        initial={reducedMotion ? false : { y: "115%" }}
                        animate={showStrip ? { y: "0%" } : { y: "115%" }}
                        transition={{
                          duration: 0.56,
                          delay: idx * 0.08 + 0.05,
                          ease: CALM_STUDIO_EASE,
                        }}
                        className={`block text-xs font-medium tabular-nums transition-colors duration-300 ${
                          isActive
                            ? "text-[var(--a3-vermilion-ink)]"
                            : "text-[var(--a3-mute)]"
                        }`}
                      >
                        {pillar.index}
                      </motion.span>
                    </span>

                    <span className="overflow-hidden py-0.5">
                      <motion.h3
                        initial={reducedMotion ? false : { y: "115%" }}
                        animate={showStrip ? { y: "0%" } : { y: "115%" }}
                        transition={{
                          duration: 0.62,
                          delay: idx * 0.08 + 0.1,
                          ease: CALM_STUDIO_EASE,
                        }}
                        className="m-0 font-display text-lg font-medium tracking-[-0.02em] text-[var(--a3-ink)]"
                      >
                        {pillar.title}
                      </motion.h3>
                    </span>

                    <motion.p
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={
                        showStrip
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 10 }
                      }
                      transition={{
                        duration: 0.58,
                        delay: idx * 0.08 + 0.15,
                        ease: CALM_STUDIO_EASE,
                      }}
                      className="m-0 text-[0.84rem] leading-[1.5] text-[var(--a3-soft)]"
                    >
                      {pillar.summary}
                    </motion.p>
                  </div>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
