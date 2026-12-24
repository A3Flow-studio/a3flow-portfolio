import { useEffect, useRef, useState } from "react";
import type { WorkContent } from "../data/strataContent";
import { clamp, damp, useIntersectionRaf } from "../lib/motion";
import {
  CONTAINER_X,
  MUTED_TEXT,
  SECTION_HEADING,
} from "../styles/strataTokens";
import { Reveal } from "./Reveal";
import { WorkCard } from "./WorkCard";

const CAROUSEL_STEP_DEG = 34;

interface WorkSectionProps {
  work: WorkContent;
}

export function WorkCarousel({ work }: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const [radius, setRadius] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);
  const currentRef = useRef(0);
  const count = work.projects.length;

  useEffect(() => {
    const updateRadius = () => {
      const cardWidth = itemsRef.current[0]?.offsetWidth ?? 0;
      setRadius(
        cardWidth / (2 * Math.tan((CAROUSEL_STEP_DEG * Math.PI) / 360)) +
          cardWidth * 0.12,
      );
    };

    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useIntersectionRaf(sectionRef, (_elapsed, dt) => {
    const section = sectionRef.current;
    const wheel = wheelRef.current;
    if (!section || !wheel) return;

    const rect = section.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    const target = clamp(-rect.top / Math.max(scrollable, 1)) * (count - 1);

    currentRef.current = damp(currentRef.current, target, 6, dt);
    wheel.style.transform = `translateZ(${-radius}px) rotateY(${-currentRef.current * CAROUSEL_STEP_DEG}deg)`;

    itemsRef.current.forEach((item, index) => {
      if (!item) return;
      const distance = Math.abs(index - currentRef.current);
      item.style.opacity = String(clamp(1 - distance * 0.62, 0.05));
    });

    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${(currentRef.current + 1) / count})`;
    }

    const rounded = Math.round(currentRef.current);
    if (rounded !== activeRef.current) {
      activeRef.current = rounded;
      setActiveIndex(rounded);
    }
  });

  const scrollToProject = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (scrollable * index) / Math.max(count - 1, 1) });
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="strata-work-title"
      style={{ height: `${100 + (count - 1) * 75}vh` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-clip pb-8 pt-24">
        <div
          className={`relative z-10 flex items-end justify-between gap-8 ${CONTAINER_X}`}
        >
          <div>
            <p className={`m-0 ${MUTED_TEXT}`}>{work.label}</p>
            <h2 id="strata-work-title" className={`m-0 mt-3 ${SECTION_HEADING}`}>
              {work.title}
            </h2>
          </div>

          <p className={`m-0 tabular-nums ${MUTED_TEXT}`} aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </p>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center [perspective:1700px]">
          <div
            ref={wheelRef}
            className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
          >
            <ul className="absolute inset-0 m-0 list-none p-0 [transform-style:preserve-3d]">
              {work.projects.map((project, index) => (
                <li
                  key={project.name}
                  ref={(node) => {
                    itemsRef.current[index] = node;
                  }}
                  style={{
                    transform: `rotateY(${index * CAROUSEL_STEP_DEG}deg) translateZ(${radius}px)`,
                  }}
                  className="absolute inset-0 m-auto h-fit w-[min(46vw,calc(58svh+9rem))] [backface-visibility:hidden]"
                >
                  <WorkCard
                    project={project}
                    index={index}
                    onFocus={() => scrollToProject(index)}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={CONTAINER_X}>
          <div className="h-px w-full overflow-hidden bg-[color:var(--st-line)]">
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-[color:var(--st-ink)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkGrid({ work }: WorkSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="strata-work-title"
      className={`scroll-mt-16 py-16 sm:py-24 ${CONTAINER_X}`}
    >
      <p className={`m-0 ${MUTED_TEXT}`}>{work.label}</p>
      <h2 id="strata-work-title" className={`m-0 mt-3 ${SECTION_HEADING}`}>
        {work.title}
      </h2>

      <ul className="m-0 mt-10 grid list-none gap-5 p-0 sm:mt-14 sm:grid-cols-2 sm:gap-6">
        {work.projects.map((project, index) => (
          <li key={project.name}>
            <Reveal delay={(index % 2) * 70}>
              <WorkCard project={project} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
