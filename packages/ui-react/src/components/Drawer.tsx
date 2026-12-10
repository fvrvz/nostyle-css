import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide";
import type { DrawerSide } from "@nostyle/core/machines/drawer";
import { Button } from "./Button.js";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  side?: DrawerSide;
  header?: ReactNode;
  footer?: ReactNode;
  closeIcon?: ReactIconInput;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible slide-over Drawer panel supporting 4-side placement (left, right, top, bottom),
 * custom header/footer slots, and Escape dismissal.
 */
export function Drawer({
  open,
  onOpenChange,
  title,
  side = "right",
  header,
  footer,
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
      <div className="flex items-center justify-between gap-4 p-5 border-b">
        {header ?? (
          <h2 id={titleId} className="text-lg font-semibold m-0">
            {title}
          </h2>
        )}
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
      <div className="p-5 flex-1 overflow-y-auto">{children}</div>
      {footer && <div className="flex justify-end gap-2 px-5 py-3 border-t">{footer}</div>}
    </aside>
  );
}

Drawer.Header = function DrawerHeader({ children }: { children: ReactNode }) {
  return <div className="ns-drawer-header">{children}</div>;
};
Drawer.Body = function DrawerBody({ children }: { children: ReactNode }) {
  return <div className="p-5 flex-1 overflow-y-auto">{children}</div>;
};
Drawer.Footer = function DrawerFooter({ children }: { children: ReactNode }) {
  return <div className="flex justify-end gap-2 px-5 py-3 border-t">{children}</div>;
};
