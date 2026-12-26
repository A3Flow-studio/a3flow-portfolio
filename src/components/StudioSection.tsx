import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { STUDIO_CONTENT } from "../data/a3flowContent";
import { clamp, handleAnchorClick, useReducedMotion } from "../lib/motion";

const STATEMENT_TEXT = `${STUDIO_CONTENT.headline} ${STUDIO_CONTENT.intro}`;
const STATEMENT_WORDS = STATEMENT_TEXT.split(" ");

export function StudioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setRevealProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start illuminating as section enters lower 82% of viewport, finish around upper 24%
      const next = clamp((vh * 0.82 - rect.top) / (vh * 0.58), 0, 1);
      setRevealProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const totalWords = STATEMENT_WORDS.length;

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-labelledby="studio-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-36"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
        {/* Subtle Editorial Index Label */}
        <div className="lg:col-span-3">
          <div className="flex flex-col gap-1.5 pt-2 text-xs text-[var(--a3-mute)]">
            <span className="font-medium text-[var(--a3-ink)]">
              {STUDIO_CONTENT.label}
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
              const threshold = index / totalWords;
              const wordProgress = reducedMotion
                ? 1
                : clamp((revealProgress - threshold * 0.85) / 0.18, 0, 1);
              const opacity = 0.2 + wordProgress * 0.8;
              return (
                <span
                  key={`${word}-${index}`}
                  style={{ opacity }}
                  className="text-[var(--a3-ink)] transition-opacity duration-150"
                >
                  {word}{" "}
                </span>
              );
            })}
          </h2>

          <p className="m-0 max-w-2xl text-[0.9375rem] leading-[1.72] text-[var(--a3-soft)] sm:text-base">
            {STUDIO_CONTENT.extended}
          </p>

          <a
            href={STUDIO_CONTENT.cta.href}
            onClick={handleAnchorClick}
            className="a3-link-line font-display text-lg font-medium text-[var(--a3-ink)]"
          >
            <span>{STUDIO_CONTENT.cta.label}</span>
            <ArrowDownRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
