import { ArrowLeft, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  WORK_CATEGORIES,
  WORKS_CONTENT,
  type WorkCategory,
} from "../data/a3flowContent";
import {
  HairlineDraw,
  MagneticButton,
  MaskedLineReveal,
  STUDIO_EASE,
} from "../components/ui/MotionPrimitives";
import { WorkPreviewVisual } from "../components/works/WorkPreviewVisual";
import { WorksHoverList } from "../components/works/WorksHoverList";

interface WorksArchivePageProps {
  onBackHome: (hash?: string) => void;
}

type ArchiveViewMode = "list" | "grid";

export function WorksArchivePage({ onBackHome }: WorksArchivePageProps) {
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

  return (
    <section
      aria-labelledby="archive-heading"
      className="min-h-svh bg-[var(--a3-bg)] px-[5vw] pb-24 pt-32 lg:pb-32 lg:pt-40"
    >
      <div className="flex flex-col gap-10">
        {/* Back Link */}
        <div>
          <a
            href="/"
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
              onBackHome();
            }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.02em] text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            <span>Back to Studio</span>
          </a>
        </div>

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
          <WorksHoverList projects={filteredProjects} />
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
                      <div className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--a3-line)] bg-[var(--a3-subtle)]">
                        <WorkPreviewVisual project={project} />
                      </div>

                      <div className="flex items-start justify-between gap-4 pt-0.5">
                        <div className="flex flex-col gap-1">
                          <h3 className="m-0 font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)] sm:text-2xl">
                            {project.name}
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

        {/* Quiet Commission Prompt */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[var(--a3-line)] pt-12 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-medium tracking-[-0.025em] text-[var(--a3-ink)]">
              Have an idea? Let’s move it.
            </h2>
            <p className="m-0 text-sm text-[var(--a3-soft)]">
              Direct collaboration with our three founders — via email or Fiverr.
            </p>
          </div>

          <MagneticButton strength={0.18}>
            <a
              href="/#contact"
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
                onBackHome("#contact");
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--a3-ink)] px-6 py-3 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
