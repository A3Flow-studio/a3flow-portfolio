interface A3FlowMarkProps {
  className?: string;
  strokeWidth?: number;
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
      {MARK_PATHS.map((d) => (
        <path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
