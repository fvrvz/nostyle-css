import type { ReactNode } from "react";

export interface CardProps {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children }: CardProps) {
  return <div className={`card p-4 ${className ?? ""}`.trim()}>{children}</div>;
}

export type BadgeVariant = "primary" | "success" | "warning" | "danger" | "neutral";

export interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

export function Badge({
  variant = "primary",
  className,
  children
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant} ${className ?? ""}`.trim()}>
      {children}
    </span>
  );
}

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Alert({
  variant = "info",
  title,
  icon,
  className,
  children
}: AlertProps) {
  return (
    <div
      role={variant === "danger" ? "alert" : "status"}
      data-variant={variant}
      className={`alert ${className ?? ""}`.trim()}
    >
      {icon}
      <div className="flex-1 min-w-0">
        {title ? <div className="font-semibold mb-1">{title}</div> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}

export interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export function Skeleton({
  width = "100%",
  height = "1rem",
  className
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton ${className ?? ""}`.trim()}
      style={{ width, height }}
    />
  );
}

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
  className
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

export interface AvatarProps {
  src?: string;
  alt: string;
  fallback: string;
  className?: string;
}

export function Avatar({ src, alt, fallback, className }: AvatarProps) {
  return (
    <span className={`avatar ${className ?? ""}`.trim()}>
      {src ? <img src={src} alt={alt} /> : <span aria-label={alt}>{fallback}</span>}
    </span>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={`breadcrumb ${className ?? ""}`.trim()}>
      <ol
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "0.5rem",
          listStyle: "none",
          margin: 0,
          padding: 0
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="cluster">
              {item.href && !isLast ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast ? <span aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>;
}
