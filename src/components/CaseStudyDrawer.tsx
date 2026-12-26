import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { WorkProject } from "../data/a3flowContent";
import { WORK_MATRICES } from "../lib/a3PatternEngine";
import { handleAnchorClick } from "../lib/motion";
import { PatternMatrixSvg } from "./PatternModuleSvg";

interface CaseStudyDrawerProps {
  project: WorkProject | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const visual = WORK_MATRICES[project.matrixIndex];

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer border-0 bg-black/65 backdrop-blur-xs"
      />

      {/* Panel */}
      <div className="a3-drawer-panel relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--a3-line)] bg-[var(--a3-bg)] text-[var(--a3-ink)]">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--a3-line)] bg-[var(--a3-bg)] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 text-[0.8125rem] text-[var(--a3-mute)] tabular-nums">
            <span>Case {project.index}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-line)] text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)]"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        {/* Visual Cover */}
        <div
          className={`relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[var(--a3-line)] ${
            visual.inverted
              ? "bg-[var(--a3-inv-bg)] text-[var(--a3-inv-ink)]"
              : "bg-[var(--a3-surface)] text-[var(--a3-ink)]"
          }`}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? project.name}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center p-6 sm:p-10">
              <PatternMatrixSvg
                matrix={visual.matrix}
                crop={visual.crop}
                showCellGrid={visual.showCellGrid}
                gridColor={visual.inverted ? "var(--a3-inv-grid)" : "var(--a3-grid)"}
                strokeColor={visual.inverted ? "var(--a3-inv-ink)" : "var(--a3-ink)"}
                strokeWidth={4.8}
                className="block h-full w-full"
              />
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col gap-10 px-6 py-8 sm:px-8 sm:py-10">
          <div className="flex flex-col gap-3">
            <h3
              id="case-study-title"
              className="m-0 font-display text-3xl font-normal tracking-[-0.025em] text-[var(--a3-ink)] sm:text-4xl"
            >
              {project.name}
            </h3>
            <p className="m-0 text-base leading-[1.6] text-[var(--a3-soft)]">
              {project.shortDescription}
            </p>
          </div>

          <dl className="m-0 grid grid-cols-2 gap-6 border-y border-[var(--a3-line)] py-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--a3-mute)]">Industry</dt>
              <dd className="m-0 mt-1 text-[var(--a3-ink)]">{project.industry}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--a3-mute)]">Year</dt>
              <dd className="m-0 mt-1 text-[var(--a3-ink)] tabular-nums">
                {project.year}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-[var(--a3-mute)]">Primary Focus</dt>
              <dd className="m-0 mt-1 text-[var(--a3-ink)]">{project.category}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h4 className="m-0 text-xs font-medium text-[var(--a3-mute)]">
                Challenge
              </h4>
              <p className="m-0 text-[0.9375rem] leading-[1.68] text-[var(--a3-soft)]">
                {project.challenge}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="m-0 text-xs font-medium text-[var(--a3-mute)]">
                Approach
              </h4>
              <p className="m-0 text-[0.9375rem] leading-[1.68] text-[var(--a3-soft)]">
                {project.approach}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="m-0 text-xs font-medium text-[var(--a3-mute)]">
                Outcome
              </h4>
              <p className="m-0 text-[0.9375rem] leading-[1.68] text-[var(--a3-soft)]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--a3-line)] pt-6">
            <h4 className="m-0 text-xs font-medium text-[var(--a3-mute)]">
              Disciplines Involved
            </h4>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {project.disciplines.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--a3-line)] px-3.5 py-1.5 text-xs text-[var(--a3-soft)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-4">
            <a
              href="#contact"
              onClick={(event) => {
                onClose();
                handleAnchorClick(event);
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--a3-ink)] px-6 text-sm font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85 sm:w-auto"
            >
              <span>Discuss a similar project</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
