import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide";
import type { DrawerSide } from "@fayso/ui-core/machines/drawer";
import { Button } from "./Button.js";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  side?: DrawerSide;
  closeIcon?: ReactIconInput;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible slide-over Drawer panel supporting left/right placement and Escape dismissal.
 */
export function Drawer({
  open,
  onOpenChange,
  title,
  side = "right",
  closeIcon = X,
  className,
  children
}: DrawerProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-side={side}
      data-state="open"
      className={`drawer ${className ?? ""}`.trim()}
    >
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 id={titleId} className="text-lg font-semibold m-0">
          {title}
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close drawer"
          onClick={() => onOpenChange(false)}
        >
          <Icon icon={closeIcon} size={18} />
        </Button>
      </div>
      {children}
    </aside>
  );
}
