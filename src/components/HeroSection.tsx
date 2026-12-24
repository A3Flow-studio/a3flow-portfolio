import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { HeroContent } from "../data/strataContent";
import { handleAnchorClick } from "../lib/motion";
import {
  ACCENT_TEXT,
  BODY_TEXT,
  BTN_PRIMARY,
  BTN_SECONDARY,
  CONTAINER_X,
} from "../styles/strataTokens";
import { Reveal } from "./Reveal";
import { StrataSculpture } from "./StrataSculpture";

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="strata-hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-x-clip pb-8 pt-[calc(5svh+min(84vw,44svh,560px))] sm:pb-14 lg:pb-16 lg:pt-32"
    >
      <StrataSculpture sectionRef={sectionRef} />

      <div className={`relative z-10 ${CONTAINER_X}`}>
        <Reveal immediate={true}>
          <h1
            id="strata-hero-title"
            className="m-0 max-w-[15ch] text-[clamp(2.5rem,6.1vw,6.25rem)] font-light leading-[1.03] tracking-[-0.03em] text-[color:var(--st-ink)] [text-wrap:balance]"
          >
            {hero.titleStart}
            <span className={ACCENT_TEXT}>{hero.titleAccent}</span>
            {hero.titleEnd}
          </h1>
        </Reveal>

        <div className="mt-7 flex flex-col gap-7 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <Reveal immediate={true} delay={120} className="max-w-[46ch]">
            <p className={`m-0 ${BODY_TEXT}`}>{hero.description}</p>
          </Reveal>

          <Reveal immediate={true} delay={220} className="shrink-0">
            <div className="flex flex-wrap gap-3">
              <a
                href={hero.primaryCta.href}
                onClick={handleAnchorClick}
                className={BTN_PRIMARY}
              >
                {hero.primaryCta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={hero.secondaryCta.href}
                onClick={handleAnchorClick}
                className={BTN_SECONDARY}
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
