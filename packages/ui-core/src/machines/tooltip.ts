import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface TooltipState {
  open: boolean;
  position: TooltipPosition;
  arrow: boolean;
}

export interface TooltipOptions {
  id?: string;
  position?: TooltipPosition;
  arrow?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export interface TooltipController extends SubscribableStore<TooltipState> {
  readonly id: string;
  open: () => void;
  close: () => void;
  setPosition: (position: TooltipPosition) => void;
  setArrow: (arrow: boolean) => void;
  getTriggerProps: () => { "aria-describedby": string };
  getTooltipProps: () => {
    id: string;
    role: "tooltip";
    "data-position": TooltipPosition;
    "data-arrow": "true" | "false";
    "data-open": "true" | "false";
  };
}

/**
 * Creates an accessible Tooltip controller supporting position & arrow pointer options.
 */
export function createTooltipController(
  options: TooltipOptions = {}
): TooltipController {
  const id = options.id ?? createId("ns-tooltip");
  const store = createStore<TooltipState>({
    open: false,
    position: options.position ?? "top",
    arrow: options.arrow ?? true,
  });

  const open = () => {
    if (store.getState().open) return;
    store.setState((s) => ({ ...s, open: true }));
    options.onOpenChange?.(true);
  };

  const close = () => {
    if (!store.getState().open) return;
    store.setState((s) => ({ ...s, open: false }));
    options.onOpenChange?.(false);
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    open,
    close,
    setPosition: (position) => store.setState((s) => ({ ...s, position })),
    setArrow: (arrow) => store.setState((s) => ({ ...s, arrow })),
    getTriggerProps: () => ({ "aria-describedby": id }),
    getTooltipProps: () => {
      const s = store.getState();
      return {
        id,
        role: "tooltip",
        "data-position": s.position,
        "data-arrow": s.arrow ? "true" : "false",
        "data-open": s.open ? "true" : "false",
      };
    },
  };
}
