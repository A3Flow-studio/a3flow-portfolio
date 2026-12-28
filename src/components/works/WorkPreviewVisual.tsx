import type { WorkPreviewTone, WorkProject } from "../../data/a3flowContent";

interface WorkPreviewVisualProps {
  project: WorkProject;
  className?: string;
}

const TONE_PALETTE: Record<
  WorkPreviewTone,
  {
    matBg: string;
    frameBg: string;
    frameBorder: string;
    ink: string;
    inkMuted: string;
    panel: string;
    panelStrong: string;
  }
> = {
  obsidian: {
    matBg: "#151518",
    frameBg: "#1e1f24",
    frameBorder: "rgba(242,241,236,0.14)",
    ink: "#f2f1ec",
    inkMuted: "rgba(242,241,236,0.42)",
    panel: "rgba(242,241,236,0.08)",
    panelStrong: "rgba(242,241,236,0.16)",
  },
  alabaster: {
    matBg: "#ebe9e2",
    frameBg: "#faf9f6",
    frameBorder: "rgba(17,17,17,0.12)",
    ink: "#111111",
    inkMuted: "rgba(17,17,17,0.36)",
    panel: "rgba(17,17,17,0.06)",
    panelStrong: "rgba(17,17,17,0.12)",
  },
  stone: {
    matBg: "#dedbd2",
    frameBg: "#1a1b1e",
    frameBorder: "rgba(17,17,17,0.14)",
    ink: "#f2f1ec",
    inkMuted: "rgba(242,241,236,0.46)",
    panel: "rgba(242,241,236,0.09)",
    panelStrong: "rgba(242,241,236,0.2)",
  },
};

/**
 * Medium-aware architectural UI preview stage shared by the Hover Reel,
 * mobile thumbnails, `/works` Grid mode, and `CaseStudyDrawer` cover.
 * Renders real screenshots cleanly once `project.image` is supplied, and
 * falls back to bespoke monochrome layout silhouettes until then.
 */
export function WorkPreviewVisual({
  project,
  className = "",
}: WorkPreviewVisualProps) {
  const palette = TONE_PALETTE[project.previewTone];
  const isMobile = project.category === "Mobile App";

  if (project.image) {
    return (
      <div
        style={{ backgroundColor: palette.matBg }}
        className={`relative flex size-full items-center justify-center overflow-hidden ${
          isMobile ? "p-4 sm:p-6" : "p-0"
        } ${className}`}
      >
        {isMobile ? (
          <div
            style={{ borderColor: palette.frameBorder }}
            className="h-full max-h-[92%] aspect-[9/19] overflow-hidden rounded-[22px] border bg-black shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]"
          >
            <img
              src={project.image}
              alt={project.imageAlt ?? project.name}
              loading="lazy"
              draggable={false}
              className="size-full object-cover"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt ?? project.name}
            loading="lazy"
            draggable={false}
            className="size-full object-cover"
          />
        )}
      </div>
    );
  }

  if (isMobile) {
    return (
      <div
        style={{ backgroundColor: palette.matBg }}
        className={`relative flex size-full items-center justify-center overflow-hidden p-4 ${className}`}
      >
        <div
          style={{
            backgroundColor: palette.frameBg,
            borderColor: palette.frameBorder,
          }}
          className="flex h-[84%] aspect-[9/18.5] flex-col justify-between rounded-[22px] border p-2.5 shadow-[0_16px_38px_-16px_rgba(0,0,0,0.38)]"
        >
          <div className="flex flex-col gap-2">
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="mx-auto block h-1 w-8 rounded-full opacity-60"
            />
            <div
              style={{ backgroundColor: palette.panelStrong }}
              className="h-14 w-full rounded-lg"
            />
            <div className="flex flex-col gap-1 px-0.5">
              <span
                style={{ backgroundColor: palette.ink }}
                className="block h-1.5 w-3/4 rounded-full opacity-80"
              />
              <span
                style={{ backgroundColor: palette.inkMuted }}
                className="block h-1 w-1/2 rounded-full"
              />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              style={{ backgroundColor: palette.panel }}
              className="block h-4 flex-1 rounded-md"
            />
            <span
              style={{ backgroundColor: palette.ink }}
              className="block h-4 w-7 rounded-md opacity-85"
            />
          </div>
        </div>
        <span
          style={{ color: palette.inkMuted }}
          className="absolute bottom-3 right-3.5 text-xs tracking-[0.02em] tabular-nums"
        >
          {project.index}
        </span>
      </div>
    );
  }

  if (project.category === "Atlassian App") {
    return (
      <div
        style={{ backgroundColor: palette.matBg }}
        className={`relative flex size-full items-center justify-center overflow-hidden p-4 ${className}`}
      >
        <div
          style={{
            backgroundColor: palette.frameBg,
            borderColor: palette.frameBorder,
          }}
          className="flex size-full gap-2.5 overflow-hidden rounded-xl border p-3"
        >
          {/* Workspace sidebar */}
          <div
            style={{ backgroundColor: palette.panel }}
            className="flex w-[22%] flex-col gap-2 rounded-lg p-2"
          >
            <span
              style={{ backgroundColor: palette.ink }}
              className="block h-1.5 w-3/4 rounded-full opacity-75"
            />
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block h-1 w-full rounded-full"
            />
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block h-1 w-4/5 rounded-full"
            />
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block h-1 w-3/5 rounded-full"
            />
          </div>
          {/* Modular board area */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span
                style={{ backgroundColor: palette.ink }}
                className="block h-2 w-1/3 rounded-sm opacity-85"
              />
              <span
                style={{ backgroundColor: palette.panelStrong }}
                className="block h-3.5 w-11 rounded-full"
              />
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              <div
                style={{ backgroundColor: palette.panel }}
                className="flex flex-col gap-1.5 rounded-lg p-1.5"
              >
                <span
                  style={{ backgroundColor: palette.inkMuted }}
                  className="block h-1 w-2/3 rounded-full"
                />
                <span
                  style={{ backgroundColor: palette.panelStrong }}
                  className="block h-6 w-full rounded"
                />
                <span
                  style={{ backgroundColor: palette.panelStrong }}
                  className="block h-5 w-full rounded"
                />
              </div>
              <div
                style={{ backgroundColor: palette.panel }}
                className="flex flex-col gap-1.5 rounded-lg p-1.5"
              >
                <span
                  style={{ backgroundColor: palette.inkMuted }}
                  className="block h-1 w-1/2 rounded-full"
                />
                <span
                  style={{ backgroundColor: palette.panelStrong }}
                  className="block h-8 w-full rounded"
                />
              </div>
              <div
                style={{ backgroundColor: palette.panel }}
                className="flex flex-col gap-1.5 rounded-lg p-1.5"
              >
                <span
                  style={{ backgroundColor: palette.inkMuted }}
                  className="block h-1 w-3/5 rounded-full"
                />
                <span
                  style={{ backgroundColor: palette.ink }}
                  className="block h-4 w-full rounded opacity-20"
                />
                <span
                  style={{ backgroundColor: palette.panelStrong }}
                  className="block h-4 w-full rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.category === "Game Web") {
    return (
      <div
        style={{ backgroundColor: palette.matBg }}
        className={`relative flex size-full items-center justify-center overflow-hidden p-4 ${className}`}
      >
        <div
          style={{
            backgroundColor: palette.frameBg,
            borderColor: palette.frameBorder,
          }}
          className="relative flex size-full flex-col justify-between overflow-hidden rounded-xl border p-3.5"
        >
          <div className="relative z-10 flex items-center justify-between">
            <span
              style={{ backgroundColor: palette.ink }}
              className="block h-1.5 w-16 rounded-full opacity-80"
            />
            <span
              style={{ borderColor: palette.inkMuted }}
              className="block size-4 rounded-full border"
            />
          </div>

          <svg
            viewBox="0 0 280 96"
            fill="none"
            aria-hidden="true"
            className="w-full"
          >
            <path
              d="M0 44 Q70 16 140 44 T280 38"
              stroke={palette.ink}
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <path
              d="M0 62 Q70 36 140 62 T280 56"
              stroke={palette.ink}
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <path
              d="M0 80 Q70 58 140 80 T280 74"
              stroke={palette.ink}
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <circle cx="176" cy="34" r="3.5" fill={palette.ink} opacity="0.88" />
          </svg>

          <div className="relative z-10 flex items-center justify-between">
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block h-1.5 w-20 rounded-full"
            />
            <span
              style={{ backgroundColor: palette.ink }}
              className="block h-4 w-12 rounded-full opacity-85"
            />
          </div>
        </div>
      </div>
    );
  }

  /* Default: Web platform architectural browser composition */
  return (
    <div
      style={{ backgroundColor: palette.matBg }}
      className={`relative flex size-full items-center justify-center overflow-hidden p-4 ${className}`}
    >
      <div
        style={{
          backgroundColor: palette.frameBg,
          borderColor: palette.frameBorder,
        }}
        className="flex size-full flex-col justify-between overflow-hidden rounded-xl border p-3.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block size-1.5 rounded-full"
            />
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block size-1.5 rounded-full opacity-60"
            />
            <span
              style={{ backgroundColor: palette.inkMuted }}
              className="block size-1.5 rounded-full opacity-40"
            />
          </div>
          <span
            style={{ backgroundColor: palette.panelStrong }}
            className="block h-1.5 w-12 rounded-full"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span
            style={{ backgroundColor: palette.ink }}
            className="block h-2.5 w-2/3 rounded-sm opacity-85"
          />
          <span
            style={{ backgroundColor: palette.inkMuted }}
            className="block h-1.5 w-2/5 rounded-sm"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <span
            style={{ backgroundColor: palette.panel }}
            className="block h-11 rounded-md"
          />
          <span
            style={{ backgroundColor: palette.panel }}
            className="block h-11 rounded-md"
          />
          <span
            style={{ backgroundColor: palette.panelStrong }}
            className="block h-11 rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
