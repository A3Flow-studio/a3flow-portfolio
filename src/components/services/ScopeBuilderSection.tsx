import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useId, useMemo, useRef, useState } from "react";
import {
  type ContactPrefill,
  SERVICE_ENGAGEMENT_MODES,
  type ServiceEngagementMode,
  SERVICES_CONTENT,
  type ServicePillarId,
} from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { useSmoothScroll } from "../layout/SmoothScrollProvider";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

interface ScopeBuilderSectionProps {
  onCarryBrief: (prefill: ContactPrefill) => void;
}

const PILLAR_LABEL_MAP: Record<ServicePillarId, string> = {
  "product-web": "Product & Web",
  "systems-ai": "Systems & AI",
  "interactive-tech": "Interactive Tech",
};

const STAGE_MARKERS = [
  { label: "Discover", align: "left" as const, posPct: 0 },
  { label: "Define", align: "left" as const, posPct: 24 },
  { label: "Develop", align: "left" as const, posPct: 50 },
  { label: "Deliver", align: "right" as const, posPct: 100 },
];

const LINE_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
};

const TAB_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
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

export function ScopeBuilderSection({
  onCarryBrief,
}: ScopeBuilderSectionProps) {
  const { handleAnchor, scrollToHash } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const modeGroupId = useId();
  const nonceRef = useRef(1);

  const [modeId, setModeId] =
    useState<ServiceEngagementMode["id"]>("full-project");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "ui-ux-systems",
    "web-platforms",
    "saas-systems",
  ]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeMode =
    SERVICE_ENGAGEMENT_MODES.find((mode) => mode.id === modeId) ??
    SERVICE_ENGAGEMENT_MODES[0];

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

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
      const startWeek = Math.max(1, Math.floor(scaledStart) + 1);
      const endWeek = Math.max(
        startWeek,
        Math.ceil(scaledStart + scaledDuration)
      );
      return {
        item,
        selected,
        start: scaledStart,
        end: scaledStart + scaledDuration,
        duration: scaledDuration,
        startWeek,
        endWeek,
      };
    });

    const selectedBars = scaledBars.filter((bar) => bar.selected);
    const maxSelectedEnd = selectedBars.reduce(
      (max, bar) => Math.max(max, bar.end),
      2
    );

    const totalWeeks = Math.max(2, Math.ceil(maxSelectedEnd));
    const minEstimate = Math.max(1, totalWeeks - (totalWeeks > 3 ? 1 : 0));
    const rangeText =
      minEstimate === totalWeeks
        ? `${totalWeeks}`
        : `${minEstimate} to ${totalWeeks}`;
    const unitLabel = totalWeeks === 1 ? "week" : "weeks";
    const weeks = Array.from({ length: totalWeeks }, (_, i) => i + 1);

    return {
      bars: scaledBars,
      selectedBars,
      totalWeeks,
      rangeText,
      unitLabel,
      weeks,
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

  const compactWeekTicks = plannerMetrics.totalWeeks > 8;

  return (
    <section
      id="scope-planner"
      aria-labelledby="planner-heading"
      className="py-20 lg:py-28"
    >
      {/* Top Row: Quiet Heading & Inline Engagement Mode Tabs */}
      <div className="flex flex-col items-start justify-between gap-6 border-b border-[var(--a3-line)] pb-6 md:flex-row md:items-end">
        <h2
          id="planner-heading"
          className="m-0 font-display text-[clamp(2.15rem,3.8vw,3.35rem)] font-normal leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)]"
        >
          Build your scope
        </h2>

        <LayoutGroup id={modeGroupId}>
          <div
            role="group"
            aria-label="Engagement mode"
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {SERVICE_ENGAGEMENT_MODES.map((mode) => {
              const active = mode.id === modeId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setModeId(mode.id)}
                  className={`relative min-h-[44px] cursor-pointer border-0 bg-transparent px-0 text-xs font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? "text-[var(--a3-ink)]"
                      : "text-[var(--a3-mute)] hover:text-[var(--a3-ink)]"
                  }`}
                >
                  <span>{mode.label}</span>
                  {active ? (
                    <motion.span
                      layoutId={`${modeGroupId}-underline`}
                      aria-hidden="true"
                      transition={
                        reducedMotion ? { duration: 0.01 } : TAB_SPRING
                      }
                      className="absolute inset-x-0 bottom-1.5 h-[1.5px] bg-[var(--a3-ink)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* Main Open-Canvas Asymmetric Split */}
      <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
        {/* Left: Dieter Rams Architectural Square-Toggle List */}
        <ul
          className="m-0 flex list-none flex-col p-0 lg:col-span-5"
          aria-label="Selectable studio disciplines"
        >
          {plannerMetrics.bars.map(({ item, selected }) => {
            const isHovered = hoveredId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleItem(item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  className="group flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-0 py-2 text-left transition-opacity"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`w-6 shrink-0 text-xs tabular-nums transition-colors duration-200 ${
                        selected || isHovered
                          ? "text-[var(--a3-ink)]"
                          : "text-[var(--a3-mute)]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.1rem,1.45vw,1.35rem)] font-normal tracking-[-0.02em] transition-colors duration-200 ${
                        selected
                          ? "text-[var(--a3-ink)]"
                          : isHovered
                            ? "text-[var(--a3-ink)]/85"
                            : "text-[var(--a3-mute)]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>

                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: selected ? 1 : isHovered ? 0.96 : 0.9,
                    }}
                    transition={
                      reducedMotion ? { duration: 0.01 } : TAB_SPRING
                    }
                    className={`size-[7px] shrink-0 transition-colors duration-200 ${
                      selected
                        ? "bg-[var(--a3-ink)]"
                        : isHovered
                          ? "border border-[var(--a3-ink)] bg-transparent"
                          : "border border-[var(--a3-mute)]/75 bg-transparent"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Monumental Rhythm Readout & Drafting Schedule Lines */}
        <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7">
          {/* Monumental Readout */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline gap-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${plannerMetrics.rangeText}-${modeId}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.24,
                    ease: STUDIO_EASE,
                  }}
                  className="font-display text-[clamp(3.6rem,6.8vw,6.1rem)] font-light leading-[0.94] tracking-[-0.04em] text-[var(--a3-ink)] tabular-nums"
                >
                  {plannerMetrics.rangeText}
                </motion.span>
              </AnimatePresence>
              <span className="font-display text-[clamp(1.25rem,1.9vw,1.7rem)] font-light tracking-[-0.02em] text-[var(--a3-mute)]">
                {plannerMetrics.unitLabel}
              </span>
            </div>

            <p className="m-0 text-xs text-[var(--a3-soft)]">
              Typical rhythm for your selection
            </p>

            <div className="min-h-[2.25rem] max-w-md pt-0.5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeMode.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.18,
                    ease: STUDIO_EASE,
                  }}
                  className="m-0 text-xs leading-[1.55] text-[var(--a3-mute)]"
                >
                  {activeMode.summary}
                </motion.p>
              </AnimatePresence>
            </div>

            <span aria-live="polite" className="sr-only">
              {String(selectedIds.length).padStart(2, "0")} of 07 disciplines
              selected, typical rhythm {plannerMetrics.rangeText}{" "}
              {plannerMetrics.unitLabel}, {activeMode.label} mode.
            </span>
          </div>

          {/* Architectural Drafting Lines + Axis */}
          <div className="flex flex-col gap-5">
            <ul
              className="m-0 flex min-h-[120px] list-none flex-col justify-end gap-2.5 p-0"
              aria-label="Selected discipline timeline"
            >
              <AnimatePresence initial={false}>
                {plannerMetrics.selectedBars.map(
                  ({ item, start, duration, startWeek, endWeek }) => {
                    const leftPct = Math.min(
                      96,
                      Math.max(0, (start / plannerMetrics.totalWeeks) * 100)
                    );
                    const rawWidthPct =
                      (duration / plannerMetrics.totalWeeks) * 100;
                    const widthPct = Math.max(
                      10,
                      Math.min(100 - leftPct, rawWidthPct)
                    );
                    const isHovered = hoveredId === item.id;
                    const isDimmed = Boolean(hoveredId && hoveredId !== item.id);
                    const weekSpanLabel =
                      startWeek === endWeek
                        ? `Week ${startWeek}`
                        : `Week ${startWeek} to ${endWeek}`;

                    return (
                      <motion.li
                        key={item.id}
                        layout={!reducedMotion}
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: isDimmed ? 0.28 : 1, y: 0 }}
                        exit={
                          reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                        }
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.22,
                          ease: STUDIO_EASE,
                        }}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className="flex min-h-[34px] items-center gap-5 transition-opacity duration-200"
                      >
                        <span
                          className={`w-6 shrink-0 text-xs tabular-nums transition-colors duration-200 ${
                            isHovered
                              ? "font-medium text-[var(--a3-ink)]"
                              : "text-[var(--a3-mute)]"
                          }`}
                        >
                          {item.index}
                        </span>

                        <div className="relative h-6 flex-1">
                          <motion.div
                            initial={false}
                            animate={{
                              left: `${leftPct}%`,
                              width: `${widthPct}%`,
                            }}
                            transition={
                              reducedMotion ? { duration: 0.01 } : LINE_SPRING
                            }
                            className="absolute inset-y-0 flex items-center"
                          >
                            {/* Hover inline week range label */}
                            <AnimatePresence>
                              {isHovered ? (
                                <motion.span
                                  initial={
                                    reducedMotion
                                      ? false
                                      : { opacity: 0, y: 2 }
                                  }
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 2 }}
                                  transition={{
                                    duration: reducedMotion ? 0.01 : 0.16,
                                  }}
                                  className="pointer-events-none absolute -top-3.5 left-0 whitespace-nowrap text-[11px] font-medium text-[var(--a3-ink)] tabular-nums"
                                >
                                  {weekSpanLabel}
                                </motion.span>
                              ) : null}
                            </AnimatePresence>

                            {/* Filled Start Node */}
                            <span
                              aria-hidden="true"
                              className="absolute left-0 size-[7px] -translate-x-1/2 rounded-full bg-[var(--a3-ink)]"
                            />
                            {/* Crisp Drafting Rule */}
                            <span
                              aria-hidden="true"
                              className={`block w-full bg-[var(--a3-ink)] transition-[height] duration-200 ${
                                isHovered ? "h-[1.5px]" : "h-px"
                              }`}
                            />
                            {/* Hollow End Node */}
                            <span
                              aria-hidden="true"
                              className="absolute right-0 size-[9px] translate-x-1/2 rounded-full border border-[var(--a3-ink)] bg-[var(--a3-bg)]"
                            />
                          </motion.div>
                        </div>
                      </motion.li>
                    );
                  }
                )}
              </AnimatePresence>
            </ul>

            {/* Drafting Axis: Week Ticks + Studio Stage Anchors */}
            <div className="pl-11">
              <div className="border-t border-[var(--a3-line)] pt-3">
                <div
                  className="grid text-[11px] text-[var(--a3-mute)] tabular-nums"
                  style={{
                    gridTemplateColumns: `repeat(${plannerMetrics.totalWeeks}, minmax(0, 1fr))`,
                  }}
                >
                  {plannerMetrics.weeks.map((week) => (
                    <span key={week} className="truncate pr-1">
                      <span className="hidden sm:inline">
                        {compactWeekTicks ? `W${week}` : `Week ${week}`}
                      </span>
                      <span className="sm:hidden">W{week}</span>
                    </span>
                  ))}
                </div>

                {/* 4 Process Stage Anchors */}
                <div className="mt-2.5 grid grid-cols-4 gap-2 text-xs font-medium text-[var(--a3-ink)] sm:relative sm:block sm:h-5">
                  {STAGE_MARKERS.map((stage) => (
                    <span
                      key={stage.label}
                      className={`sm:absolute sm:top-0 ${
                        stage.align === "right"
                          ? "text-right sm:right-0"
                          : "sm:text-left"
                      }`}
                      style={
                        stage.align === "right"
                          ? undefined
                          : { left: `${stage.posPct}%` }
                      }
                    >
                      {stage.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Row: Summary + Actions */}
      <div className="flex flex-col items-start justify-between gap-5 border-t border-[var(--a3-line)] pt-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-[var(--a3-ink)] tabular-nums">
            {String(selectedIds.length).padStart(2, "0")} of 07 selected, with 3
            Founders.
          </span>
          <span className="text-xs text-[var(--a3-mute)]">
            Timelines reflect a typical collaborative rhythm and are confirmed
            after discovery.
          </span>
        </div>

        <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
          <a
            href="#contact"
            onClick={handleAnchor}
            className="inline-flex min-h-[44px] items-center text-xs font-medium text-[var(--a3-ink)] underline decoration-[var(--a3-ink)]/70 underline-offset-4 transition-opacity hover:opacity-70"
          >
            Not sure yet
          </a>
          <motion.button
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.985 }}
            onClick={handleCarryBrief}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border-0 bg-[var(--a3-ink)] px-7 text-xs font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85"
          >
            Carry to Brief
          </motion.button>
        </div>
      </div>
    </section>
  );
}
