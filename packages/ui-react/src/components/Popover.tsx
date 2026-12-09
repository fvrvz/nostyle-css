import { useId, type ReactNode } from "react";
import type { PopoverMode } from "@fayso/ui-core/machines/popover";

export interface PopoverProps {
  id?: string;
  mode?: PopoverMode;
  anchored?: boolean;
  trigger: (props: { popoverTarget: string }) => ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Native Popover API component using popovertarget (without mixing commandfor).
 */
export function Popover({
  id,
  mode = "auto",
  anchored = true,
  trigger,
  children,
  className
}: PopoverProps) {
  const generatedId = useId();
  const popoverId = id ?? generatedId;

  return (
    <>
      {trigger({ popoverTarget: popoverId })}
      <div
        id={popoverId}
        popover={mode}
        className={`ns-popover ${anchored ? "ns-anchored" : ""} ${className ?? ""}`.trim()}
      >
        {children}
      </div>
    </>
  );
}

export interface TooltipProps {
  id?: string;
  content: string;
  children: (props: { "aria-describedby": string; popoverTarget?: string }) => ReactNode;
}

/**
 * Accessible Tooltip using native popover="hint" and role="tooltip" + aria-describedby.
 * Never moves focus into the tooltip (WCAG 1.4.13 & 3.2.1).
 */
export function Tooltip({ id, content, children }: TooltipProps) {
  const generatedId = useId();
  const tooltipId = id ?? generatedId;

  return (
    <>
      {children({ "aria-describedby": tooltipId })}
      <div
        id={tooltipId}
        role="tooltip"
        popover="hint"
        className="tooltip"
      >
        {content}
      </div>
    </>
  );
}
