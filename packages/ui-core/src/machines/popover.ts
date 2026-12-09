import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export type PopoverMode = "auto" | "manual";

export interface PopoverState {
  open: boolean;
  mode: PopoverMode;
}

export interface PopoverOptions {
  id?: string;
  defaultOpen?: boolean;
  mode?: PopoverMode;
  onOpenChange?: (open: boolean) => void;
}

export interface PopoverController extends SubscribableStore<PopoverState> {
  readonly id: string;
  open: (el?: HTMLElement | null) => void;
  close: (el?: HTMLElement | null) => void;
  toggle: (el?: HTMLElement | null) => void;
  getTriggerProps: () => {
    popovertarget: string;
    "aria-expanded": boolean;
    "aria-controls": string;
  };
  getPopoverProps: () => {
    id: string;
    popover: PopoverMode;
    "data-state": "open" | "closed";
  };
}

/**
 * Creates a headless popover controller backed by the native Popover API where available.
 */
export function createPopoverController(
  options: PopoverOptions = {}
): PopoverController {
  const id = options.id ?? createId("ns-popover");
  const mode = options.mode ?? "auto";
  const store = createStore<PopoverState>({
    open: options.defaultOpen ?? false,
    mode
  });

  const open = (el?: HTMLElement | null): void => {
    if (el && typeof el.showPopover === "function") {
      try {
        el.showPopover();
      } catch {
        // Ignore InvalidStateError if already open
      }
    }
    store.setState((prev) => ({ ...prev, open: true }));
    options.onOpenChange?.(true);
  };

  const close = (el?: HTMLElement | null): void => {
    if (el && typeof el.hidePopover === "function") {
      try {
        el.hidePopover();
      } catch {
        // Ignore InvalidStateError if already closed
      }
    }
    store.setState((prev) => ({ ...prev, open: false }));
    options.onOpenChange?.(false);
  };

  const toggle = (el?: HTMLElement | null): void => {
    if (store.getState().open) close(el);
    else open(el);
  };

  const getTriggerProps = () => ({
    popovertarget: id,
    "aria-expanded": store.getState().open,
    "aria-controls": id
  });

  const getPopoverProps = () => ({
    id,
    popover: store.getState().mode,
    "data-state": (store.getState().open ? "open" : "closed") as
      | "open"
      | "closed"
  });

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    open,
    close,
    toggle,
    getTriggerProps,
    getPopoverProps
  };
}
