import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide";
import {
  bindDialogLightDismiss,
  closeTopLayerDialog,
  type DialogCloseBehavior
} from "@fayso/ui-core/machines/dialog";
import { Button } from "./Button.js";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  closedBy?: DialogCloseBehavior;
  /** Renders as a mobile bottom sheet below 640px. */
  sheet?: boolean;
  closeIcon?: ReactIconInput;
  className?: string;
  children: ReactNode;
}

/**
 * Native <dialog> modal component following Modern Web Guidance:
 * - Uses showModal() for built-in top-layer, inert background, focus containment, and Esc handling.
 * - Omits redundant role="dialog" and aria-modal="true".
 * - Routes cancel/Esc and light-dismiss through closeTopLayerDialog() for smooth exit transitions.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  closedBy = "any",
  sheet = false,
  closeIcon = X,
  className,
  children
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (open && !el.open) {
      el.removeAttribute("data-closing");
      if (typeof el.showModal === "function") {
        el.showModal();
      } else {
        el.setAttribute("open", "");
      }
    } else if (!open && el.open) {
      void closeTopLayerDialog(el);
    }
  }, [open]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      if (closedBy === "none") return;
      void closeTopLayerDialog(el, undefined, () => onOpenChange(false));
    };

    const handleClose = () => {
      if (open) onOpenChange(false);
    };

    el.addEventListener("cancel", handleCancel);
    el.addEventListener("close", handleClose);

    const unbindLightDismiss =
      closedBy === "any"
        ? bindDialogLightDismiss(el, () => {
            void closeTopLayerDialog(el, undefined, () => onOpenChange(false));
          })
        : () => {};

    return () => {
      el.removeEventListener("cancel", handleCancel);
      el.removeEventListener("close", handleClose);
      unbindLightDismiss();
    };
  }, [closedBy, onOpenChange, open]);

  const handleCloseClick = () => {
    const el = ref.current;
    if (!el) {
      onOpenChange(false);
      return;
    }
    void closeTopLayerDialog(el, undefined, () => onOpenChange(false));
  };

  return (
    <dialog
      ref={ref}
      className={`ns-dialog ${sheet ? "ns-sheet" : ""} ${className ?? ""}`.trim()}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      closedby={closedBy}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h1 id={titleId} className="text-lg font-semibold m-0">
          {title}
        </h1>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close dialog"
          onClick={handleCloseClick}
        >
          <Icon icon={closeIcon} size={18} />
        </Button>
      </div>
      {description ? (
        <p id={descId} className="text-sm text-muted mb-4">
          {description}
        </p>
      ) : null}
      {children}
    </dialog>
  );
}
