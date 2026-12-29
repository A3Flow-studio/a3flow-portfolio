import { ArrowDownRight } from "lucide-react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { STUDIO_CONTENT, STUDIO_STANDARD } from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { HairlineDraw, STUDIO_EASE } from "../ui/MotionPrimitives";
import { useSmoothScroll } from "../layout/SmoothScrollProvider";

const STATEMENT_TEXT = `${STUDIO_CONTENT.headline} ${STUDIO_CONTENT.intro}`;
const STATEMENT_WORDS = STATEMENT_TEXT.split(" ");

interface IlluminatedWordProps {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduced: boolean;
}

function IlluminatedWord({
  word,
  progress,
  start,
  end,
  reduced,
}: IlluminatedWordProps) {
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  return (
    <motion.span
      style={reduced ? undefined : { opacity }}
      className="text-[var(--a3-ink)]"
    >
      {word}{" "}
    </motion.span>
  );
}

export function StudioSection() {
  const { handleAnchor } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.3"],
  });

  const totalWords = STATEMENT_WORDS.length;

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-labelledby="studio-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-36"
    >
      <div className="flex flex-col gap-16 lg:gap-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
          {/* Subtle Editorial Index Label */}
          <div className="lg:col-span-3">
            <div className="flex flex-col gap-1.5 pt-2 text-xs text-[var(--a3-mute)]">
              <span className="inline-flex items-center gap-2 font-medium text-[var(--a3-ink)]">
                <span
                  aria-hidden="true"
                  className="size-1.5 bg-[var(--a3-vermilion)]"
                />
                <span>{STUDIO_CONTENT.label}</span>
              </span>
              <span>{STUDIO_CONTENT.meta}</span>
            </div>
          </div>

          {/* Scroll-Illuminated Monograph Statement */}
          <div className="flex flex-col items-start gap-10 lg:col-span-9">
            <h2
              id="studio-heading"
              className="m-0 font-display text-[clamp(1.85rem,3.6vw,3.35rem)] font-normal leading-[1.18] tracking-[-0.028em]"
            >
              {STATEMENT_WORDS.map((word, index) => {
                const start = (index / totalWords) * 0.82;
                const end = Math.min(1, start + 0.22);
                return (
                  <IlluminatedWord
                    key={`${word}-${index}`}
                    word={word}
                    progress={scrollYProgress}
                    start={start}
                    end={end}
                    reduced={reducedMotion}
                  />
                );
              })}
            </h2>

            <p className="m-0 max-w-2xl text-[0.9375rem] leading-[1.72] text-[var(--a3-soft)] sm:text-base">
              {STUDIO_CONTENT.extended}
            </p>

            <a
              href={STUDIO_CONTENT.cta.href}
              onClick={handleAnchor}
              className="a3-link-line font-display text-lg font-medium text-[var(--a3-ink)] transition-colors hover:text-[var(--a3-vermilion-ink)]"
            >
              <span>{STUDIO_CONTENT.cta.label}</span>
              <ArrowDownRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        {/* Honest 4-Point Studio Standard Trust Strip */}
        <div className="flex flex-col gap-8">
          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {STUDIO_STANDARD.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: STUDIO_EASE,
                }}
                className="flex flex-col gap-2"
              >
                <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                  {item.index}
                </span>
                <h3 className="m-0 font-display text-lg font-medium tracking-[-0.02em] text-[var(--a3-ink)]">
                  {item.title}
                </h3>
                <p className="m-0 text-[0.875rem] leading-[1.62] text-[var(--a3-soft)]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
