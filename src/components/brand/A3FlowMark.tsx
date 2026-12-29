import { motion } from "motion/react";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

interface A3FlowMarkProps {
  className?: string;
  strokeWidth?: number;
  "aria-label"?: string;
  drawn?: boolean;
}

const CALM_DRAW_EASE = [0.16, 1, 0.3, 1] as const;

const MARK_PATHS = [
  "M 18 82 L 37 32 Q 41 22 52 22 L 84 22",
  "M 41 82 L 51 54 Q 55 45 64 45 L 84 45",
  "M 64 82 L 68 72 Q 70 67 75 67 L 84 67",
] as const;

export function A3FlowMark({
  className = "size-6",
  strokeWidth = 11,
  "aria-label": ariaLabel,
  drawn,
}: A3FlowMarkProps) {
  const isDecorative = !ariaLabel;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden={isDecorative || undefined}
      aria-label={ariaLabel}
      role={isDecorative ? undefined : "img"}
    >
      {MARK_PATHS.map((d, idx) =>
        drawn === undefined ? (
          <path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <motion.path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{
              pathLength: drawn ? 1 : 0,
              opacity: drawn ? 1 : 0,
            }}
            transition={{
              duration: drawn ? 0.58 : 0.34,
              delay: drawn ? 0.14 + idx * 0.07 : (2 - idx) * 0.03,
              ease: drawn ? CALM_DRAW_EASE : STUDIO_EASE,
            }}
          />
        )
      )}
    </svg>
  );
}
