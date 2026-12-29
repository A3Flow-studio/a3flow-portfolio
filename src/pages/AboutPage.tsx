import { ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";
import {
  APPROACH_CONTENT,
  STUDIO_CONTENT,
  STUDIO_STANDARD,
} from "../data/a3flowContent";
import { PageBreadcrumb } from "../components/layout/PageBreadcrumb";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import {
  MagneticButton,
  MaskedLineReveal,
} from "../components/ui/MotionPrimitives";

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { handleAnchor } = useSmoothScroll();
  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-24 pt-28 lg:pb-32 lg:pt-36">
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "About" }]}
        onNavigate={onNavigate}
      />
      {/* Monumental Opening */}
      <div className="flex flex-col gap-12 pb-14 lg:pb-16">
        <h1 className="m-0 max-w-4xl font-display text-[clamp(2.75rem,6.2vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.038em] text-[var(--a3-ink)]">
          <MaskedLineReveal active>Built by Three.</MaskedLineReveal>
          <MaskedLineReveal active delay={0.07}>
            <span className="font-light text-[var(--a3-mute)]">
              Shipped as One.
            </span>
          </MaskedLineReveal>
        </h1>

        <div className="grid grid-cols-1 gap-8 border-t border-[var(--a3-line)] pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-xs text-[var(--a3-mute)] lg:col-span-3">
            <span className="font-medium text-[var(--a3-ink)]">
              {STUDIO_CONTENT.meta}
            </span>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-9">
            <p className="m-0 max-w-3xl font-display text-[clamp(1.35rem,2.4vw,2.05rem)] font-light leading-[1.32] tracking-[-0.022em] text-[var(--a3-ink)]">
              {STUDIO_CONTENT.intro}
            </p>
            <p className="m-0 max-w-2xl text-[0.9375rem] leading-[1.72] text-[var(--a3-soft)]">
              {STUDIO_CONTENT.extended}
            </p>
          </div>
        </div>
      </div>

      {/* Wide Panoramic Studio Plate */}
      <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--a3-subtle)] md:aspect-[21/9]">
        <img
          src="/images/approach-01-discover.jpg"
          alt="Three A3Flow founders collaborating around a pale travertine studio table."
          className="size-full object-cover"
        />
      </div>

      {/* Studio Standard 4-Column Ledger */}
      <section
        aria-labelledby="about-standard-heading"
        className="py-16 lg:py-24"
      >
        <div className="flex flex-col gap-10 border-t border-[var(--a3-line)] pt-12">
          <h2
            id="about-standard-heading"
            className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
          >
            Studio{" "}
            <span className="font-light text-[var(--a3-mute)]">Standard</span>
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {STUDIO_STANDARD.map((item) => (
              <div
                key={item.index}
                className="flex flex-col gap-2 border-t border-[var(--a3-line)] pt-5"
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Calm 4-Stage Index */}
      <section
        aria-labelledby="about-approach-heading"
        className="border-t border-[var(--a3-line)] py-16 lg:py-24"
      >
        <div className="flex flex-col items-start justify-between gap-4 pb-12 md:flex-row md:items-end">
          <h2
            id="about-approach-heading"
            className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
          >
            How We{" "}
            <span className="font-light text-[var(--a3-mute)]">Work</span>
          </h2>
          <span className="text-xs text-[var(--a3-mute)]">
            {APPROACH_CONTENT.note}
          </span>
        </div>

        <ol className="m-0 list-none border-t border-[var(--a3-line)] p-0">
          {APPROACH_CONTENT.stages.map((stage) => (
            <li
              key={stage.index}
              className="grid grid-cols-1 gap-4 border-b border-[var(--a3-line)] py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <span className="text-xs text-[var(--a3-mute)] tabular-nums md:col-span-1">
                {stage.index}
              </span>
              <h3 className="m-0 font-display text-2xl font-light tracking-[-0.025em] text-[var(--a3-ink)] md:col-span-3">
                {stage.title}
              </h3>
              <div className="flex flex-col gap-1.5 md:col-span-5">
                <p className="m-0 text-sm font-medium text-[var(--a3-ink)]">
                  {stage.lead}
                </p>
                <p className="m-0 text-[0.875rem] leading-[1.62] text-[var(--a3-soft)]">
                  {stage.description}
                </p>
              </div>
              <span className="text-xs text-[var(--a3-mute)] md:col-span-3 md:text-right">
                {stage.milestone}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Bottom CTA Row */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[var(--a3-line)] pt-12">
        <a
          href="/works"
          onClick={(event) => handleLink(event, "/works")}
          className="a3-link-line font-display text-lg font-medium text-[var(--a3-ink)]"
        >
          <span>Explore Selected Works</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>

        <MagneticButton strength={0.18}>
          <a
            href="#contact"
            onClick={handleAnchor}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--a3-ink)] px-6 py-3 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </MagneticButton>
      </div>
    </div>
  );
}
