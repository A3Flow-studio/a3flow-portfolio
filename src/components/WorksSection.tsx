import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  WORK_CATEGORIES,
  WORKS_CONTENT,
  type WorkCategory,
  type WorkProject,
} from "../data/a3flowContent";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { Reveal } from "./Reveal";

export function WorksSection() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(
    null,
  );

  const visibleProjects =
    activeCategory === "All"
      ? WORKS_CONTENT.projects
      : WORKS_CONTENT.projects.filter((project) =>
          project.tags.includes(activeCategory),
        );

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-10">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2
              id="works-heading"
              className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
            >
              Selected{" "}
              <span className="font-light text-[var(--a3-mute)]">Works</span>
            </h2>
          </Reveal>

          {/* Minimal Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                      : "border border-[var(--a3-line)] text-[var(--a3-soft)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Divider & Archive Note */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--a3-line)] pt-5 text-xs text-[var(--a3-mute)]">
          <p className="m-0 max-w-xl leading-[1.6]">
            {WORKS_CONTENT.description}
          </p>
          <span className="tabular-nums">{WORKS_CONTENT.archiveNote}</span>
        </div>

        {/* Staggered Asymmetric Borderless 2-Column Gallery */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-[var(--a3-mute)]">
            {WORKS_CONTENT.emptyMessage}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
            {visibleProjects.map((project, idx) => (
              <Reveal
                key={project.id}
                delay={idx * 70}
                className={idx % 2 === 1 ? "md:mt-16 lg:mt-24" : ""}
              >
                <article className="flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border-0 bg-[var(--a3-subtle)] p-0 text-left focus-visible:outline-offset-4"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    ) : null}

                    {/* Hover Inspection Pill */}
                    <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-medium text-[#111111] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-sm:opacity-100">
                      <span>Inspect Case</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </span>
                  </button>

                  <div className="flex items-start justify-between gap-4 pt-1">
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer border-0 bg-transparent p-0 text-left font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)] transition-opacity hover:opacity-70 sm:text-2xl"
                      >
                        {project.name}
                      </button>
                      <span className="text-xs text-[var(--a3-mute)]">
                        {project.industry} · {project.disciplines.join(" / ")}
                      </span>
                    </div>
                    <span className="shrink-0 pt-1 text-xs text-[var(--a3-mute)] tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
