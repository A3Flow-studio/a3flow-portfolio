import { LayoutGrid, List } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type MouseEvent, useMemo, useState } from "react";
import {
  WORK_CATEGORIES,
  WORKS_CONTENT,
  type WorkCategory,
} from "../data/a3flowContent";
import { PageBreadcrumb } from "../components/layout/PageBreadcrumb";
import {
  HairlineDraw,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../components/ui/MotionPrimitives";
import { WorkPreviewVisual } from "../components/works/WorkPreviewVisual";
import { WorksHoverList } from "../components/works/WorksHoverList";

interface WorksArchivePageProps {
  onNavigate: (path: string, hash?: string) => void;
}

type ArchiveViewMode = "list" | "grid";

export function WorksArchivePage({ onNavigate }: WorksArchivePageProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [viewMode, setViewMode] = useState<ArchiveViewMode>("list");

  const categoryCounts = useMemo(() => {
    const counts: Record<WorkCategory, number> = {
      All: WORKS_CONTENT.projects.length,
      Web: 0,
      "Mobile App": 0,
      "Atlassian App": 0,
      "Game Web": 0,
    };
    for (const project of WORKS_CONTENT.projects) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return WORKS_CONTENT.projects;
    return WORKS_CONTENT.projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  const activeCountLabel = `${String(filteredProjects.length).padStart(2, "0")} ${
    filteredProjects.length === 1 ? "Work" : "Works"
  }`;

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
    <section
      aria-labelledby="archive-heading"
      className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-24 pt-28 lg:pb-32 lg:pt-36"
    >
      <PageBreadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Works" }]}
        onNavigate={onNavigate}
      />
      <div className="flex flex-col gap-10">
        {/* Archive Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <h1
              id="archive-heading"
              className="m-0 font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.038em] text-[var(--a3-ink)]"
            >
              <MaskedLineReveal active>
                Selected{" "}
                <span className="font-light text-[var(--a3-mute)]">Works</span>
              </MaskedLineReveal>
            </h1>
            <p className="m-0 max-w-xl text-[0.9375rem] leading-[1.6] text-[var(--a3-soft)]">
              {WORKS_CONTENT.description}
            </p>
          </div>

          <span className="shrink-0 text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
            {activeCountLabel}
          </span>
        </div>

        {/* Filter Pills + List/Grid Toggle */}
        <div className="flex flex-col gap-5">
          <HairlineDraw />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter projects by medium"
            >
              {WORK_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                const count = String(categoryCounts[category]).padStart(2, "0");
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "text-[var(--a3-on-ink)]"
                        : "border border-[var(--a3-line)] bg-transparent text-[var(--a3-soft)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="archive-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[var(--a3-ink)]"
                      />
                    ) : null}
                    <span className="relative z-10 tabular-nums">
                      {category} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop List / Grid Segmented Toggle */}
            <div
              className="hidden items-center gap-1 rounded-full border border-[var(--a3-line)] p-1 md:inline-flex"
              role="group"
              aria-label="Switch archive view"
            >
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === "list"
                    ? "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                    : "bg-transparent text-[var(--a3-mute)] hover:text-[var(--a3-ink)]"
                }`}
              >
                <List aria-hidden="true" className="size-3.5" />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === "grid"
                    ? "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                    : "bg-transparent text-[var(--a3-mute)] hover:text-[var(--a3-ink)]"
                }`}
              >
                <LayoutGrid aria-hidden="true" className="size-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Archive Body */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-[var(--a3-mute)]">
            {WORKS_CONTENT.emptyMessage}
          </div>
        ) : viewMode === "list" ? (
          <WorksHoverList
            projects={filteredProjects}
            onSelect={(project) => onNavigate(`/works/${project.id}`)}
          />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const displayYear =
                  project.year && !project.year.startsWith("[")
                    ? project.year
                    : null;

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.04,
                      ease: STUDIO_EASE,
                    }}
                  >
                    <article className="flex flex-col gap-3.5">
                      <a
                        href={`/works/${project.id}`}
                        aria-label={`View ${project.name}`}
                        onClick={(event) =>
                          handleLink(event, `/works/${project.id}`)
                        }
                        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-subtle)] transition-opacity hover:opacity-90"
                      >
                        <WorkPreviewVisual project={project} />
                      </a>

                      <div className="flex items-start justify-between gap-4 pt-0.5">
                        <div className="flex flex-col gap-1">
                          <h3 className="m-0 font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)] sm:text-2xl">
                            <a
                              href={`/works/${project.id}`}
                              onClick={(event) =>
                                handleLink(event, `/works/${project.id}`)
                              }
                              className="text-inherit transition-opacity hover:opacity-70"
                            >
                              {project.name}
                            </a>
                          </h3>
                          <span className="text-xs text-[var(--a3-mute)]">
                            {project.index} · {project.category}
                          </span>
                          <p className="m-0 line-clamp-2 text-xs leading-[1.55] text-[var(--a3-soft)]">
                            {project.shortDescription}
                          </p>
                        </div>
                        {displayYear ? (
                          <span className="shrink-0 pt-1 text-xs text-[var(--a3-mute)] tabular-nums">
                            {displayYear}
                          </span>
                        ) : null}
                      </div>
                    </article>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
