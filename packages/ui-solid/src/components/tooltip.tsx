import type { JSX } from "solid-js";
import { createTooltipController, type TooltipPosition } from "@nostyle/core/machines/tooltip";
import { useCoreSignal } from "../services.js";

export function Tooltip(props: {
  content: string;
  position?: TooltipPosition;
  arrow?: boolean;
  children?: JSX.Element;
  trigger?: HTMLElement;
}): JSX.Element {
  const ctrl = createTooltipController({
    ...(props.position !== undefined ? { position: props.position } : {}),
    ...(props.arrow !== undefined ? { arrow: props.arrow } : {}),
  });
  const state = useCoreSignal(ctrl);

  return (
    <span
      class="ns-tooltip-anchor"
      onMouseEnter={() => ctrl.open()}
      onMouseLeave={() => ctrl.close()}
      onFocusIn={() => ctrl.open()}
      onFocusOut={() => ctrl.close()}
    >
      {props.children ?? props.trigger}
      <span
        role="tooltip"
        class={`ns-floating-tooltip ${state().open ? "is-visible" : ""}`.trim()}
        data-position={state().position}
        data-arrow={String(state().arrow)}
      >
        {props.content}
      </span>
    </span>
  );
}
