import type { ReactNode } from "react";

export interface CardProps {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children }: CardProps) {
  return <div className={`card ns-card ${className ?? ""}`.trim()}>{children}</div>;
}
