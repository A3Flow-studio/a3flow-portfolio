import { ArrowUpRight } from "lucide-react";
import type { WorkProject } from "../data/strataContent";
import { handleAnchorClick } from "../lib/motion";
import {
  EASE_OUT_EXPO,
  FOCUS_RING,
  FONT_DISPLAY,
  MUTED_TEXT,
} from "../styles/strataTokens";

interface ProjectArtworkProps {
  project: WorkProject;
  index: number;
}

function ProjectArtwork({ project, index }: ProjectArtworkProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? ""}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
    );
  }

  const label = project.name.split(" ")[0];
  const variants = [
    <div
      key="sun"
      className="absolute inset-0 [background-image:linear-gradient(160deg,#c9662a,#7d2f12)]"
    >
      <div className="absolute right-[-8%] top-[-22%] aspect-square w-[62%] rounded-full bg-[#f4cb8d]" />
      <span
        className={`absolute bottom-[6%] left-[5%] text-[23cqw] font-semibold leading-none tracking-[-0.05em] text-[#2b0f05] ${FONT_DISPLAY}`}
      >
        {label}
      </span>
    </div>,
    <div
      key="rings"
      className="absolute inset-0 bg-[#14161a] [background-image:repeating-radial-gradient(circle_at_72%_46%,#14161a_0,#14161a_1.6cqw,#3b4048_1.7cqw,#3b4048_1.8cqw)]"
    >
      <span className="absolute bottom-[7%] left-[5%] text-[15cqw] font-light leading-none tracking-[-0.04em] text-[#e8eaee]">
        {label}
      </span>
    </div>,
    <div key="arch" className="absolute inset-0 bg-[#ead9ce]">
      <div className="absolute bottom-0 right-[9%] h-[84%] w-[36%] rounded-t-full bg-[#c58a79]" />
      <div className="absolute bottom-0 right-[22%] h-[58%] w-[24%] rounded-t-full bg-[#8e4f42]" />
      <span className="absolute left-[5%] top-[7%] text-[19cqw] font-light leading-none tracking-[-0.05em] text-[#3a1f19]">
        {label}
      </span>
    </div>,
    <div
      key="stripes"
      className="absolute inset-0 bg-[#1d3a2c] [background-image:repeating-linear-gradient(90deg,#1d3a2c_0,#1d3a2c_6cqw,#25493a_6cqw,#25493a_12cqw)]"
    >
      <span
        className={`absolute left-[5%] top-1/2 -translate-y-1/2 text-[21cqw] font-semibold leading-none tracking-[-0.05em] text-[#e0cfa5] ${FONT_DISPLAY}`}
      >
        {label}
      </span>
    </div>,
  ];

  return <div aria-hidden="true">{variants[index % variants.length]}</div>;
}

interface WorkCardProps {
  project: WorkProject;
  index: number;
  onFocus?: () => void;
}

export function WorkCard({ project, index, onFocus }: WorkCardProps) {
  return (
    <a
      href={project.href}
      onClick={handleAnchorClick}
      onFocus={onFocus}
      className={`group block rounded-[1.25rem] bg-[color:var(--st-raised)] p-2 transition-transform duration-200 ${EASE_OUT_EXPO} active:scale-[0.99] sm:p-2.5 ${FOCUS_RING}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[0.8rem] [container-type:inline-size]">
        <div
          className={`absolute inset-0 transition-transform duration-700 ${EASE_OUT_EXPO} group-hover:scale-[1.025]`}
        >
          <ProjectArtwork project={project} index={index} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-2 pb-1.5 pt-3.5 sm:px-3">
        <div className="min-w-0">
          <h3 className="m-0 truncate text-base font-light text-[color:var(--st-ink)] sm:text-lg">
            {project.name}
          </h3>
          <p className={`m-0 mt-0.5 truncate ${MUTED_TEXT}`}>
            {project.category}, {project.year}
          </p>
        </div>

        <ArrowUpRight
          aria-hidden="true"
          className={`size-5 shrink-0 text-[color:var(--st-mute)] transition-[transform,color] duration-200 ${EASE_OUT_EXPO} group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--st-ink)]`}
        />
      </div>
    </a>
  );
}
