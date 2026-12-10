export interface ProgressProps {
  value: number;
  max?: number;
  label: string;
  className?: string;
}

/**
 * Accessible Progress bar using role="progressbar" (MWG accessibility §8).
 */
export function Progress({
  value,
  max = 100,
  label,
  className,
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={`progress ${className ?? ""}`.trim()}
    >
      <div className="progress-bar" style={{ inlineSize: `${pct}%` }} />
    </div>
  );
}
