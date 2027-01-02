import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import {
  type ContactPrefill,
  SERVICES_CONTENT,
  SERVICES_FAQ,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { ServicesSection } from "../components/sections/ServicesSection";
import { ScopeBuilderSection } from "../components/services/ScopeBuilderSection";
import {
  SelectedDomainsSection,
  type SelectedDomainsRequest,
} from "../components/services/SelectedDomainsSection";
import { StudioFloorplan } from "../components/services/StudioFloorplan";
import { STUDIO_EASE } from "../components/ui/MotionPrimitives";

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onCarryBrief: (prefill: ContactPrefill) => void;
}

export function ServicesPage({ onNavigate, onCarryBrief }: ServicesPageProps) {
  const { scrollToHash } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    SERVICES_FAQ[0]?.id ?? null
  );

  const nonceRef = useRef(1);

  const handleRequestDomainSamples = (request: SelectedDomainsRequest) => {
    nonceRef.current += 1;
    onCarryBrief({
      scopes: request.scopes,
      engagement: "Direct Studio",
      timeline: "Flexible",
      note: request.note,
      nonce: nonceRef.current,
    });
    scrollToHash("#contact");
  };

  return (
    <div className="min-h-svh bg-[var(--a3-bg)] text-[var(--a3-ink)]">
      <ServicesSection
        asPageHero
        onOpenService={(serviceId) => onNavigate(`/services/${serviceId}`)}
      />

      <div className="px-[5vw] pb-20 pt-20 lg:pb-24 lg:pt-24">
      <StudioFloorplan
        services={SERVICES_CONTENT.items}
        onOpenService={(serviceId) => onNavigate(`/services/${serviceId}`)}
      />

      <SelectedDomainsSection onRequestSamples={handleRequestDomainSamples} />

      <ScopeBuilderSection onCarryBrief={onCarryBrief} />

      {/* Editorial FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="grid grid-cols-1 gap-10 border-t border-[var(--a3-line)] pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-24"
      >
        <div className="flex flex-col gap-3 lg:col-span-4">
          <h2
            id="faq-heading"
            className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
          >
            Questions Clients{" "}
            <span className="font-light text-[var(--a3-mute)]">Ask</span>
          </h2>
          <p className="m-0 max-w-xs text-sm leading-[1.6] text-[var(--a3-soft)]">
            Clear answers before we begin. Anything else can be covered in your
            brief below.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="m-0 list-none border-t border-[var(--a3-line)] p-0">
            {SERVICES_FAQ.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <li key={faq.id} className="border-b border-[var(--a3-line)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent px-0 py-5 text-left text-[var(--a3-ink)] transition-opacity hover:opacity-75"
                  >
                    <span className="font-display text-lg font-normal tracking-[-0.018em] sm:text-xl">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[var(--a3-mute)]">
                      {isOpen ? (
                        <Minus aria-hidden="true" className="size-4" />
                      ) : (
                        <Plus aria-hidden="true" className="size-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.28,
                          ease: STUDIO_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="m-0 max-w-2xl pb-6 text-[0.9375rem] leading-[1.68] text-[var(--a3-soft)]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      </div>
    </div>
  );
}
