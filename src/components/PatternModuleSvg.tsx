import { memo, useMemo } from "react";
import {
  getModulePrimitives,
  STROKE_W,
  type ModuleId,
} from "../lib/a3PatternEngine";

interface ModuleGroupProps {
  id: ModuleId;
  strokeColor?: string;
  strokeWidth?: number;
  showConstructionGrid?: boolean;
  gridColor?: string;
  signalMode?: "none" | "loop" | "once";
  signalColor?: string;
  signalDelayMs?: number;
}

export const ModuleGroup = memo(function ModuleGroup({
  id,
  strokeColor = "currentColor",
  strokeWidth = STROKE_W,
  showConstructionGrid = false,
  gridColor = "var(--a3-grid)",
  signalMode = "none",
  signalColor = "currentColor",
  signalDelayMs = 0,
}: ModuleGroupProps) {
  const primitives = useMemo(() => getModulePrimitives(id), [id]);

  return (
    <>
      {showConstructionGrid && (
        <g stroke={gridColor} strokeWidth={0.75} fill="none">
          <rect x="0" y="0" width="100" height="100" />
          <circle cx="50" cy="50" r="50" />
          <line x1="0" y1="0" x2="100" y2="100" />
          <line x1="100" y1="0" x2="0" y2="100" />
          <line x1="50" y1="0" x2="50" y2="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
        </g>
      )}

      {primitives.map((prim, idx) =>
        prim.kind === "line" ? (
          <line
            key={idx}
            x1={prim.x1}
            y1={prim.y1}
            x2={prim.x2}
            y2={prim.y2}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            key={idx}
            d={prim.d}
            transform={prim.transform}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ),
      )}

      {signalMode !== "none" &&
        primitives.map((prim, idx) => {
          const animClass =
            signalMode === "loop" ? "a3-signal-stroke" : "a3-signal-once";
          const delayStyle = {
            animationDelay: `${signalDelayMs + (idx % 3) * 140}ms`,
          };
          return prim.kind === "line" ? (
            <line
              key={`sig-${idx}`}
              x1={prim.x1}
              y1={prim.y1}
              x2={prim.x2}
              y2={prim.y2}
              fill="none"
              stroke={signalColor}
              strokeWidth={strokeWidth + 0.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={animClass}
              style={delayStyle}
            />
          ) : (
            <path
              key={`sig-${idx}`}
              d={prim.d}
              transform={prim.transform}
              fill="none"
              stroke={signalColor}
              strokeWidth={strokeWidth + 0.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={animClass}
              style={delayStyle}
            />
          );
        })}
    </>
  );
});

interface SingleModuleSvgProps {
  id: ModuleId;
  className?: string;
  showConstructionGrid?: boolean;
  gridColor?: string;
  strokeWidth?: number;
  strokeColor?: string;
}

export function SingleModuleSvg({
  id,
  className = "w-full h-full block",
  showConstructionGrid = false,
  gridColor = "var(--a3-grid)",
  strokeWidth = STROKE_W,
  strokeColor = "currentColor",
}: SingleModuleSvgProps) {
  return (
    <svg
      viewBox="-8 -8 116 116"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ModuleGroup
        id={id}
        strokeColor={strokeColor}
        strokeWidth={strokeWidth}
        showConstructionGrid={showConstructionGrid}
        gridColor={gridColor}
      />
    </svg>
  );
}

interface PatternMatrixSvgProps {
  matrix: ModuleId[][];
  className?: string;
  pad?: number;
  crop?: { x: number; y: number; w: number; h: number };
  showCellGrid?: boolean;
  gridColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
  preserveAspectRatio?: string;
}

export function PatternMatrixSvg({
  matrix,
  className = "w-full h-auto block",
  pad = 6,
  crop,
  showCellGrid = false,
  gridColor = "var(--a3-grid)",
  strokeColor = "currentColor",
  strokeWidth = STROKE_W,
  preserveAspectRatio = "xMidYMid meet",
}: PatternMatrixSvgProps) {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;

  const vbX = crop ? crop.x : -pad;
  const vbY = crop ? crop.y : -pad;
  const vbW = crop ? crop.w : cols * 100 + pad * 2;
  const vbH = crop ? crop.h : rows * 100 + pad * 2;

  return (
    <svg
      viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {showCellGrid && (
        <g stroke={gridColor} strokeWidth={0.8} fill="none">
          {Array.from({ length: rows + 1 }, (_, r) => (
            <line
              key={`r-${r}`}
              x1={0}
              y1={r * 100}
              x2={cols * 100}
              y2={r * 100}
            />
          ))}
          {Array.from({ length: cols + 1 }, (_, c) => (
            <line
              key={`c-${c}`}
              x1={c * 100}
              y1={0}
              x2={c * 100}
              y2={rows * 100}
            />
          ))}
        </g>
      )}

      {matrix.map((row, r) =>
        row.map((cellId, c) =>
          cellId >= 1 && cellId <= 6 ? (
            <g key={`${r}-${c}`} transform={`translate(${c * 100}, ${r * 100})`}>
              <ModuleGroup
                id={cellId}
                strokeColor={strokeColor}
                strokeWidth={strokeWidth}
              />
            </g>
          ) : null,
        ),
      )}
    </svg>
  );
}
