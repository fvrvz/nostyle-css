export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerVariant = "ring" | "dots" | "bars";
export type SpinnerColor = "current" | "primary" | "muted" | "success" | "warning" | "danger";

export interface SpinnerProps {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  color?: SpinnerColor;
  label?: string;
  className?: string;
}

/**
 * Accessible animated loading Spinner with ring, dots, and bars variants.
 */
export function Spinner({
  size = "md",
  variant = "ring",
  color = "current",
  label = "Loading",
  className,
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`ns-spinner ns-spinner-${size} ns-spinner-${color} ${className ?? ""}`.trim()}
    >
      {variant === "ring" ? (
        <span className="ns-spinner-ring" aria-hidden="true" />
      ) : variant === "dots" ? (
        <span className="ns-spinner-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      ) : (
        <span className="ns-spinner-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
    </span>
  );
}
