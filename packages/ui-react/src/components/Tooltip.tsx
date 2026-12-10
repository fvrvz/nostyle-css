import type { ReactNode } from "react";
import {
  createTooltipController,
  type TooltipPosition,
} from "@nostyle/core/machines/tooltip";
import { useEffect, useMemo, useState } from "react";

export interface TooltipProps {
  content: ReactNode;
  position?: TooltipPosition;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible React 19 Tooltip supporting 4 positions and optional pointer arrow.
 */
export function Tooltip({
  content,
  position = "top",
  arrow = true,
  children,
  className = "",
}: TooltipProps) {
  const controller = useMemo(
    () => createTooltipController({ position, arrow }),
    [position, arrow]
  );
  const [state, setState] = useState(() => controller.getState());

  useEffect(() => controller.subscribe(setState), [controller]);

  return (
    <span
      className={`ns-tooltip-anchor ${className}`.trim()}
      onMouseEnter={() => controller.open()}
      onMouseLeave={() => controller.close()}
      onFocus={() => controller.open()}
      onBlur={() => controller.close()}
      onKeyDown={(e) => {
        if (e.key === "Escape") controller.close();
      }}
    >
      <span {...controller.getTriggerProps()}>{children}</span>
      <span
        {...controller.getTooltipProps()}
        className="ns-floating-tooltip"
        style={{ opacity: state.open ? 1 : 0, pointerEvents: "none" }}
      >
        {content}
      </span>
    </span>
  );
}
