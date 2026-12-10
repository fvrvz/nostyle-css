export interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export function Skeleton({
  width = "100%",
  height = "1rem",
  className,
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton ${className ?? ""}`.trim()}
      style={{ width, height }}
    />
  );
}
