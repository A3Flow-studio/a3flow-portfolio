import { useEffect, useRef } from "react";
import type { AboutContent } from "../data/strataContent";
import { clamp, damp, useIntersectionRaf, useReducedMotion } from "../lib/motion";
import { BODY_TEXT, CONTAINER_X, MUTED_TEXT } from "../styles/strataTokens";
import { Reveal } from "./Reveal";

interface AboutSectionProps {
  about: AboutContent;
}

export function AboutSection({ about }: AboutSectionProps) {
  const reducedMotion = useReducedMotion();
  const statementRef = useRef<HTMLParagraphElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef(0);
  const words = about.statement.split(" ");

  useIntersectionRaf(
    statementRef,
    (_elapsed, dt) => {
      const element = statementRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight;
      const target = clamp((vh * 0.86 - rect.top) / (rect.height + vh * 0.42));
      progressRef.current = damp(progressRef.current, target, 8, dt);
      const cursor = progressRef.current * words.length;

      wordsRef.current.forEach((span, index) => {
        if (span) {
          span.style.opacity = String(0.2 + 0.8 * clamp(cursor - index + 1));
        }
      });
    },
    !reducedMotion,
  );

  useEffect(() => {
    if (reducedMotion) {
      wordsRef.current.forEach((span) => {
        if (span) span.style.opacity = "1";
      });
    }
  }, [reducedMotion]);

  return (
    <section
      id="about"
      aria-labelledby="strata-about-label"
      className={`scroll-mt-16 py-24 sm:py-32 lg:py-44 ${CONTAINER_X}`}
    >
      <h2 id="strata-about-label" className={`m-0 ${MUTED_TEXT}`}>
        {about.label}
      </h2>

      <p
        ref={statementRef}
        className="m-0 mt-6 max-w-[24ch] text-[clamp(1.9rem,5.2vw,4.75rem)] font-light leading-[1.12] tracking-[-0.025em] text-[color:var(--st-ink)] sm:max-w-[30ch]"
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            ref={(node) => {
              wordsRef.current[index] = node;
            }}
          >
            {word}{" "}
          </span>
        ))}
      </p>

      <ul className="m-0 mt-16 grid list-none gap-10 p-0 sm:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12">
        {about.principles.map((principle, index) => (
          <li key={principle.title}>
            <Reveal delay={index * 70}>
              <div className="border-t border-solid border-[color:var(--st-line)] pt-5">
                <h3 className="m-0 text-lg font-light tracking-[-0.01em] text-[color:var(--st-ink)]">
                  {principle.title}
                </h3>
                <p className={`m-0 mt-3 max-w-[38ch] ${BODY_TEXT}`}>
                  {principle.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
