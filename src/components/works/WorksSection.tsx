import { ArrowUpRight } from "lucide-react";
import { useMemo } from "react";
import { WORKS_CONTENT, type WorkProject } from "../../data/a3flowContent";
import {
  HairlineDraw,
  MagneticButton,
  MaskedLineReveal,
} from "../ui/MotionPrimitives";
import { WorksHoverList } from "./WorksHoverList";

interface WorksSectionProps {
  onOpenArchive: () => void;
  onOpenProject: (project: WorkProject) => void;
}

export function WorksSection({
  onOpenArchive,
  onOpenProject,
}: WorksSectionProps) {
  const featuredProjects = useMemo(
    () =>
      WORKS_CONTENT.projects
        .filter((project) => project.featured)
        .slice(0, 4),
    []
  );

  const totalCount = String(WORKS_CONTENT.projects.length).padStart(2, "0");
  const featuredCount = String(featuredProjects.length).padStart(2, "0");

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-10">
        {/* Minimal Editorial Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            id="works-heading"
            className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
          >
            <MaskedLineReveal>
              Selected{" "}
              <span className="font-light text-[var(--a3-mute)]">Works</span>
            </MaskedLineReveal>
          </h2>

          <span className="text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
            {featuredCount} Featured · {totalCount} Archive
          </span>
        </div>

        <HairlineDraw />

        {/* Option 01 Cursor-Following Hover Reel (clicking opens /works/:id) */}
        <WorksHoverList
          projects={featuredProjects}
          onSelect={onOpenProject}
        />

        {/* Bottom Studio Note & Archive CTA */}
        <div className="flex flex-col items-start justify-between gap-6 pt-2 sm:flex-row sm:items-center">
          <p className="m-0 max-w-md text-xs leading-[1.6] text-[var(--a3-mute)]">
            {WORKS_CONTENT.description}
          </p>

          <MagneticButton strength={0.18}>
            <a
              href="/works"
              onClick={(event) => {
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
                onOpenArchive();
              }}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--a3-line-strong)] bg-transparent px-5 py-2.5 text-[0.8125rem] font-medium text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-cobalt)] hover:bg-[var(--a3-cobalt)] hover:text-[var(--a3-cobalt-on)]"
            >
              <span>{WORKS_CONTENT.viewAllLabel}</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
