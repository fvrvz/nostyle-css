import type { ReactNode } from "react";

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
  children,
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
