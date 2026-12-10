import type { ReactNode } from "react";

export type BadgeVariant = "primary" | "success" | "warning" | "danger" | "neutral";

export interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

export function Badge({
  variant = "primary",
  className,
  children,
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant} ${className ?? ""}`.trim()}>
      {children}
    </span>
  );
}
