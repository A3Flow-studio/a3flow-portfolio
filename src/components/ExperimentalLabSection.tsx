import { Download, Shuffle } from "lucide-react";
import { useState } from "react";
import { LAB_CONTENT } from "../data/a3flowContent";
import {
  cloneMatrix,
  cycleModuleId,
  LAB_PRESETS,
  type ModuleId,
  serializeMatrixToSvg,
} from "../lib/a3PatternEngine";
import { ModuleGroup } from "./PatternModuleSvg";
import { Reveal } from "./Reveal";

const FEATURED_TRACKS = [
  {
    index: "01",
    title: "AI & Intelligent Systems",
    summary: LAB_CONTENT.tracks[0].summary,
  },
  {
    index: "02",
    title: "3D & WebGL Craft",
    summary: LAB_CONTENT.tracks[1].summary,
  },
  {
    index: "03",
    title: "Interactive Systems",
    summary: LAB_CONTENT.tracks[3].summary,
  },
] as const;

export function ExperimentalLabSection() {
  const [presetId, setPresetId] = useState<string>(LAB_PRESETS[0].id);
  const [matrix, setMatrix] = useState<ModuleId[][]>(() =>
    cloneMatrix(LAB_PRESETS[0].matrix),
  );
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleSelectPreset = (id: string) => {
    const preset = LAB_PRESETS.find((item) => item.id === id);
    if (!preset) return;
    setPresetId(preset.id);
    setMatrix(cloneMatrix(preset.matrix));
    setExportNotice(null);
  };

  const handleCycleCell = (row: number, col: number) => {
    setMatrix((prev) => {
      const next = cloneMatrix(prev);
      next[row][col] = cycleModuleId(next[row][col]);
      return next;
    });
    setPresetId("custom");
  };

  const handleRandomize = () => {
    const next: ModuleId[][] = matrix.map((row) =>
      row.map(() => (Math.floor(Math.random() * 6) + 1) as ModuleId),
    );
    setMatrix(next);
    setPresetId("custom");
  };

  const handleExportSvg = () => {
    const svgText = serializeMatrixToSvg(matrix, "#111111");
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `a3flow-pattern-${presetId}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setExportNotice("SVG exported");
    window.setTimeout(() => setExportNotice(null), 2200);
  };

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="bg-[var(--a3-bg)] px-[5vw] py-24 lg:py-32"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[var(--a3-line)] pt-12 md:flex-row md:items-end">
          <Reveal className="flex flex-col gap-3">
            <h2
              id="lab-heading"
              className="m-0 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[var(--a3-ink)]"
            >
              Experimental{" "}
              <span className="font-light text-[var(--a3-mute)]">Lab</span>
            </h2>
            <p className="m-0 max-w-xl text-[0.9375rem] leading-[1.65] text-[var(--a3-soft)]">
              {LAB_CONTENT.description}
            </p>
          </Reveal>
          <span className="text-xs text-[var(--a3-mute)]">
            {LAB_CONTENT.playgroundHint}
          </span>
        </div>

        {/* 3 Calm Borderless Research Columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {FEATURED_TRACKS.map((track, idx) => (
            <Reveal key={track.index} delay={idx * 60}>
              <article className="flex flex-col gap-2.5 border-t border-[var(--a3-line)] pt-5">
                <span className="text-xs text-[var(--a3-mute)] tabular-nums">
                  {track.index}
                </span>
                <h3 className="m-0 font-display text-xl font-medium tracking-[-0.02em] text-[var(--a3-ink)]">
                  {track.title}
                </h3>
                <p className="m-0 text-[0.875rem] leading-[1.65] text-[var(--a3-soft)]">
                  {track.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Interactive Museum Exhibition Pattern Canvas */}
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[var(--a3-line)] bg-[var(--a3-surface)]">
            {/* Minimal Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--a3-line)] px-5 py-3.5 sm:px-7">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Pattern presets"
              >
                {LAB_PRESETS.map((preset) => {
                  const active = presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.id)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[var(--a3-ink)] text-[var(--a3-on-ink)]"
                          : "border border-[var(--a3-line)] text-[var(--a3-soft)] hover:border-[var(--a3-ink)] hover:text-[var(--a3-ink)]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--a3-line)] px-3.5 py-1.5 text-xs font-medium text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)]"
                >
                  <Shuffle aria-hidden="true" className="size-3.5" />
                  <span>Shuffle</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportSvg}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--a3-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-85"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  <span>{exportNotice ?? "Export SVG"}</span>
                </button>
              </div>
            </div>

            {/* Seamless 6x3 Modular Triple-Line Grid */}
            <div className="grid grid-cols-3 p-4 sm:grid-cols-6 sm:p-8 lg:p-10">
              {matrix.map((row, r) =>
                row.map((cellId, c) => (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => handleCycleCell(r, c)}
                    aria-label={`Cycle tile row ${r + 1} column ${c + 1} (module ${cellId})`}
                    className="group relative aspect-square cursor-pointer border-0 bg-transparent p-0 text-[var(--a3-ink)] transition-colors hover:bg-[var(--a3-subtle)]/70 focus-visible:z-10"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      aria-hidden="true"
                      className="block size-full overflow-visible transition-opacity duration-200 group-hover:opacity-75"
                    >
                      <ModuleGroup id={cellId} strokeWidth={5} />
                    </svg>
                  </button>
                )),
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
