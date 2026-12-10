export interface ProgressProps {
  value: number;
  max?: number;
  label: string;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  label,
  className,
}: ProgressProps) {
  return (
    <progress
      aria-label={label}
      className={`progress ${className ?? ""}`.trim()}
      max={max}
      value={value}
    />
  );
}
