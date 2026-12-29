import { AnimatePresence, motion } from "motion/react";
import { Fragment, useState } from "react";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";
import { STUDIO_EASE } from "../ui/MotionPrimitives";
import { DomainPlateAsset, type DomainSlug } from "./DomainPlateAssets";

interface DomainEntry {
  id: DomainSlug;
  index: string;
  label: string;
  scopes: string[];
  note: string;
}

const DOMAIN_ENTRIES: readonly DomainEntry[] = [
  {
    id: "ai",
    index: "01",
    label: "AI",
    scopes: ["Digital Products"],
    note: "Private AI interface and workflow samples shared on request.",
  },
  {
    id: "game",
    index: "02",
    label: "Game",
    scopes: ["Digital Products", "Motion & 3D"],
    note: "Interactive web games and HUD systems. Private samples on request.",
  },
  {
    id: "saas",
    index: "03",
    label: "SaaS",
    scopes: ["Digital Products"],
    note: "Multi-view SaaS platforms and design systems. Private samples on request.",
  },
  {
    id: "erp",
    index: "04",
    label: "ERP",
    scopes: ["Digital Products"],
    note: "Structured operational dashboards built for daily clarity. Samples on request.",
  },
  {
    id: "brand-identity",
    index: "05",
    label: "Brand Identity",
    scopes: ["Brand"],
    note: "Full visual identity systems and brand books. Private samples on request.",
  },
  {
    id: "logo",
    index: "06",
    label: "Logo",
    scopes: ["Brand"],
    note: "Geometric marks and wordmarks engineered at every scale. Samples on request.",
  },
  {
    id: "apparel-cloth",
    index: "07",
    label: "Apparel & Cloth",
    scopes: ["Brand"],
    note: "Garment graphics, label systems, and seasonal drops. Samples on request.",
  },
  {
    id: "social-promo",
    index: "08",
    label: "Social & Promo Design",
    scopes: ["Brand"],
    note: "Modular Instagram feeds and launch promo kits. Samples on request.",
  },
  {
    id: "web3",
    index: "09",
    label: "Web3",
    scopes: ["Digital Products"],
    note: "Clean, credible interfaces for protocols and digital assets. Samples on request.",
  },
];

export interface SelectedDomainsRequest {
  domainLabel?: string;
  scopes: string[];
  note: string;
}

interface SelectedDomainsSectionProps {
  onRequestSamples: (request: SelectedDomainsRequest) => void;
}

export function SelectedDomainsSection({
  onRequestSamples,
}: SelectedDomainsSectionProps) {
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery("(pointer: fine)");

  const [hoveredId, setHoveredId] = useState<DomainSlug | null>(null);
  const [focusedId, setFocusedId] = useState<DomainSlug | null>(null);
  const [pinnedId, setPinnedId] = useState<DomainSlug | null>(null);

  const activeId = hoveredId ?? focusedId ?? pinnedId;
  const activeDomain =
    DOMAIN_ENTRIES.find((entry) => entry.id === activeId) ?? null;

  const triggerRequest = (domain: DomainEntry | null) => {
    if (domain) {
      onRequestSamples({
        domainLabel: domain.label,
        scopes: domain.scopes,
        note: `Requesting private ${domain.label} samples.`,
      });
      return;
    }
    onRequestSamples({
      scopes: ["Brand", "Digital Products"],
      note: "Requesting private portfolio samples across selected domains.",
    });
  };

  return (
    <section
      aria-labelledby="domains-heading"
      className="mt-20 lg:mt-28"
    >
      {/* Top Header */}
      <div className="flex items-baseline justify-between gap-4 pt-2">
        <h2
          id="domains-heading"
          className="m-0 font-display text-sm font-medium tracking-[-0.015em] text-[var(--a3-ink)]"
        >
          Selected Domains
        </h2>
        <span className="text-xs text-[var(--a3-mute)]">
          Nine fields, one studio
        </span>
      </div>

      {/* Monumental Running-Text Editorial Manifesto */}
      <div
        onMouseLeave={() => setHoveredId(null)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setFocusedId(null);
          }
        }}
        className="py-16 sm:py-24 lg:py-28"
      >
        <p className="m-0 max-w-[19ch] font-display text-[clamp(2rem,5vw,4.65rem)] font-normal leading-[1.24] tracking-[-0.032em] sm:max-w-none">
          <span
            className={`font-light text-[var(--a3-mute)] transition-opacity duration-300 ${
              activeId ? "opacity-30" : "opacity-100"
            }`}
          >
            We have shipped work across{" "}
          </span>

          {DOMAIN_ENTRIES.map((domain, idx) => {
            const isActive = activeId === domain.id;
            const isDimmed = Boolean(activeId && !isActive);
            const isPenultimate = idx === DOMAIN_ENTRIES.length - 2;
            const isLast = idx === DOMAIN_ENTRIES.length - 1;

            return (
              <Fragment key={domain.id}>
                <span className="inline">
                  <button
                    type="button"
                    aria-pressed={!isFinePointer ? pinnedId === domain.id : undefined}
                    onMouseEnter={() => {
                      if (isFinePointer) setHoveredId(domain.id);
                    }}
                    onFocus={() => setFocusedId(domain.id)}
                    onClick={() => {
                      if (isFinePointer) {
                        triggerRequest(domain);
                        return;
                      }
                      if (pinnedId === domain.id) {
                        triggerRequest(domain);
                      } else {
                        setPinnedId(domain.id);
                      }
                    }}
                    className={`relative m-0 inline cursor-pointer appearance-none border-0 bg-transparent p-0 text-left [font:inherit] [letter-spacing:inherit] transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isActive
                        ? "text-[var(--a3-ink)] opacity-100"
                        : isDimmed
                          ? "text-[var(--a3-ink)] opacity-25"
                          : "text-[var(--a3-ink)] opacity-100"
                    }`}
                  >
                    <span className="relative inline-block">
                      {domain.label}
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          scaleX: isActive ? 1 : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.28,
                          ease: STUDIO_EASE,
                        }}
                        className="pointer-events-none absolute inset-x-0 bottom-[-0.06em] h-[2px] origin-left bg-[var(--a3-ink)]"
                      />
                    </span>
                    <sup
                      className={`ml-[0.14em] align-super font-sans text-[0.23em] font-normal tracking-[0.02em] tabular-nums transition-opacity duration-300 ${
                        isActive ? "text-[var(--a3-ink)] opacity-85" : "text-[var(--a3-mute)] opacity-80"
                      }`}
                    >
                      {domain.index}
                    </sup>
                  </button>

                  {/* Inline Expanding Obsidian Micro-Plate */}
                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.span
                        key={`${domain.id}-plate`}
                        aria-hidden="true"
                        initial={
                          reducedMotion
                            ? { opacity: 0 }
                            : {
                                width: 0,
                                marginLeft: 0,
                                marginRight: 0,
                                opacity: 0,
                              }
                        }
                        animate={
                          reducedMotion
                            ? { opacity: 1 }
                            : {
                                width: "1.65em",
                                marginLeft: "0.26em",
                                marginRight: "0.08em",
                                opacity: 1,
                              }
                        }
                        exit={
                          reducedMotion
                            ? { opacity: 0 }
                            : {
                                width: 0,
                                marginLeft: 0,
                                marginRight: 0,
                                opacity: 0,
                              }
                        }
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.34,
                          ease: STUDIO_EASE,
                        }}
                        className="inline-flex h-[0.92em] shrink-0 items-center justify-center overflow-hidden bg-[var(--a3-ink)] align-middle"
                        style={
                          reducedMotion
                            ? {
                                width: "1.65em",
                                marginLeft: "0.26em",
                                marginRight: "0.08em",
                              }
                            : undefined
                        }
                      >
                        <span className="block h-[0.92em] w-[1.65em] shrink-0">
                          <DomainPlateAsset
                            id={domain.id}
                            reducedMotion={reducedMotion}
                          />
                        </span>
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </span>

                {isLast ? (
                  <span
                    className={`transition-opacity duration-300 ${
                      activeId ? "opacity-25" : "opacity-100"
                    }`}
                  >
                    .
                  </span>
                ) : isPenultimate ? (
                  <span
                    className={`font-light text-[var(--a3-mute)] transition-opacity duration-300 ${
                      activeId ? "opacity-25" : "opacity-100"
                    }`}
                  >
                    {" "}
                    and{" "}
                  </span>
                ) : (
                  <span
                    className={`transition-opacity duration-300 ${
                      activeId ? "opacity-25" : "opacity-100"
                    }`}
                  >
                    ,{" "}
                  </span>
                )}
              </Fragment>
            );
          })}
        </p>
      </div>

      {/* Bottom Synced Status Bar */}
      <div className="grid grid-cols-1 gap-3 pt-2 text-xs sm:grid-cols-12 sm:items-center">
        <div className="min-h-[20px] sm:col-span-3">
          <AnimatePresence mode="wait">
            {activeDomain ? (
              <motion.span
                key={`left-${activeDomain.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.16,
                  ease: STUDIO_EASE,
                }}
                className="inline-block font-medium text-[var(--a3-ink)] tabular-nums"
              >
                {activeDomain.index} {activeDomain.label}
              </motion.span>
            ) : (
              <motion.span
                key="left-idle"
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.16,
                  ease: STUDIO_EASE,
                }}
                className="inline-block text-[var(--a3-mute)]"
              >
                Built by Three. Shipped as One.
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="min-h-[20px] sm:col-span-6 sm:text-center">
          <AnimatePresence mode="wait">
            {activeDomain ? (
              <motion.span
                key={`mid-${activeDomain.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.16,
                  ease: STUDIO_EASE,
                }}
                className="inline-block text-[var(--a3-soft)]"
              >
                {activeDomain.note}
              </motion.span>
            ) : (
              <motion.span
                key="mid-idle"
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.16,
                  ease: STUDIO_EASE,
                }}
                className="inline-block text-[var(--a3-mute)]"
              >
                The public archive is a curated subset.
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="sm:col-span-3 sm:text-right">
          <button
            type="button"
            onClick={() => triggerRequest(activeDomain)}
            className="inline-flex min-h-[44px] cursor-pointer items-center border-0 bg-transparent p-0 font-medium text-[var(--a3-ink)] underline decoration-[var(--a3-ink)]/75 underline-offset-4 transition-opacity hover:opacity-70"
          >
            {activeDomain
              ? `Request ${activeDomain.label} samples`
              : "Request private samples"}
          </button>
        </div>
      </div>
    </section>
  );
}
