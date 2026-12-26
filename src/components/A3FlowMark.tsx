interface A3FlowMarkProps {
  className?: string;
  strokeWidth?: number;
  /** Highlights one of the three parallel strokes (0 = outer/Design, 1 = mid/Tech, 2 = inner/Product). */
  activeStroke?: 0 | 1 | 2;
  "aria-label"?: string;
}

const MARK_PATHS = [
  "M 18 82 L 37 32 Q 41 22 52 22 L 84 22",
  "M 41 82 L 51 54 Q 55 45 64 45 L 84 45",
  "M 64 82 L 68 72 Q 70 67 75 67 L 84 67",
] as const;

export function A3FlowMark({
  className = "size-6",
  strokeWidth = 11,
  activeStroke,
  "aria-label": ariaLabel,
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
      {MARK_PATHS.map((d, index) => {
        const dimmed = activeStroke !== undefined && activeStroke !== index;
        return (
          <path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={dimmed ? 0.24 : 1}
          />
        );
      })}
    </svg>
  );
}
