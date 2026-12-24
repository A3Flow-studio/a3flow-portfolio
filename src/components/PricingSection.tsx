import { Check } from "lucide-react";
import { useState } from "react";
import type { PricingContent, StrataTheme } from "../data/strataContent";
import { handleAnchorClick } from "../lib/motion";
import {
  BODY_TEXT,
  BTN_PRIMARY,
  BTN_SECONDARY,
  CONTAINER_X,
  EASE_OUT_EXPO,
  FOCUS_RING,
  MUTED_TEXT,
  SECTION_HEADING,
  THEME_TOKENS,
} from "../styles/strataTokens";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

interface PricingSectionProps {
  pricing: PricingContent;
  theme: StrataTheme;
}

export function PricingSection({ pricing, theme }: PricingSectionProps) {
  const [yearly, setYearly] = useState(false);

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat(pricing.locale, {
      style: "currency",
      currency: pricing.currency,
      maximumFractionDigits: 0,
    }).format(amount);

  const toggleClass = (active: boolean) =>
    `relative z-10 flex-1 cursor-pointer rounded-full px-5 py-2 text-sm font-light transition-colors duration-200 ${FOCUS_RING} ${
      active
        ? "text-[color:var(--st-on-ink)]"
        : "text-[color:var(--st-soft)] hover:text-[color:var(--st-ink)]"
    }`;

  const invertedTokens = theme === "dark" ? THEME_TOKENS.light : THEME_TOKENS.dark;

  return (
    <section
      id="pricing"
      aria-labelledby="strata-pricing-title"
      className={`scroll-mt-16 py-24 sm:py-32 lg:py-40 ${CONTAINER_X}`}
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className={`m-0 ${MUTED_TEXT}`}>{pricing.label}</p>
          <h2 id="strata-pricing-title" className={`m-0 mt-3 ${SECTION_HEADING}`}>
            {pricing.title}
          </h2>
          <p className={`m-0 mt-4 max-w-[44ch] ${BODY_TEXT}`}>
            {pricing.description}
          </p>
        </div>

        <div
          role="group"
          aria-label="Billing period"
          className="relative grid w-full shrink-0 grid-cols-2 rounded-full border border-solid border-[color:var(--st-line)] p-1 sm:w-64"
        >
          <span
            aria-hidden="true"
            data-yearly={yearly}
            className={`absolute bottom-1 left-1 top-1 w-[calc(50%-0.25rem)] rounded-full bg-[color:var(--st-ink)] transition-transform duration-300 ${EASE_OUT_EXPO} data-[yearly=true]:translate-x-full`}
          />
          <button
            type="button"
            aria-pressed={!yearly}
            onClick={() => setYearly(false)}
            className={toggleClass(!yearly)}
          >
            {pricing.monthlyLabel}
          </button>
          <button
            type="button"
            aria-pressed={yearly}
            onClick={() => setYearly(true)}
            className={toggleClass(yearly)}
          >
            {pricing.yearlyLabel}
          </button>
        </div>
      </div>

      <ul className="m-0 mt-12 grid list-none gap-5 p-0 sm:mt-16 lg:grid-cols-3 lg:gap-6">
        {pricing.plans.map((plan, index) => (
          <li key={plan.name}>
            <Reveal delay={index * 70} className="h-full">
              <TiltCard
                className={`flex h-full flex-col rounded-[1.5rem] border border-solid p-6 sm:p-8 ${
                  plan.featured
                    ? `${invertedTokens} border-transparent bg-[color:var(--st-bg)]`
                    : "border-[color:var(--st-line)] bg-[color:var(--st-raised)]"
                }`}
              >
                <div className="relative flex items-center justify-between gap-3">
                  <h3 className="m-0 text-xl font-light tracking-[-0.01em] text-[color:var(--st-ink)]">
                    {plan.name}
                  </h3>
                  {plan.featured && plan.featuredLabel && (
                    <span className="rounded-full border border-solid border-[color:var(--st-line)] px-3 py-1 text-xs font-light text-[color:var(--st-soft)]">
                      {plan.featuredLabel}
                    </span>
                  )}
                </div>

                <p className={`relative m-0 mt-3 min-h-[3.2em] ${BODY_TEXT}`}>
                  {plan.description}
                </p>

                <p className="relative m-0 mt-8 text-[clamp(2.4rem,4vw,3.25rem)] font-light leading-none tracking-[-0.03em] tabular-nums text-[color:var(--st-ink)]">
                  {formatPrice(yearly ? plan.yearlyPrice : plan.monthlyPrice)}
                </p>

                <p className={`relative m-0 mt-2 ${MUTED_TEXT}`}>
                  {pricing.periodLabel}
                  {yearly ? `, ${pricing.yearlyNote.toLowerCase()}` : ""}
                </p>

                <ul className="relative m-0 mt-8 flex list-none flex-col gap-3 border-t border-solid border-[color:var(--st-line)] p-0 pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm font-light leading-relaxed text-[color:var(--st-soft)]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-[color:var(--st-mute)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto pt-8">
                  <a
                    href={plan.cta.href}
                    onClick={handleAnchorClick}
                    className={`${plan.featured ? BTN_PRIMARY : BTN_SECONDARY} w-full`}
                  >
                    {plan.cta.label}
                  </a>
                </div>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
