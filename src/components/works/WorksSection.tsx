import { ArrowUpRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useMemo, useRef } from "react";
import { WORKS_CONTENT, type WorkProject } from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { HairlineDraw, MagneticButton } from "../ui/MotionPrimitives";
import { WorksHoverList } from "./WorksHoverList";

const CALM_WORKS_EASE = [0.16, 1, 0.3, 1] as const;

interface WorksSectionProps {
  onOpenArchive: () => void;
  onOpenProject: (project: WorkProject) => void;
}

export function WorksSection({
  onOpenArchive,
  onOpenProject,
}: WorksSectionProps) {
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, amount: 0.25 });
  const footerInView = useInView(footerRef, { once: true, amount: 0.25 });

  const showHeader = headerInView || reducedMotion;
  const showFooter = footerInView || reducedMotion;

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
      className="bg-[var(--a3-bg)] px-5 py-20 md:px-[5vw] md:py-24 lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-8 md:gap-10">
        <div
          ref={headerRef}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <h2
            id="works-heading"
            className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--a3-ink)]"
          >
            <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em] [margin-right:0.22em]">
              <motion.span
                initial={reducedMotion ? false : { y: "112%" }}
                animate={showHeader ? { y: "0%" } : { y: "112%" }}
                transition={{
                  duration: 0.78,
                  delay: 0.04,
                  ease: CALM_WORKS_EASE,
                }}
                className="inline-block"
              >
                Selected
              </motion.span>
            </span>
            <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em]">
              <motion.span
                initial={reducedMotion ? false : { y: "112%" }}
                animate={showHeader ? { y: "0%" } : { y: "112%" }}
                transition={{
                  duration: 0.78,
                  delay: 0.12,
                  ease: CALM_WORKS_EASE,
                }}
                className="inline-block font-light text-[var(--a3-mute)]"
              >
                Works
              </motion.span>
            </span>
          </h2>

          <div className="inline-flex items-center gap-2.5 text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
            <motion.span
              aria-hidden="true"
              initial={reducedMotion ? false : { scale: 0, rotate: -90 }}
              animate={
                showHeader
                  ? { scale: 1, rotate: 0 }
                  : { scale: 0, rotate: -90 }
              }
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 24,
                delay: 0.16,
              }}
              className="hidden size-1.5 shrink-0 bg-[var(--a3-cobalt)] md:inline-block"
            />
            <span className="overflow-hidden py-0.5">
              <motion.span
                initial={reducedMotion ? false : { y: "115%" }}
                animate={showHeader ? { y: "0%" } : { y: "115%" }}
                transition={{
                  duration: 0.65,
                  delay: 0.16,
                  ease: CALM_WORKS_EASE,
                }}
                className="block"
              >
                {featuredCount} Featured · {totalCount} Archive
              </motion.span>
            </span>
          </div>
        </div>

        <HairlineDraw />

        <WorksHoverList projects={featuredProjects} onSelect={onOpenProject} />

        <div
          ref={footerRef}
          className="flex flex-col items-stretch justify-between gap-6 pt-2 sm:flex-row sm:items-center"
        >
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={showFooter ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.62, ease: CALM_WORKS_EASE }}
            className="m-0 hidden max-w-md text-xs leading-[1.6] text-[var(--a3-mute)] md:block"
          >
            {WORKS_CONTENT.description}
          </motion.p>

          <MagneticButton className="w-full md:w-auto md:inline-flex" strength={0.18}>
            <motion.a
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
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full border border-[var(--a3-line-strong)] bg-transparent px-6 py-3 text-[0.875rem] font-medium text-[var(--a3-ink)] transition-colors duration-300 hover:border-[var(--a3-cobalt)] hover:bg-[var(--a3-cobalt)] hover:text-[var(--a3-cobalt-on)] md:min-h-11 md:w-auto md:px-5 md:py-2.5 md:text-[0.8125rem]"
            >
              <span>{WORKS_CONTENT.viewAllLabel}</span>
              <span
                aria-hidden="true"
                className="relative inline-flex size-4 shrink-0 overflow-hidden"
              >
                <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-hover:translate-x-full motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden" />
              </span>
            </motion.a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
