import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { type MouseEvent, useMemo, useRef } from "react";
import {
  type ContactPrefill,
  SERVICES_CONTENT,
  type ServiceItem,
  WORKS_CONTENT,
  type WorkProject,
} from "../data/a3flowContent";
import {
  getServiceDetail,
  ROOM_CONNECTIONS,
  ROOM_DESCRIPTIONS,
} from "../data/serviceDetails";
import { useReducedMotion } from "../lib/motion";
import { PageBreadcrumb } from "../components/layout/PageBreadcrumb";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { MaskedLineReveal, STUDIO_EASE } from "../components/ui/MotionPrimitives";
import { WorkPreviewVisual } from "../components/works/WorkPreviewVisual";

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string) => void;
  onCarryBrief: (prefill: ContactPrefill) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onCarryBrief,
}: ServiceDetailPageProps) {
  const { scrollToHash } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const nonceRef = useRef(1);

  const detail = getServiceDetail(service.id);

  const currentIdx = SERVICES_CONTENT.items.findIndex(
    (item) => item.id === service.id
  );
  const nextService =
    SERVICES_CONTENT.items[
      (currentIdx + 1) % SERVICES_CONTENT.items.length
    ];

  const relatedProjects = useMemo(() => {
    const projectMap = new Map<string, WorkProject>(
      WORKS_CONTENT.projects.map((project) => [project.id, project])
    );
    return detail.relatedProjectIds
      .map((id) => projectMap.get(id))
      .filter((project): project is WorkProject => Boolean(project));
  }, [detail.relatedProjectIds]);

  const connectedServices = useMemo(() => {
    const serviceMap = new Map<string, ServiceItem>(
      SERVICES_CONTENT.items.map((item) => [item.id, item])
    );
    const ids = ROOM_CONNECTIONS[service.id] ?? [];
    return ids
      .map((id) => serviceMap.get(id))
      .filter((item): item is ServiceItem => Boolean(item));
  }, [service.id]);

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

  const handleStartBrief = () => {
    nonceRef.current += 1;
    onCarryBrief({
      scopes: [detail.wingLabel],
      engagement: "Direct Studio",
      timeline:
        service.typicalWeeks.duration <= 3 ? "2 to 4 weeks" : "1 to 2 months",
      note: `Interested in ${service.title}.`,
      nonce: nonceRef.current,
    });
    scrollToHash("#contact");
  };

  return (
    <article
      aria-labelledby="service-detail-heading"
      className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-20 pt-24 text-[var(--a3-ink)] lg:pb-28 lg:pt-28"
    >
      <PageBreadcrumb
        className="!mb-6 sm:!mb-8"
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        onNavigate={onNavigate}
      />

      {/* 1. Opening Band (What & Why) */}
      <header className="grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <h1
            id="service-detail-heading"
            className="m-0 font-display text-[clamp(2.75rem,5.8vw,4.9rem)] font-medium leading-[0.96] tracking-[-0.036em] text-[var(--a3-ink)]"
          >
            <MaskedLineReveal active>{service.title}</MaskedLineReveal>
          </h1>
          <span className="text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
            {service.index} · {detail.wingLabel} Wing
          </span>
        </div>

        <div className="flex flex-col items-start gap-5 lg:col-span-5">
          <p className="m-0 max-w-lg text-[0.9375rem] leading-[1.65] text-[var(--a3-soft)]">
            {detail.overview}
          </p>

          <dl className="m-0 w-full border-t border-[var(--a3-line)]">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-2.5 text-xs">
              <dt className="text-[var(--a3-mute)]">Typical timeline</dt>
              <dd className="m-0 font-medium text-[var(--a3-ink)] tabular-nums">
                {detail.typicalTimeline}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-2.5 text-xs">
              <dt className="text-[var(--a3-mute)]">Commission path</dt>
              <dd className="m-0 text-right font-medium text-[var(--a3-ink)]">
                Direct Studio or Fiverr Escrow
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleStartBrief}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 border-0 bg-[var(--a3-ink)] px-6 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85"
          >
            <span>Start a {service.title} Brief</span>
            <ArrowDown aria-hidden="true" className="size-4" />
          </button>
        </div>
      </header>

      {/* Full-Width Architectural Visual Plate */}
      <div className="aspect-[16/9] w-full overflow-hidden border border-[var(--a3-line)] bg-[var(--a3-subtle)] md:aspect-[21/9]">
        <img
          src={service.image}
          alt={service.imageAlt}
          className={`size-full object-cover ${service.imagePosition ?? "object-center"}`}
        />
      </div>

      {/* 2. What You Get (What) */}
      <section
        aria-labelledby="what-you-get-heading"
        className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-12 lg:gap-12 lg:py-24"
      >
        <div className="flex flex-col gap-3 lg:col-span-4">
          <h2
            id="what-you-get-heading"
            className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
          >
            What You{" "}
            <span className="font-light text-[var(--a3-mute)]">Get</span>
          </h2>
          <p className="m-0 max-w-xs text-sm leading-[1.6] text-[var(--a3-soft)]">
            Every deliverable ships organized, documented, and fully owned by
            your team.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 border-l border-t border-[var(--a3-line)] p-0 sm:grid-cols-2 lg:col-span-8">
          {detail.whatYouGet.map((item) => (
            <li
              key={item.title}
              className="flex flex-col justify-between gap-5 border-b border-r border-[var(--a3-line)] bg-[var(--a3-bg)] p-6 sm:p-7"
            >
              <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                {item.index}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="m-0 font-display text-xl font-normal tracking-[-0.02em] text-[var(--a3-ink)]">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-[1.62] text-[var(--a3-soft)]">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Who It's For (Who) */}
      <section
        aria-labelledby="who-its-for-heading"
        className="border-2 border-[var(--a3-ink)] bg-[var(--a3-floor-wing)] p-7 sm:p-10 lg:p-12"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2
              id="who-its-for-heading"
              className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
            >
              Who It&apos;s{" "}
              <span className="font-light text-[var(--a3-mute)]">For</span>
            </h2>
            <p className="m-0 max-w-md text-[0.9375rem] leading-[1.65] text-[var(--a3-ink)]/82">
              {detail.whoItsFor.startingCue}
            </p>
          </div>

          <ul className="m-0 list-none border-t border-[var(--a3-ink)]/25 p-0 lg:col-span-7">
            {detail.whoItsFor.profiles.map((profile) => (
              <li
                key={profile.title}
                className="flex flex-col gap-1.5 border-b border-[var(--a3-ink)]/25 py-5"
              >
                <h3 className="m-0 font-display text-lg font-medium tracking-[-0.018em] text-[var(--a3-ink)]">
                  {profile.title}
                </h3>
                <p className="m-0 max-w-xl text-sm leading-[1.62] text-[var(--a3-soft)]">
                  {profile.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. How We Do It & Timeline (How & When) */}
      <section
        aria-labelledby="how-it-runs-heading"
        className="py-20 lg:py-28"
      >
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <h2
            id="how-it-runs-heading"
            className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
          >
            How It{" "}
            <span className="font-light text-[var(--a3-mute)]">Runs</span>
          </h2>
          <span className="text-xs text-[var(--a3-mute)] tabular-nums">
            Typical rhythm: {detail.typicalTimeline}
          </span>
        </div>

        <ol className="m-0 list-none border-t border-[var(--a3-line)] p-0">
          {detail.howWeWork.map((step, idx) => (
            <li
              key={step.phase}
              className="grid grid-cols-1 gap-5 border-b border-[var(--a3-line)] py-7 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-8"
            >
              <div className="flex items-baseline gap-4 lg:col-span-3">
                <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                  {step.phase}
                </span>
                <h3 className="m-0 font-display text-2xl font-light tracking-[-0.024em] text-[var(--a3-ink)]">
                  {step.title}
                </h3>
              </div>

              <div className="flex flex-col gap-1.5 lg:col-span-5">
                <p className="m-0 text-sm leading-[1.62] text-[var(--a3-soft)]">
                  {step.detail}
                </p>
                <span className="text-xs text-[var(--a3-ink)]/82">
                  Checkpoint: {step.checkpoint}
                </span>
              </div>

              <div className="flex flex-col gap-2 lg:col-span-4">
                <span className="text-xs text-[var(--a3-mute)] tabular-nums lg:text-right">
                  {step.window}
                </span>
                <div
                  aria-hidden="true"
                  className="relative h-2.5 w-full bg-[var(--a3-subtle)]"
                >
                  <motion.div
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.65,
                      delay: reducedMotion ? 0 : idx * 0.08,
                      ease: STUDIO_EASE,
                    }}
                    style={{
                      left: `${step.barStartPct}%`,
                      width: `${step.barWidthPct}%`,
                    }}
                    className="absolute inset-y-0 origin-left bg-[var(--a3-ink)]"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Related Works (Proof) */}
      <section
        aria-labelledby="related-works-heading"
        className="border-t border-[var(--a3-line)] py-20 lg:py-24"
      >
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2.5">
            <h2
              id="related-works-heading"
              className="m-0 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
            >
              Related{" "}
              <span className="font-light text-[var(--a3-mute)]">Works</span>
            </h2>
            <p className="m-0 max-w-xl text-sm leading-[1.6] text-[var(--a3-soft)]">
              {detail.privateArchiveNote}
            </p>
          </div>
          <a
            href="/works"
            onClick={(event) => handleLink(event, "/works")}
            className="a3-link-line shrink-0 text-xs font-medium text-[var(--a3-ink)]"
          >
            <span>{WORKS_CONTENT.viewAllLabel}</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10">
          {relatedProjects.map((project) => (
            <article key={project.id} className="flex flex-col gap-3.5">
              <a
                href={`/works/${project.id}`}
                aria-label={`View ${project.name}`}
                onClick={(event) => handleLink(event, `/works/${project.id}`)}
                className="group relative block aspect-[16/10] w-full overflow-hidden border border-[var(--a3-line)] bg-[var(--a3-subtle)] transition-opacity hover:opacity-90"
              >
                <WorkPreviewVisual project={project} />
              </a>

              <div className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="m-0 font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)]">
                    <a
                      href={`/works/${project.id}`}
                      onClick={(event) =>
                        handleLink(event, `/works/${project.id}`)
                      }
                      className="text-inherit no-underline transition-opacity hover:opacity-70"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                    {project.index} · {project.category}
                  </span>
                </div>
                <p className="m-0 line-clamp-2 text-xs leading-[1.58] text-[var(--a3-soft)]">
                  {project.shortDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Why Work With Us (Why) */}
      <section
        aria-labelledby="why-a3flow-heading"
        className="border-t border-[var(--a3-line)] py-20 lg:py-24"
      >
        <h2
          id="why-a3flow-heading"
          className="m-0 mb-10 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--a3-ink)]"
        >
          Why{" "}
          <span className="font-light text-[var(--a3-mute)]">A3Flow</span>
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {detail.whyWorkWithUs.map((point) => (
            <div
              key={point.index}
              className="flex flex-col gap-3 border-t border-[var(--a3-line-strong)] pt-5"
            >
              <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                {point.index}
              </span>
              <h3 className="m-0 font-display text-lg font-medium tracking-[-0.018em] text-[var(--a3-ink)]">
                {point.title}
              </h3>
              <p className="m-0 text-sm leading-[1.64] text-[var(--a3-soft)]">
                {point.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Open Doors From This Room */}
      {connectedServices.length > 0 ? (
        <section
          aria-labelledby="open-doors-heading"
          className="border-t border-[var(--a3-line)] pt-16 lg:pt-20"
        >
          <div className="mb-8 flex flex-col gap-2">
            <h2
              id="open-doors-heading"
              className="m-0 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--a3-ink)]"
            >
              Open Doors From {service.title}
            </h2>
            <p className="m-0 text-sm text-[var(--a3-soft)]">
              Disciplines connected directly to this room inside our studio
              floorplan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {connectedServices.map((connected) => (
              <a
                key={connected.id}
                href={`/services/${connected.id}`}
                onClick={(event) =>
                  handleLink(event, `/services/${connected.id}`)
                }
                className="group flex flex-col justify-between gap-6 border border-[var(--a3-line-strong)] bg-[var(--a3-bg)] p-6 text-[var(--a3-ink)] no-underline transition-colors duration-250 hover:border-[var(--a3-ink)] hover:bg-[var(--a3-ink)] hover:text-[var(--a3-on-ink)]"
              >
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="opacity-60">{connected.index}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="m-0 font-display text-xl font-normal tracking-[-0.02em]">
                    {connected.title}
                  </h3>
                  <p className="m-0 text-xs leading-[1.55] opacity-75">
                    {ROOM_DESCRIPTIONS[connected.id] ?? connected.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {/* Bottom Next Discipline Navigation Strip */}
      <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-[var(--a3-line)] pt-10 sm:flex-row sm:items-end">
        <a
          href="/services"
          onClick={(event) => handleLink(event, "/services")}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--a3-mute)] no-underline transition-colors hover:text-[var(--a3-ink)]"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          <span>Back to All Services</span>
        </a>

        <a
          href={`/services/${nextService.id}`}
          onClick={(event) => handleLink(event, `/services/${nextService.id}`)}
          className="group flex flex-col items-start gap-1 text-left no-underline sm:items-end sm:text-right"
        >
          <span className="text-xs text-[var(--a3-mute)] tabular-nums">
            Next Discipline · {nextService.index}
          </span>
          <span className="inline-flex items-center gap-3 font-display text-[clamp(1.65rem,3vw,2.65rem)] font-light leading-[1.05] tracking-[-0.03em] text-[var(--a3-ink)] transition-opacity group-hover:opacity-70">
            <span>{nextService.title}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </a>
      </div>
    </article>
  );
}
