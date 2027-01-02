import type { A3Theme, WorkProject } from "../../data/a3flowContent";

interface WorksExhibitionPlateProps {
  project: WorkProject;
  theme: A3Theme;
}

const WAVE_PATHS = [
  "M -20 96 C 140 52, 320 132, 520 88 C 720 44, 900 120, 1080 82",
  "M -20 126 C 150 82, 330 162, 530 118 C 730 74, 910 150, 1080 112",
  "M -20 156 C 160 112, 340 192, 540 148 C 740 104, 920 180, 1080 142",
  "M -20 186 C 170 142, 350 222, 550 178 C 750 134, 930 210, 1080 172",
] as const;

function GrainOverlay({ opacity = 0.08 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mix-blend-overlay"
      style={{
        opacity,
        backgroundImage: "url(/images/film-grain-tile.png)",
        backgroundSize: "180px 180px",
      }}
    />
  );
}

function MobileExhibitionPlate({ project }: { project: WorkProject }) {
  const isStone = project.previewTone === "stone";

  return (
    <div
      className="relative flex size-full items-center justify-center overflow-hidden"
      style={{
        background: isStone
          ? "linear-gradient(160deg, #ccc7be 0%, #b9b4a9 56%, #aba599 100%)"
          : "linear-gradient(160deg, #e7e4dc 0%, #d9d5cb 58%, #ccc8be 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(124deg, rgba(255,255,255,0.28) 0%, transparent 46%, rgba(17,17,17,0.08) 100%)",
        }}
      />

      <div className="relative h-[78%] aspect-[9/16] overflow-hidden bg-[#171614] shadow-[0_32px_68px_-24px_rgba(17,17,17,0.42)]">
        <div
          className="absolute inset-0"
          style={{
            background: isStone
              ? "linear-gradient(168deg, #252421 0%, #171614 55%, #0f0f0e 100%)"
              : "linear-gradient(168deg, #f6f4ee 0%, #eae6dc 58%, #dbd6ca 100%)",
          }}
        />
        <div
          className="absolute inset-x-[12%] top-[14%] h-[42%]"
          style={{
            background: isStone
              ? "linear-gradient(152deg, rgba(242,240,234,0.16) 0%, rgba(242,240,234,0.04) 68%, transparent 100%)"
              : "linear-gradient(152deg, rgba(17,17,17,0.1) 0%, rgba(17,17,17,0.03) 68%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-[12%] bottom-[14%] flex flex-col gap-3 border-t pt-4"
          style={{
            borderColor: isStone
              ? "rgba(242,240,234,0.18)"
              : "rgba(17,17,17,0.14)",
          }}
        >
          <span
            className="h-px w-10"
            style={{
              backgroundColor: isStone
                ? "rgba(242,240,234,0.52)"
                : "rgba(17,17,17,0.42)",
            }}
          />
          <span
            className="h-px w-6"
            style={{
              backgroundColor: isStone
                ? "rgba(242,240,234,0.24)"
                : "rgba(17,17,17,0.2)",
            }}
          />
        </div>
        <span
          className="absolute left-[12%] top-[6%] text-[9px] tracking-[0.08em] tabular-nums"
          style={{
            color: isStone ? "rgba(242,240,234,0.52)" : "rgba(17,17,17,0.46)",
          }}
        >
          {project.index}
        </span>
      </div>

      <GrainOverlay opacity={0.11} />
    </div>
  );
}

function AtlassianExhibitionPlate({ project }: { project: WorkProject }) {
  return (
    <div
      className="relative flex size-full items-center justify-center overflow-hidden p-[7%]"
      style={{
        background:
          "linear-gradient(158deg, #1d1d21 0%, #141417 58%, #0e0e10 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 0%, rgba(255,250,240,0.09) 0%, transparent 70%)",
        }}
      />

      <div className="relative grid size-full grid-cols-3 gap-px bg-white/[0.11]">
        <div className="flex flex-col justify-between bg-[#18181c] p-6 lg:p-8">
          <div className="flex items-center justify-between">
            <span className="size-2 bg-[var(--a3-vermilion)]" />
            <span className="text-[10px] tracking-[0.06em] text-white/38 tabular-nums">
              {project.index}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="h-px w-1/2 bg-white/30" />
            <span className="h-px w-3/4 bg-white/14" />
            <span className="h-px w-2/5 bg-white/10" />
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[#1f1f24] p-6 lg:p-8">
          <div className="h-[46%] w-full bg-[linear-gradient(160deg,rgba(242,241,236,0.16)_0%,rgba(242,241,236,0.03)_100%)]" />
          <div className="flex flex-col gap-2.5">
            <span className="h-px w-2/3 bg-white/24" />
            <span className="h-px w-1/3 bg-white/12" />
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[#151519] p-6 lg:p-8">
          <div className="flex flex-col gap-2">
            <span className="h-px w-full bg-white/14" />
            <span className="h-px w-4/5 bg-white/10" />
          </div>
          <div className="h-[34%] w-full border border-white/[0.1]" />
        </div>
      </div>

      <GrainOverlay opacity={0.09} />
    </div>
  );
}

function GameExhibitionPlate({ project }: { project: WorkProject }) {
  return (
    <div
      className="relative flex size-full flex-col justify-between overflow-hidden p-[7%]"
      style={{
        background:
          "linear-gradient(178deg, #d7d4cb 0%, #c8c4ba 48%, #a6a49d 50%, #3d4342 50.6%, #1f2424 100%)",
      }}
    >
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.08em] text-[#141311]/55 tabular-nums">
        <span>00</span>
        <span>{project.index}</span>
        <span>12</span>
      </div>

      <svg
        viewBox="0 0 1060 280"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[40%] h-[42%] w-full"
      >
        {WAVE_PATHS.map((d, idx) => (
          <path
            key={d}
            d={d}
            stroke={idx === 0 ? "#f2f1ec" : "#d8d5ce"}
            strokeOpacity={0.55 - idx * 0.11}
            strokeWidth={idx === 0 ? 1.4 : 1}
          />
        ))}
        <circle cx="520" cy="88" r="5" fill="#ff3b1d" />
      </svg>

      <div className="relative z-10 flex items-center justify-between border-t border-white/14 pt-3 text-[10px] tracking-[0.06em] text-white/48 tabular-nums">
        <span>04</span>
        <span>08</span>
      </div>

      <GrainOverlay opacity={0.12} />
    </div>
  );
}

function WebExhibitionPlate({
  project,
  theme,
}: {
  project: WorkProject;
  theme: A3Theme;
}) {
  const isLight =
    project.previewTone === "alabaster" ||
    (project.previewTone === "stone" && theme === "dark");
  const variant = Number.parseInt(project.index, 10) % 4;

  if (variant === 1) {
    return (
      <div
        className="relative size-full overflow-hidden"
        style={{
          background: isLight
            ? "linear-gradient(180deg, #dfdcd4 0%, #c8c4b9 72%, #8e8a80 72.3%, #5e5c56 100%)"
            : "linear-gradient(180deg, #27272b 0%, #17171a 70%, #0d0d10 70.3%, #191a1d 100%)",
        }}
      >
        <div
          className="absolute inset-x-0 top-[24%] h-[26%]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #b8b3a8 0%, #a5a094 100%)"
              : "linear-gradient(180deg, #323237 0%, #222226 100%)",
          }}
        />
        <div
          className="absolute bottom-[29.7%] left-[38%] right-[16%] h-[26.3%]"
          style={{
            background: isLight ? "#1b1a18" : "#070709",
            boxShadow: isLight
              ? "inset 24px 16px 40px rgba(0,0,0,0.48)"
              : "inset 0 18px 36px rgba(0,0,0,0.8)",
          }}
        />
        <div
          className="absolute inset-x-0 top-[24%] h-px"
          style={{
            backgroundColor: isLight
              ? "rgba(255,255,255,0.28)"
              : "rgba(255,255,255,0.12)",
          }}
        />
        <div
          className="absolute inset-x-0 top-[50%] h-px"
          style={{
            backgroundColor: isLight
              ? "rgba(17,17,17,0.22)"
              : "rgba(0,0,0,0.55)",
          }}
        />
        <GrainOverlay opacity={0.13} />
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div
        className="relative size-full overflow-hidden"
        style={{
          background:
            "linear-gradient(150deg, #e8e5dd 0%, #dad6cc 56%, #c6c1b6 100%)",
        }}
      >
        <div
          className="absolute inset-y-0 right-0 w-[38%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(17,17,17,0.08) 0%, rgba(17,17,17,0.18) 100%)",
          }}
        />
        <div
          className="absolute left-[14%] top-[16%] h-[68%] w-[38%]"
          style={{
            background: "linear-gradient(160deg, #f4f2ec 0%, #e5e1d8 100%)",
            boxShadow: "24px 28px 60px rgba(17,17,17,0.14)",
          }}
        />
        <div
          className="absolute inset-y-0 left-[52%] w-px"
          style={{ backgroundColor: "rgba(17,17,17,0.12)" }}
        />
        <div
          className="absolute inset-x-0 bottom-[16%] h-px"
          style={{ backgroundColor: "rgba(17,17,17,0.1)" }}
        />
        <GrainOverlay opacity={0.11} />
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div
        className="relative size-full overflow-hidden"
        style={{
          background:
            "linear-gradient(165deg, #1b1b1f 0%, #121215 62%, #0a0a0c 100%)",
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-[14%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(242,240,234,0.18) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-[12%] top-[14%] w-[14%]"
          style={{
            background: "linear-gradient(90deg, #242428 0%, #18181b 100%)",
          }}
        />
        <div
          className="absolute bottom-0 right-[12%] top-[14%] w-[14%]"
          style={{
            background: "linear-gradient(270deg, #242428 0%, #18181b 100%)",
          }}
        />
        <div
          className="absolute inset-x-[26%] bottom-[22%] h-px"
          style={{ backgroundColor: "rgba(242,241,236,0.16)" }}
        />
        <div
          className="absolute inset-x-[26%] top-[34%] h-[30%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(242,241,236,0.11) 0%, rgba(242,241,236,0.02) 100%)",
          }}
        />
        <GrainOverlay opacity={0.1} />
      </div>
    );
  }

  return (
    <div
      className="relative size-full overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #d8d4ca 0%, #c6c1b7 54%, #b3aea3 100%)",
      }}
    >
      <div
        className="absolute inset-y-0 left-0 w-1/2"
        style={{
          background:
            "linear-gradient(125deg, rgba(255,252,245,0.34) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-y-[16%] left-[12%] right-[12%] grid grid-cols-2 gap-px"
        style={{ backgroundColor: "rgba(17,17,17,0.14)" }}
      >
        <div className="bg-[#eae7e0]/55" />
        <div className="bg-[#1b1b1d]/82" />
      </div>
      <GrainOverlay opacity={0.12} />
    </div>
  );
}

export function WorksExhibitionPlate({
  project,
  theme,
}: WorksExhibitionPlateProps) {
  if (project.image) {
    return (
      <div className="pointer-events-none relative size-full select-none overflow-hidden bg-[var(--a3-subtle)]">
        <img
          src={project.image}
          alt={project.imageAlt ?? project.name}
          draggable={false}
          className="size-full object-cover"
        />
      </div>
    );
  }

  if (project.category === "Mobile App") {
    return (
      <div className="pointer-events-none relative size-full select-none overflow-hidden">
        <MobileExhibitionPlate project={project} />
      </div>
    );
  }

  if (project.category === "Atlassian App") {
    return (
      <div className="pointer-events-none relative size-full select-none overflow-hidden">
        <AtlassianExhibitionPlate project={project} />
      </div>
    );
  }

  if (project.category === "Game Web") {
    return (
      <div className="pointer-events-none relative size-full select-none overflow-hidden">
        <GameExhibitionPlate project={project} />
      </div>
    );
  }

  return (
    <div className="pointer-events-none relative size-full select-none overflow-hidden">
      <WebExhibitionPlate project={project} theme={theme} />
    </div>
  );
}
