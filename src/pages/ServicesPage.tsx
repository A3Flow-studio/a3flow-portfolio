import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import {
  type ContactPrefill,
  SERVICE_ENGAGEMENT_MODES,
  type ServiceEngagementMode,
  SERVICES_CONTENT,
  SERVICES_FAQ,
  type ServicePillarId,
  STUDIO_DOMAINS,
} from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { PageBreadcrumb } from "../components/layout/PageBreadcrumb";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { StudioFloorplan } from "../components/services/StudioFloorplan";
import { MaskedLineReveal, STUDIO_EASE } from "../components/ui/MotionPrimitives";

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onCarryBrief: (prefill: ContactPrefill) => void;
}

const PILLAR_LABEL_MAP: Record<ServicePillarId, string> = {
  brand: "Brand",
  digital: "Digital Products",
  "motion-3d": "Motion & 3D",
};

function mapPillarIdsToContactScopes(pillarIds: ServicePillarId[]): string[] {
  const unique = Array.from(new Set(pillarIds));
  return unique.map((id) => PILLAR_LABEL_MAP[id]);
}

function mapWeeksToTimeline(
  totalWeeks: number
): "2 to 4 weeks" | "1 to 2 months" | "Flexible" {
  if (totalWeeks <= 4) return "2 to 4 weeks";
  if (totalWeeks <= 8) return "1 to 2 months";
  return "Flexible";
}

export function ServicesPage({ onNavigate, onCarryBrief }: ServicesPageProps) {
  const { handleAnchor, scrollToHash } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const [modeId, setModeId] =
    useState<ServiceEngagementMode["id"]>("full-project");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "brand-identity",
    "web",
    "motion",
  ]);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    SERVICES_FAQ[0]?.id ?? null
  );

  const nonceRef = useRef(1);

  const activeMode =
    SERVICE_ENGAGEMENT_MODES.find((mode) => mode.id === modeId) ??
    SERVICE_ENGAGEMENT_MODES[0];

  const togglePlannerItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  // Compute normalized architectural week span so earliest selected item starts at Week 1
  const plannerMetrics = useMemo(() => {
    const chosen = SERVICES_CONTENT.items.filter((item) =>
      selectedIds.includes(item.id)
    );
    const minStart =
      chosen.length > 0
        ? Math.min(...chosen.map((item) => item.typicalWeeks.startOffset))
        : 0;

    const scaledBars = SERVICES_CONTENT.items.map((item) => {
      const selected = selectedIds.includes(item.id);
      const rawStart = Math.max(0, item.typicalWeeks.startOffset - minStart);
      const scaledStart = rawStart * activeMode.speedFactor;
      const scaledDuration = Math.max(
        1,
        Math.round(item.typicalWeeks.duration * activeMode.speedFactor * 10) / 10
      );
      return {
        item,
        selected,
        start: scaledStart,
        end: scaledStart + scaledDuration,
        duration: scaledDuration,
      };
    });

    const maxSelectedEnd = scaledBars
      .filter((bar) => bar.selected)
      .reduce((max, bar) => Math.max(max, bar.end), 2);

    const totalWeeks = Math.max(2, Math.ceil(maxSelectedEnd));
    const minEstimate = Math.max(1, totalWeeks - (totalWeeks > 3 ? 1 : 0));

    return {
      bars: scaledBars,
      totalWeeks,
      rhythmLabel:
        minEstimate === totalWeeks
          ? `${totalWeeks} weeks`
          : `${minEstimate} to ${totalWeeks} weeks`,
    };
  }, [activeMode.speedFactor, selectedIds]);

  const handleCarryBrief = () => {
    const chosen = SERVICES_CONTENT.items.filter((item) =>
      selectedIds.includes(item.id)
    );
    const scopeNames = mapPillarIdsToContactScopes(
      chosen.map((item) => item.pillarId)
    );
    const titles = chosen.map((item) => item.title).join(", ");
    nonceRef.current += 1;
    onCarryBrief({
      scopes: scopeNames,
      engagement: activeMode.contactPath,
      timeline: mapWeeksToTimeline(plannerMetrics.totalWeeks),
      note: `Scope planner selection (${activeMode.label}): ${titles}.`,
      nonce: nonceRef.current,
    });
    scrollToHash("#contact");
  };

  return (
    <div className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-20 pt-24 text-[var(--a3-ink)] lg:pb-24 lg:pt-28">
      {/* Opening Band with Body Breadcrumb */}
      <PageBreadcrumb
        className="!mb-6 sm:!mb-8"
        items={[{ label: "Home", href: "/" }, { label: "Services" }]}
        onNavigate={onNavigate}
      />

      <header className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:gap-12 lg:pb-10">
        <div className="lg:col-span-7">
          <h1 className="m-0 font-display text-[clamp(2.75rem,5.8vw,4.85rem)] font-medium leading-[0.98] tracking-[-0.036em] text-[var(--a3-ink)]">
            <MaskedLineReveal active>Seven disciplines,</MaskedLineReveal>
            <MaskedLineReveal active delay={0.07}>
              <span className="font-light text-[var(--a3-mute)]">
                under one roof.
              </span>
            </MaskedLineReveal>
          </h1>
        </div>

        <div className="flex flex-col items-start gap-2 text-left lg:col-span-4 lg:col-start-9 lg:pb-1">
          <p className="m-0 max-w-sm text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
            Three founders, three wings, open doors between them. Enter wherever
            your project begins.
          </p>
        </div>
      </header>

      <StudioFloorplan
        services={SERVICES_CONTENT.items}
        onOpenService={(serviceId) => onNavigate(`/services/${serviceId}`)}
      />

      {/* Selected Domains Band */}
      <section
        aria-labelledby="domains-heading"
        className="mt-20 border-y border-[var(--a3-line)] py-16 lg:mt-28 lg:py-24"
      >
        <div className="flex flex-col items-start justify-between gap-6 pb-12 md:flex-row md:items-end">
          <h2
            id="domains-heading"
            className="m-0 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)]"
          >
            Selected{" "}
            <span className="font-light text-[var(--a3-mute)]">Domains</span>
          </h2>
          <p className="m-0 max-w-md text-sm leading-[1.6] text-[var(--a3-soft)] md:text-right">
            Our public archive highlights a curated subset. Private samples
            across these industries are available on request.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 border-l border-t border-[var(--a3-line)] p-0 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIO_DOMAINS.map((domain, idx) => (
            <li
              key={domain}
              className="flex min-h-[88px] items-baseline justify-between gap-4 border-b border-r border-[var(--a3-line)] px-6 py-7 transition-colors duration-250 hover:bg-[var(--a3-ink)] hover:text-[var(--a3-on-ink)]"
            >
              <span className="font-display text-lg font-normal tracking-[-0.02em]">
                {domain}
              </span>
              <span className="text-xs opacity-55 tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Interactive Scope & Rhythm Planner */}
      <section
        id="scope-planner"
        aria-labelledby="planner-heading"
        className="py-20 lg:py-28"
      >
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2
            id="planner-heading"
            className="m-0 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)]"
          >
            Build Your{" "}
            <span className="font-light text-[var(--a3-mute)]">Scope</span>
          </h2>
          <p className="m-0 max-w-md text-sm leading-[1.6] text-[var(--a3-soft)] md:text-right">
            Select the disciplines you need and pick how you prefer to work. The
            rhythm adjusts automatically and carries directly into your brief.
          </p>
        </div>

        <div className="border border-[var(--a3-line-strong)] bg-[var(--a3-surface)]">
          {/* Top Mode Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--a3-line)] px-6 py-4 sm:px-8">
            <div
              role="group"
              aria-label="Engagement mode"
              className="flex flex-wrap border border-[var(--a3-line-strong)]"
            >
              {SERVICE_ENGAGEMENT_MODES.map((mode, idx) => {
                const active = mode.id === modeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setModeId(mode.id)}
                    className={`min-h-[44px] cursor-pointer border-0 px-4 text-xs font-medium transition-colors ${
                      idx > 0
                        ? "border-l border-[var(--a3-line-strong)]"
                        : ""
                    } ${
                      active
                        ? "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                        : "bg-transparent text-[var(--a3-ink)] hover:bg-[var(--a3-subtle)]"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[var(--a3-mute)] tabular-nums">
              {String(selectedIds.length).padStart(2, "0")} of 07 selected
            </span>
          </div>

          {/* Planner Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 border-b border-[var(--a3-line)] p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div className="flex flex-col gap-5">
                <p className="m-0 text-sm leading-[1.65] text-[var(--a3-soft)]">
                  {activeMode.summary}
                </p>

                <div className="border-t border-[var(--a3-line)] pt-4">
                  <span className="block text-xs text-[var(--a3-mute)]">
                    Best for
                  </span>
                  <p className="m-0 mt-1 text-sm leading-[1.55] text-[var(--a3-ink)]">
                    {activeMode.bestFor}
                  </p>
                </div>

                <div className="grid grid-cols-2 border border-[var(--a3-line)]">
                  <div className="border-r border-[var(--a3-line)] p-4">
                    <span className="block text-xs text-[var(--a3-mute)]">
                      Typical rhythm
                    </span>
                    <span className="mt-1.5 block font-display text-lg font-medium text-[var(--a3-ink)] tabular-nums">
                      {plannerMetrics.rhythmLabel}
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="block text-xs text-[var(--a3-mute)]">
                      Studio team
                    </span>
                    <span className="mt-1.5 block font-display text-lg font-medium text-[var(--a3-ink)]">
                      3 Founders
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCarryBrief}
                  className="inline-flex min-h-[50px] cursor-pointer items-center gap-3 bg-[var(--a3-ink)] px-6 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85"
                >
                  <span>Carry to Brief</span>
                  <ArrowDown aria-hidden="true" className="size-4" />
                </button>
                <a
                  href="#contact"
                  onClick={handleAnchor}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
                >
                  <span>Not sure yet</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:col-span-8">
              <div className="mb-3 hidden items-center justify-between gap-4 border-b border-[var(--a3-line)] pb-3 text-xs text-[var(--a3-mute)] sm:flex">
                <span className="w-52 shrink-0">Discipline</span>
                <div className="flex flex-1 items-center justify-between tabular-nums">
                  <span>Week 01</span>
                  <span>
                    Week {String(plannerMetrics.totalWeeks).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <ul className="m-0 flex list-none flex-col p-0">
                {plannerMetrics.bars.map(
                  ({ item, selected, start, duration }) => {
                    const leftPct = Math.min(
                      100,
                      Math.max(0, (start / plannerMetrics.totalWeeks) * 100)
                    );
                    const rawWidthPct =
                      (duration / plannerMetrics.totalWeeks) * 100;
                    const widthPct = Math.max(
                      8,
                      Math.min(100 - leftPct, rawWidthPct)
                    );

                    return (
                      <li
                        key={item.id}
                        className="border-b border-[var(--a3-line)] last:border-b-0"
                      >
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => togglePlannerItem(item.id)}
                          className="flex min-h-[52px] w-full cursor-pointer flex-col justify-center gap-2.5 border-0 bg-transparent px-0 py-3 text-left transition-opacity hover:opacity-80 sm:flex-row sm:items-center sm:gap-4"
                        >
                          <span className="flex shrink-0 items-center gap-3 sm:w-52">
                            <span
                              aria-hidden="true"
                              className={`inline-flex size-4 shrink-0 items-center justify-center border transition-colors ${
                                selected
                                  ? "border-[var(--a3-ink)] bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                                  : "border-[var(--a3-line-strong)] bg-transparent"
                              }`}
                            >
                              {selected ? (
                                <Check aria-hidden="true" className="size-3" />
                              ) : null}
                            </span>
                            <span
                              className={`text-sm ${
                                selected
                                  ? "font-medium text-[var(--a3-ink)]"
                                  : "text-[var(--a3-mute)]"
                              }`}
                            >
                              {item.title}
                            </span>
                          </span>

                          <span
                            aria-hidden="true"
                            className="relative h-5 w-full flex-1 bg-[var(--a3-subtle)]"
                          >
                            {selected ? (
                              <motion.span
                                layout={false}
                                initial={false}
                                animate={{
                                  left: `${leftPct}%`,
                                  width: `${widthPct}%`,
                                  opacity: 1,
                                }}
                                transition={{
                                  duration: reducedMotion ? 0.01 : 0.34,
                                  ease: STUDIO_EASE,
                                }}
                                className="absolute inset-y-0 bg-[var(--a3-ink)]"
                              />
                            ) : null}
                          </span>
                        </button>
                      </li>
                    );
                  }
                )}
              </ul>

              <p className="m-0 mt-5 text-xs text-[var(--a3-mute)]">
                Timelines reflect a typical collaborative rhythm and are
                confirmed after discovery.
              </p>
            </div>
          </div>
        </div>
      </section>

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
  );
}
