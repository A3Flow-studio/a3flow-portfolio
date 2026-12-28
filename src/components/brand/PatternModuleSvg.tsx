import { memo, useMemo } from "react";
import {
  getModulePrimitives,
  STROKE_W,
  type ModuleId,
} from "../../lib/a3PatternEngine";

interface ModuleGroupProps {
  id: ModuleId;
  strokeColor?: string;
  strokeWidth?: number;
  showConstructionGrid?: boolean;
  gridColor?: string;
  signalMode?: "none" | "once";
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

      {signalMode === "once" &&
        primitives.map((prim, idx) => {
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
              className="a3-signal-once"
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
              className="a3-signal-once"
              style={delayStyle}
            />
          );
        })}
    </>
  );
});
