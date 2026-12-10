import { useId, type ReactNode } from "react";
import type { PopoverMode } from "@nostyle/core/machines/popover";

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
  className,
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
