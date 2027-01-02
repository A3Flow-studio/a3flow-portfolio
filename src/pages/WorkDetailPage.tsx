import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { type MouseEvent, useRef } from "react";
import {
  type ContactPrefill,
  WORKS_CONTENT,
  type WorkProject,
} from "../data/a3flowContent";
import { getWorkCaseStudy } from "../data/workCaseStudies";
import { useReducedMotion } from "../lib/motion";
import { PageBreadcrumb } from "../components/layout/PageBreadcrumb";
import { useSmoothScroll } from "../components/layout/SmoothScrollProvider";
import { MaskedLineReveal } from "../components/ui/MotionPrimitives";

interface WorkDetailPageProps {
  project: WorkProject;
  onNavigate: (path: string) => void;
  onCarryBrief: (prefill: ContactPrefill) => void;
}

interface ParallaxPlateProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  reducedMotion: boolean;
}

function ParallaxPlate({
  src,
  alt,
  className = "",
  eager = false,
  reducedMotion,
}: ParallaxPlateProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-16, 16]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0]);

  return (
    <div
      ref={frameRef}
      className={`overflow-hidden border border-[var(--a3-line)] bg-[var(--a3-subtle)] ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
        style={reducedMotion ? undefined : { y, scale }}
        className="size-full object-cover will-change-transform"
      />
    </div>
  );
}

const CATEGORY_SCOPE_MAP: Record<WorkProject["category"], string> = {
  Web: "Web Platform",
  "Mobile App": "Mobile App",
  "Atlassian App": "SaaS & Custom Systems",
  "Game Web": "Game & Interactive Web",
};

export function WorkDetailPage({
  project,
  onNavigate,
  onCarryBrief,
}: WorkDetailPageProps) {
  const { scrollToHash } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const nonceRef = useRef(1);

  const currentIdx = WORKS_CONTENT.projects.findIndex(
    (item) => item.id === project.id
  );
  const nextProject =
    WORKS_CONTENT.projects[
      (currentIdx + 1) % WORKS_CONTENT.projects.length
    ];

  const caseStudy = getWorkCaseStudy(project);
  const nextCaseStudy = getWorkCaseStudy(nextProject);
  const totalLabel = String(WORKS_CONTENT.projects.length).padStart(2, "0");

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

  const handleDiscussSimilar = () => {
    nonceRef.current += 1;
    onCarryBrief({
      scopes: [CATEGORY_SCOPE_MAP[project.category]],
      engagement: "Direct Studio",
      timeline: "Flexible",
      note: `Interested in a project similar to ${project.name} (${project.category}).`,
      nonce: nonceRef.current,
    });
    scrollToHash("#contact");
  };

  return (
    <article
      aria-labelledby="work-detail-heading"
      className="min-h-svh bg-[var(--a3-bg)] px-5 pb-24 pt-24 text-[var(--a3-ink)] sm:px-[5vw] lg:pb-32 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <PageBreadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Works", href: "/works" },
            { label: project.name },
          ]}
          onNavigate={onNavigate}
        />

        <header className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:gap-12 lg:pb-10">
          <div className="lg:col-span-8">
            <h1
              id="work-detail-heading"
              className="m-0 text-balance font-display text-[clamp(2.75rem,6.8vw,5.75rem)] font-medium leading-[0.94] tracking-[-0.036em] text-[var(--a3-ink)]"
            >
              <MaskedLineReveal active>{project.name}</MaskedLineReveal>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="m-0 max-w-sm text-sm leading-[1.68] text-[var(--a3-soft)] sm:text-[0.9375rem]">
              {caseStudy.leadSummary}
            </p>
          </div>
        </header>

        <dl className="m-0 grid grid-cols-2 border-y border-[var(--a3-line)] lg:grid-cols-4">
          <div className="flex flex-col gap-1 border-b border-r border-[var(--a3-line)] py-4 pr-4 lg:border-b-0">
            <dt className="text-[11px] tracking-[0.04em] text-[var(--a3-mute)]">
              Client
            </dt>
            <dd className="m-0 font-display text-sm font-medium text-[var(--a3-ink)] tabular-nums">
              {project.name}
            </dd>
          </div>

          <div className="flex flex-col gap-1 border-b border-[var(--a3-line)] py-4 pl-4 lg:border-b-0 lg:border-r lg:pr-4">
            <dt className="text-[11px] tracking-[0.04em] text-[var(--a3-mute)]">
              Discipline
            </dt>
            <dd className="m-0 font-display text-sm font-medium text-[var(--a3-ink)]">
              {project.category}
            </dd>
          </div>

          <div className="flex flex-col gap-1 border-r border-[var(--a3-line)] py-4 pr-4 lg:pl-4">
            <dt className="text-[11px] tracking-[0.04em] text-[var(--a3-mute)]">
              Timeline
            </dt>
            <dd className="m-0 font-display text-sm font-medium text-[var(--a3-ink)] tabular-nums">
              {caseStudy.year} · {caseStudy.timeline}
            </dd>
          </div>

          <div className="flex flex-col gap-1 py-4 pl-4">
            <dt className="text-[11px] tracking-[0.04em] text-[var(--a3-mute)]">
              Index
            </dt>
            <dd className="m-0 font-display text-sm font-medium text-[var(--a3-ink)] tabular-nums">
              {project.index} / {totalLabel}
            </dd>
          </div>
        </dl>

        <figure className="m-0 mt-10 lg:mt-12">
          <ParallaxPlate
            src={caseStudy.heroImage}
            alt={caseStudy.heroAlt}
            eager
            reducedMotion={reducedMotion}
            className="aspect-[4/3] w-full sm:aspect-[16/9]"
          />
          <figcaption className="mt-3 text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
            {caseStudy.captions.hero}
          </figcaption>
        </figure>

        <section
          aria-labelledby="chapter-challenge-heading"
          className="mt-20 grid grid-cols-1 gap-8 border-t border-[var(--a3-line)] pt-10 lg:mt-28 lg:grid-cols-12 lg:gap-12 lg:pt-14"
        >
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="flex items-baseline gap-3">
              <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                01
              </span>
              <h2
                id="chapter-challenge-heading"
                className="m-0 font-display text-sm font-medium text-[var(--a3-ink)]"
              >
                The Challenge
              </h2>
            </div>

            <div className="flex flex-col border-t border-[var(--a3-line)]">
              {caseStudy.deliverables.map((item) => (
                <span
                  key={item}
                  className="border-b border-[var(--a3-line)] py-2.5 text-xs text-[var(--a3-soft)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
            <p className="m-0 font-display text-[clamp(1.45rem,2.5vw,2.2rem)] font-light leading-[1.3] tracking-[-0.024em] text-[var(--a3-ink)]">
              {caseStudy.challengeHeadline}
            </p>
            {caseStudy.challengeBody.map((paragraph, idx) => (
              <p
                key={idx}
                className="m-0 max-w-[65ch] text-[0.9375rem] leading-[1.75] text-[var(--a3-soft)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <div className="mt-16 grid grid-cols-1 items-start gap-6 md:grid-cols-12 lg:mt-24 lg:gap-8">
          <figure className="m-0 md:col-span-7">
            <ParallaxPlate
              src={caseStudy.spreadLeftImage}
              alt={caseStudy.spreadLeftAlt}
              reducedMotion={reducedMotion}
              className="aspect-[16/11] w-full"
            />
            <figcaption className="mt-3 text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
              {caseStudy.captions.spreadLeft}
            </figcaption>
          </figure>

          <figure className="m-0 md:col-span-5 md:mt-14">
            <ParallaxPlate
              src={caseStudy.spreadRightImage}
              alt={caseStudy.spreadRightAlt}
              reducedMotion={reducedMotion}
              className="aspect-[4/5] w-full"
            />
            <figcaption className="mt-3 text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
              {caseStudy.captions.spreadRight}
            </figcaption>
          </figure>
        </div>

        <section
          aria-labelledby="chapter-approach-heading"
          className="mt-20 grid grid-cols-1 gap-8 border-t border-[var(--a3-line)] pt-10 lg:mt-28 lg:grid-cols-12 lg:gap-12 lg:pt-14"
        >
          <div className="flex items-baseline gap-3 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <span className="text-xs text-[var(--a3-mute)] tabular-nums">
              02
            </span>
            <h2
              id="chapter-approach-heading"
              className="m-0 font-display text-sm font-medium text-[var(--a3-ink)]"
            >
              Approach &amp; System
            </h2>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
            <p className="m-0 font-display text-[clamp(1.45rem,2.4vw,2.1rem)] font-light leading-[1.32] tracking-[-0.022em] text-[var(--a3-ink)]">
              {caseStudy.approachHeadline}
            </p>
            <p className="m-0 max-w-[65ch] text-[0.9375rem] leading-[1.75] text-[var(--a3-soft)]">
              {caseStudy.approachBody}
            </p>

            <div className="mt-4 flex flex-col border-t border-[var(--a3-line)]">
              {caseStudy.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-2 border-b border-[var(--a3-line)] py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="text-xs text-[var(--a3-mute)] tabular-nums sm:col-span-2">
                    {pillar.index}
                  </span>
                  <h3 className="m-0 font-display text-base font-medium text-[var(--a3-ink)] sm:col-span-4">
                    {pillar.title}
                  </h3>
                  <p className="m-0 text-sm leading-[1.68] text-[var(--a3-soft)] sm:col-span-6">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <figure className="m-0 mt-16 lg:mt-24">
          <ParallaxPlate
            src={caseStudy.panoramicImage}
            alt={caseStudy.panoramicAlt}
            reducedMotion={reducedMotion}
            className="aspect-[16/10] w-full md:aspect-[21/9]"
          />
          <figcaption className="mt-3 text-right text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums">
            {caseStudy.captions.panoramic}
          </figcaption>
        </figure>

        <section
          aria-labelledby="chapter-impact-heading"
          className="mt-20 grid grid-cols-1 gap-8 border-t border-[var(--a3-line)] pt-10 lg:mt-28 lg:grid-cols-12 lg:gap-12 lg:pt-14"
        >
          <div className="flex items-baseline gap-3 lg:col-span-4">
            <span className="text-xs text-[var(--a3-mute)] tabular-nums">
              03
            </span>
            <h2
              id="chapter-impact-heading"
              className="m-0 font-display text-sm font-medium text-[var(--a3-ink)]"
            >
              Measured Impact
            </h2>
          </div>

          <div className="flex flex-col lg:col-span-8">
            <div className="grid grid-cols-1 divide-y divide-[var(--a3-line)] border-y border-[var(--a3-line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {caseStudy.metrics.map((metric) => (
                <div
                  key={metric.value + metric.label}
                  className="flex flex-col gap-2 py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0"
                >
                  <span className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-none tracking-[-0.03em] text-[var(--a3-ink)] tabular-nums">
                    {metric.value}
                  </span>
                  <span className="text-xs leading-[1.55] text-[var(--a3-mute)]">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <blockquote className="m-0 mt-12 flex max-w-[60ch] flex-col gap-4">
              <p className="m-0 font-display text-[clamp(1.2rem,2vw,1.65rem)] font-light leading-[1.42] tracking-[-0.02em] text-[var(--a3-ink)]">
                “{caseStudy.quote.text}”
              </p>
              <footer className="text-xs text-[var(--a3-mute)]">
                <span className="font-medium text-[var(--a3-ink)]">
                  {caseStudy.quote.author}
                </span>
                {" · "}
                <span>{caseStudy.quote.role}</span>
              </footer>
            </blockquote>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleDiscussSimilar}
                className="a3-link-line min-h-11 cursor-pointer border-0 bg-transparent px-0 text-sm font-medium text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--a3-ink)]"
              >
                <span>Discuss a similar project</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </button>
            </div>
          </div>
        </section>

        <section
          aria-label="Next project navigation"
          className="mt-24 border-t border-[var(--a3-line)] pt-10 lg:mt-32 lg:pt-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/works"
              onClick={(event) => handleLink(event, "/works")}
              className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--a3-ink)]"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              <span>{WORKS_CONTENT.viewAllLabel}</span>
            </a>

            <span className="text-xs text-[var(--a3-mute)] tabular-nums">
              Next Case Study · {nextProject.index}
            </span>
          </div>

          <a
            href={`/works/${nextProject.id}`}
            onClick={(event) => handleLink(event, `/works/${nextProject.id}`)}
            className="group mt-6 grid grid-cols-1 items-end gap-6 border border-[var(--a3-line)] bg-[var(--a3-surface)] p-5 transition-colors hover:border-[var(--a3-line-strong)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--a3-ink)] sm:p-8 lg:mt-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="flex flex-col gap-2">
                <span className="font-display text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1.02] tracking-[-0.032em] text-[var(--a3-ink)]">
                  {nextProject.name}
                </span>
                <span className="text-xs tracking-[0.02em] text-[var(--a3-mute)] tabular-nums sm:text-[13px]">
                  {nextProject.category}, {nextCaseStudy.year}
                </span>
              </div>

              <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--a3-ink)]">
                <span>View case study</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                />
              </span>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--a3-line)] bg-[var(--a3-subtle)] lg:col-span-6">
              <img
                src={nextCaseStudy.heroImage}
                alt={nextCaseStudy.heroAlt}
                loading="lazy"
                draggable={false}
                className={`size-full object-cover ${
                  reducedMotion
                    ? ""
                    : "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                }`}
              />
            </div>
          </a>
        </section>
      </div>
    </article>
  );
}
