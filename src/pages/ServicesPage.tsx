import { ArrowUpRight } from "lucide-react";
import { SERVICES_CONTENT, STUDIO_DOMAINS } from "../data/a3flowContent";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { MaskedLineReveal } from "../components/ui/MotionPrimitives";

export function ServicesPage() {
  const { handleAnchor } = useSmoothScroll();

  return (
    <div className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-20 pt-32 lg:pb-24 lg:pt-40">
      {/* Quiet Monumental Header */}
      <div className="flex flex-col items-start justify-between gap-6 pb-16 md:flex-row md:items-end lg:pb-20">
        <h1 className="m-0 font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.038em] text-[var(--a3-ink)]">
          <MaskedLineReveal active>
            Our{" "}
            <span className="font-light text-[var(--a3-mute)]">Services</span>
          </MaskedLineReveal>
        </h1>
        <p className="m-0 max-w-sm text-[0.9375rem] leading-[1.65] text-[var(--a3-soft)] md:text-right">
          {SERVICES_CONTENT.defaultSummary}
        </p>
      </div>

      {/* 3 Pillars Editorial Deep-Dive */}
      <div>
        {SERVICES_CONTENT.pillars.map((pillar, idx) => {
          const items = SERVICES_CONTENT.items.filter(
            (item) => item.pillarId === pillar.id
          );
          const imageFirst = idx % 2 === 0;

          return (
            <section
              key={pillar.id}
              aria-labelledby={`pillar-${pillar.id}`}
              className="grid grid-cols-1 items-start gap-10 border-t border-[var(--a3-line)] py-16 lg:grid-cols-12 lg:gap-14 lg:py-24"
            >
              <div
                className={`lg:col-span-6 ${
                  imageFirst ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--a3-subtle)]">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="size-full object-cover"
                  />
                </div>
              </div>

              <div
                className={`flex flex-col gap-6 lg:col-span-6 ${
                  imageFirst ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums">
                    {pillar.index} / 03
                  </span>
                  <h2
                    id={`pillar-${pillar.id}`}
                    className="m-0 font-display text-[clamp(2.15rem,3.8vw,3.35rem)] font-light leading-[1] tracking-[-0.032em] text-[var(--a3-ink)]"
                  >
                    {pillar.title}
                  </h2>
                  <p className="m-0 max-w-lg text-[0.9375rem] leading-[1.65] text-[var(--a3-soft)]">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="m-0 flex list-none flex-col p-0 pt-2">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="border-t border-[var(--a3-line)] last:border-b"
                    >
                      <a
                        href="#contact"
                        onClick={handleAnchor}
                        className="group flex items-start justify-between gap-4 py-5 text-inherit transition-opacity hover:opacity-75"
                      >
                        <div className="flex flex-col gap-1.5">
                          <span className="font-display text-xl font-normal tracking-[-0.02em] text-[var(--a3-ink)]">
                            {item.title}
                          </span>
                          <p className="m-0 max-w-lg text-[0.875rem] leading-[1.6] text-[var(--a3-soft)]">
                            {item.description}
                          </p>
                        </div>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-[var(--a3-mute)] transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--a3-ink)]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      {/* Selected Domains Coverage */}
      <section
        aria-labelledby="domains-heading"
        className="border-t border-[var(--a3-line)] pt-16 lg:pt-24"
      >
        <div className="flex flex-col items-start justify-between gap-6 pb-12 md:flex-row md:items-end">
          <h2
            id="domains-heading"
            className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
          >
            Selected{" "}
            <span className="font-light text-[var(--a3-mute)]">Domains</span>
          </h2>
          <p className="m-0 max-w-md text-sm leading-[1.6] text-[var(--a3-soft)] md:text-right">
            Our public archive highlights a curated subset. Private samples
            across these industries are available on request.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 border-t border-[var(--a3-line)] p-0 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIO_DOMAINS.map((domain, idx) => (
            <li
              key={domain}
              className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-6 pr-6 sm:pr-10"
            >
              <span className="font-display text-lg font-normal tracking-[-0.02em] text-[var(--a3-ink)]">
                {domain}
              </span>
              <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
