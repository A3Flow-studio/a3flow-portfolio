import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  WORK_CATEGORIES,
  WORKS_CONTENT,
  type WorkCategory,
  type WorkProject,
} from "../data/a3flowContent";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import {
  CurtainMedia,
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "./MotionPrimitives";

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
          <h2
            id="works-heading"
            className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
          >
            <MaskedLineReveal>
              Selected{" "}
              <span className="font-light text-[var(--a3-mute)]">Works</span>
            </MaskedLineReveal>
          </h2>

          {/* Minimal Filter Pills with sliding layoutId indicator */}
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
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "text-[var(--a3-on-ink)]"
                      : "border border-[var(--a3-line)] text-[var(--a3-soft)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="works-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--a3-ink)]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Divider & Archive Note */}
        <div className="flex flex-col gap-5">
          <HairlineDraw />
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--a3-mute)]">
            <p className="m-0 max-w-xl leading-[1.6]">
              {WORKS_CONTENT.description}
            </p>
            <span className="tabular-nums">{WORKS_CONTENT.archiveNote}</span>
          </div>
        </div>

        {/* Staggered Asymmetric Borderless 2-Column Gallery */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-[var(--a3-mute)]">
            {WORKS_CONTENT.emptyMessage}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: STUDIO_EASE,
                  }}
                  className={idx % 2 === 1 ? "md:mt-16 lg:mt-24" : ""}
                >
                  <article className="flex flex-col gap-4">
                    <CurtainMedia
                      delay={idx * 0.06}
                      className="overflow-hidden rounded-2xl bg-[var(--a3-subtle)]"
                    >
                      <button
                        type="button"
                        data-cursor="Inspect Case ↗"
                        onClick={() => setSelectedProject(project)}
                        className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border-0 bg-transparent p-0 text-left focus-visible:outline-offset-4"
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.imageAlt ?? project.name}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                          />
                        ) : null}

                        {/* Touch/fallback pill */}
                        <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-medium text-[#111111] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-300 max-sm:opacity-100 md:group-hover:opacity-0">
                          <span>Inspect Case</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5"
                          />
                        </span>
                      </button>
                    </CurtainMedia>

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
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
