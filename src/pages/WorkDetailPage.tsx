import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";
import { WORKS_CONTENT, type WorkProject } from "../data/a3flowContent";
import { PageBreadcrumb } from "../components/layout/PageBreadcrumb";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { MaskedLineReveal } from "../components/ui/MotionPrimitives";
import { WorkPreviewVisual } from "../components/works/WorkPreviewVisual";

interface WorkDetailPageProps {
  project: WorkProject;
  onNavigate: (path: string) => void;
}

export function WorkDetailPage({ project, onNavigate }: WorkDetailPageProps) {
  const { handleAnchor } = useSmoothScroll();
  const currentIdx = WORKS_CONTENT.projects.findIndex(
    (item) => item.id === project.id
  );
  const nextProject =
    WORKS_CONTENT.projects[
      (currentIdx + 1) % WORKS_CONTENT.projects.length
    ];

  const displayYear =
    project.year && !project.year.startsWith("[") ? project.year : null;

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
    <article
      aria-labelledby="work-detail-heading"
      className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-24 pt-28 lg:pb-32 lg:pt-36"
    >
      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Works", href: "/works" },
          { label: project.name },
        ]}
        onNavigate={onNavigate}
      />
      {/* Top Monumental Header */}
      <div className="flex flex-col items-start justify-between gap-6 pb-12 md:flex-row md:items-end lg:pb-14">
        <h1
          id="work-detail-heading"
          className="m-0 font-display text-[clamp(2.75rem,6.2vw,5.25rem)] font-medium leading-[0.94] tracking-[-0.038em] text-[var(--a3-ink)]"
        >
          <MaskedLineReveal active>{project.name}</MaskedLineReveal>
        </h1>

        <div className="flex shrink-0 items-center gap-3 text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
          <span>{project.index}</span>
          <span>·</span>
          <span>{project.category}</span>
          {displayYear ? (
            <>
              <span>·</span>
              <span>{displayYear}</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Full-Width Sharp Architectural Visual Stage */}
      <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--a3-line)] bg-[var(--a3-subtle)]">
        <WorkPreviewVisual project={project} />
      </div>

      {/* 12-Column Editorial Monograph Details */}
      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[var(--a3-line)] pt-10 lg:grid-cols-12 lg:gap-12">
        <dl className="m-0 flex flex-col lg:col-span-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-3.5 text-sm">
            <dt className="text-[var(--a3-mute)]">Index</dt>
            <dd className="m-0 font-medium text-[var(--a3-ink)] tabular-nums">
              {project.index} /{" "}
              {String(WORKS_CONTENT.projects.length).padStart(2, "0")}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-3.5 text-sm">
            <dt className="text-[var(--a3-mute)]">Category</dt>
            <dd className="m-0 font-medium text-[var(--a3-ink)]">
              {project.category}
            </dd>
          </div>
          {displayYear ? (
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-3.5 text-sm">
              <dt className="text-[var(--a3-mute)]">Year</dt>
              <dd className="m-0 font-medium text-[var(--a3-ink)] tabular-nums">
                {displayYear}
              </dd>
            </div>
          ) : null}
          <div className="flex items-baseline justify-between gap-4 border-b border-[var(--a3-line)] py-3.5 text-sm">
            <dt className="text-[var(--a3-mute)]">Collaboration</dt>
            <dd className="m-0 text-right font-medium text-[var(--a3-ink)]">
              Direct founder execution
            </dd>
          </div>
        </dl>

        <div className="flex flex-col items-start gap-6 lg:col-span-7 lg:col-start-6">
          <p className="m-0 font-display text-[clamp(1.35rem,2.3vw,1.95rem)] font-light leading-[1.35] tracking-[-0.02em] text-[var(--a3-ink)]">
            {project.shortDescription}
          </p>
          <p className="m-0 max-w-xl text-[0.9375rem] leading-[1.68] text-[var(--a3-soft)]">
            Detailed architecture notes and private walkthroughs are available on
            request.
          </p>
          <a
            href="#contact"
            onClick={handleAnchor}
            className="a3-link-line text-sm font-medium text-[var(--a3-ink)]"
          >
            <span>Discuss a similar project</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom Next Project Strip */}
      <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-[var(--a3-line)] pt-10 sm:flex-row sm:items-end">
        <a
          href="/works"
          onClick={(event) => handleLink(event, "/works")}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          <span>{WORKS_CONTENT.viewAllLabel}</span>
        </a>

        <a
          href={`/works/${nextProject.id}`}
          onClick={(event) => handleLink(event, `/works/${nextProject.id}`)}
          className="group flex flex-col items-start gap-1 text-left sm:items-end sm:text-right"
        >
          <span className="text-xs text-[var(--a3-mute)] tabular-nums">
            Next Project · {nextProject.index}
          </span>
          <span className="inline-flex items-center gap-3 font-display text-[clamp(1.65rem,3vw,2.65rem)] font-light leading-[1.05] tracking-[-0.03em] text-[var(--a3-ink)] transition-opacity group-hover:opacity-70">
            <span>{nextProject.name}</span>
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
