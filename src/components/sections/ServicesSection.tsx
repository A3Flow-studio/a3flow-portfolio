import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  SERVICES_CONTENT,
  type ServiceItem,
  type ServicePillarId,
} from "../../data/a3flowContent";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";
import { useSmoothScroll } from "../layout/SmoothScrollProvider";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

const JUMP_STOPS = [0.04, 0.5, 0.96] as const;

const PILLAR_ACCENTS: Record<
  ServicePillarId,
  { badge: string; arrow: string; rail: string }
> = {
  "product-web": {
    badge: "bg-[var(--a3-cobalt)] text-[var(--a3-cobalt-on)]",
    arrow: "text-[var(--a3-cobalt-ink)]",
    rail: "bg-[var(--a3-cobalt)]",
  },
  "systems-ai": {
    badge: "bg-[var(--a3-vermilion)] text-[var(--a3-vermilion-on)]",
    arrow: "text-[var(--a3-vermilion-ink)]",
    rail: "bg-[var(--a3-vermilion)]",
  },
  "interactive-tech": {
    badge: "bg-[var(--a3-lime)] text-[var(--a3-lime-on)]",
    arrow: "text-[var(--a3-lime-ink)]",
    rail: "bg-[var(--a3-ink)]",
  },
};

function getServicesByPillar(pillarId: ServicePillarId): ServiceItem[] {
  return SERVICES_CONTENT.items.filter((item) => item.pillarId === pillarId);
}

function lerp3(p: number, v0: number, v1: number, v2: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  if (clamped <= 0.5) {
    return v0 + (v1 - v0) * (clamped / 0.5);
  }
  return v1 + (v2 - v1) * ((clamped - 0.5) / 0.5);
}

function ServicesCinemaStage() {
  const { handleAnchor } = useSmoothScroll();
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<0 | 1 | 2>(0);
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next: 0 | 1 | 2 = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    setHoveredServiceId(null);
  }, [activeIndex]);

  // Breathing GPU-composited clip-path aperture:
  // 01 Product & Web (tall portrait) -> 02 Systems & AI (balanced landscape) -> 03 Interactive Tech (widescreen cinema)
  const apertureClip = useTransform(scrollYProgress, (p) => {
    const y = lerp3(p, 0, 6, 15);
    const x = lerp3(p, 14, 3, 0);
    return `inset(${y.toFixed(2)}% ${x.toFixed(2)}% ${y.toFixed(2)}% ${x.toFixed(2)}%)`;
  });

  // Smooth cross-fades and subtle scale settle across all 3 plates
  const plate1Opacity = useTransform(scrollYProgress, [0, 0.28, 0.42], [1, 1, 0]);
  const plate1Scale = useTransform(scrollYProgress, [0, 0.42], [1, 1.08]);

  const plate2Opacity = useTransform(
    scrollYProgress,
    [0.26, 0.42, 0.62, 0.78],
    [0, 1, 1, 0]
  );
  const plate2Scale = useTransform(scrollYProgress, [0.26, 0.78], [1.09, 1]);

  const plate3Opacity = useTransform(scrollYProgress, [0.62, 0.78, 1], [0, 1, 1]);
  const plate3Scale = useTransform(scrollYProgress, [0.62, 1], [1.09, 1]);

  const scrollToPillar = useCallback((idx: 0 | 1 | 2) => {
    const el = runwayRef.current;
    if (!el) return;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const runwayTop = el.getBoundingClientRect().top + window.scrollY;
    const targetTop = runwayTop + JUMP_STOPS[idx] * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }, []);

  const [pillarProductWeb, pillarSystemsAi, pillarInteractive] =
    SERVICES_CONTENT.pillars;
  const activePillar = SERVICES_CONTENT.pillars[activeIndex];
  const activeItems = getServicesByPillar(activePillar.id);
  const activeWhisper =
    activeItems.find((item) => item.id === hoveredServiceId)?.description ??
    activePillar.summary;

  return (
    <div ref={runwayRef} className="relative h-[310svh]">
      <div className="sticky top-0 flex h-svh min-h-[680px] w-full flex-col justify-between overflow-hidden px-[5vw] py-10 lg:py-14">
        <div className="grid flex-1 grid-cols-12 items-center gap-6">
          {/* Left Margin: Live Counter + Vertical Chapter Rail */}
          <div className="col-span-3 flex flex-col items-start justify-center gap-6">
            <span
              className={`inline-flex items-center px-2.5 py-1 text-xs font-medium tracking-[0.06em] tabular-nums transition-colors duration-300 ${PILLAR_ACCENTS[activePillar.id].badge}`}
            >
              {activePillar.index} / 03
            </span>

            <nav
              aria-label="Service chapters"
              className="flex flex-col items-start"
            >
              {SERVICES_CONTENT.pillars.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Jump to ${pillar.title}`}
                    onClick={() => scrollToPillar(idx as 0 | 1 | 2)}
                    className={`flex min-h-[44px] cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-xs tabular-nums transition-colors ${
                      isActive
                        ? "font-medium text-[var(--a3-ink)]"
                        : "text-[var(--a3-mute)] hover:text-[var(--a3-ink)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`transition-[width,background-color] duration-300 ${
                        isActive
                          ? `h-[2px] w-8 ${PILLAR_ACCENTS[pillar.id].rail}`
                          : "h-px w-4 bg-current opacity-50"
                      }`}
                    />
                    <span>{pillar.index}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center Stage: Breathing Aperture Frame */}
          <div className="col-span-6 flex items-center justify-center">
            <div className="relative h-[56svh] max-h-[560px] w-full max-w-[740px]">
              <motion.div
                style={{ clipPath: apertureClip }}
                className="relative size-full overflow-hidden bg-[var(--a3-subtle)] will-change-[clip-path]"
              >
                <motion.img
                  src={pillarProductWeb.image}
                  alt={pillarProductWeb.imageAlt}
                  style={{ opacity: plate1Opacity, scale: plate1Scale }}
                  className="absolute inset-0 size-full object-cover will-change-[opacity,transform]"
                />
                <motion.img
                  src={pillarSystemsAi.image}
                  alt={pillarSystemsAi.imageAlt}
                  style={{ opacity: plate2Opacity, scale: plate2Scale }}
                  className="absolute inset-0 size-full object-cover will-change-[opacity,transform]"
                />
                <motion.img
                  src={pillarInteractive.image}
                  alt={pillarInteractive.imageAlt}
                  style={{ opacity: plate3Opacity, scale: plate3Scale }}
                  className="absolute inset-0 size-full object-cover will-change-[opacity,transform]"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Margin: Active Pillar's Quiet Service Links */}
          <div className="col-span-3 flex flex-col items-end justify-center">
            <AnimatePresence mode="wait">
              <motion.ul
                key={activePillar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: STUDIO_EASE }}
                onMouseLeave={() => setHoveredServiceId(null)}
                className="m-0 flex list-none flex-col items-end gap-1 p-0"
              >
                {activeItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href="#contact"
                      onClick={handleAnchor}
                      onMouseEnter={() => setHoveredServiceId(item.id)}
                      onFocus={() => setHoveredServiceId(item.id)}
                      onBlur={() => setHoveredServiceId(null)}
                      className="group inline-flex min-h-[44px] items-center justify-end gap-1.5 text-right font-display text-[1.0625rem] font-normal tracking-[-0.02em] text-[var(--a3-ink)] transition-opacity hover:opacity-70 lg:text-[1.2rem]"
                    >
                      <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[var(--a3-line-strong)]">
                        {item.title}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className={`size-3.5 shrink-0 opacity-0 transition-[opacity,transform] duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 ${PILLAR_ACCENTS[activePillar.id].arrow}`}
                      />
                    </a>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Centered Pillar Title & Fixed-Height Whisper Line */}
        <div className="pt-4 text-center">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h3
                key={activePillar.id}
                initial={{ y: "26%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-22%", opacity: 0 }}
                transition={{ duration: 0.38, ease: STUDIO_EASE }}
                className="m-0 font-display text-[clamp(2rem,3.6vw,3.35rem)] font-light leading-[1] tracking-[-0.032em] text-[var(--a3-ink)]"
              >
                {activePillar.title}
              </motion.h3>
            </AnimatePresence>
          </div>

          <div className="mx-auto mt-2.5 min-h-[2.75rem] max-w-lg">
            <AnimatePresence mode="wait">
              <motion.p
                key={hoveredServiceId ?? activePillar.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: STUDIO_EASE }}
                className="m-0 text-sm leading-[1.6] text-[var(--a3-mute)]"
              >
                {activeWhisper}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesMobileStack() {
  const { handleAnchor } = useSmoothScroll();
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  return (
    <div>
      {SERVICES_CONTENT.pillars.map((pillar, pIdx) => {
        const items = getServicesByPillar(pillar.id);

        return (
          <article
            key={pillar.id}
            className="border-t border-[var(--a3-line)] px-[5vw] py-14 sm:py-16"
          >
            <div className="flex flex-col gap-5">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--a3-subtle)]">
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  className="size-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <span className="text-xs tracking-[0.04em] text-[var(--a3-mute)] tabular-nums">
                  {pillar.index} / 03
                </span>
                {pIdx === 0 ? (
                  <h2
                    id="services-heading-mobile"
                    className="m-0 font-display text-[clamp(2.1rem,8vw,3.1rem)] font-light leading-[1] tracking-[-0.032em] text-[var(--a3-ink)]"
                  >
                    {pillar.title}
                  </h2>
                ) : (
                  <h3 className="m-0 font-display text-[clamp(2.1rem,8vw,3.1rem)] font-light leading-[1] tracking-[-0.032em] text-[var(--a3-ink)]">
                    {pillar.title}
                  </h3>
                )}
                <p className="m-0 max-w-md text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
                  {pillar.summary}
                </p>
              </div>
            </div>

            <ul className="m-0 mt-8 flex list-none flex-col p-0">
              {items.map((item) => {
                const isExpanded = expandedMobileId === item.id;
                return (
                  <li
                    key={item.id}
                    className="border-t border-[var(--a3-line)] last:border-b"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedMobileId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-between border-0 bg-transparent py-3 pr-2 text-left font-display text-[1.15rem] font-normal tracking-[-0.02em] text-[var(--a3-ink)]"
                      >
                        <span>{item.title}</span>
                      </button>
                      <a
                        href="#contact"
                        onClick={handleAnchor}
                        aria-label={`Inquire about ${item.title}`}
                        className="inline-flex size-11 shrink-0 items-center justify-center text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
                      >
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    </div>
                    {isExpanded ? (
                      <p className="m-0 pb-4 pr-11 text-[0.875rem] leading-[1.6] text-[var(--a3-soft)]">
                        {item.description}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

export function ServicesSection() {
  const reducedMotion = useReducedMotion();
  const isCinemaViewport = useMediaQuery(
    "(min-width: 768px) and (min-height: 680px)"
  );
  const useCinemaStage = isCinemaViewport && !reducedMotion;

  useEffect(() => {
    SERVICES_CONTENT.pillars.forEach((pillar) => {
      const img = new Image();
      img.src = pillar.image;
    });
  }, []);

  return (
    <section
      id="services"
      aria-labelledby={
        useCinemaStage ? "services-heading" : "services-heading-mobile"
      }
      className="relative bg-[var(--a3-bg)] text-[var(--a3-ink)]"
    >
      {/* Opening Quiet Centered Header Band */}
      <div className="border-t border-[var(--a3-line)] px-[5vw] pb-10 pt-24 text-center lg:pb-12 lg:pt-32">
        <h2
          id={useCinemaStage ? "services-heading" : undefined}
          className="m-0 font-display text-[clamp(2.75rem,5.2vw,4.75rem)] font-medium leading-[0.96] tracking-[-0.036em] text-[var(--a3-ink)]"
        >
          Our <span className="font-light text-[var(--a3-mute)]">Services</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
          Seven disciplines across three pillars, shaped directly by our
          founders.
        </p>
      </div>

      {useCinemaStage ? <ServicesCinemaStage /> : <ServicesMobileStack />}
    </section>
  );
}
