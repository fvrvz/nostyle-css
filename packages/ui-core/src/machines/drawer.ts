import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export type DrawerSide = "left" | "right";

export interface DrawerState {
  open: boolean;
  side: DrawerSide;
}

export interface DrawerOptions {
  id?: string;
  defaultOpen?: boolean;
  side?: DrawerSide;
  onOpenChange?: (open: boolean) => void;
}

export interface DrawerController extends SubscribableStore<DrawerState> {
  readonly id: string;
  readonly titleId: string;
  open: () => void;
  close: () => void;
  toggle: () => void;
  getDrawerProps: () => {
    id: string;
    "data-side": DrawerSide;
    "data-state": "open" | "closed";
    "aria-labelledby": string;
  };
}

/**
 * Creates a headless Drawer controller supporting left/right slide-over panels.
 */
export function createDrawerController(
  options: DrawerOptions = {}
): DrawerController {
  const id = options.id ?? createId("ns-drawer");
  const titleId = `${id}-title`;
  const store = createStore<DrawerState>({
    open: options.defaultOpen ?? false,
    side: options.side ?? "right"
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

  const toggle = () => {
    if (store.getState().open) close();
    else open();
  };

  return {
    id,
    titleId,
    getState: store.getState,
    subscribe: store.subscribe,
    open,
    close,
    toggle,
    getDrawerProps: () => {
      const s = store.getState();
      return {
        id,
        "data-side": s.side,
        "data-state": s.open ? "open" : "closed",
        "aria-labelledby": titleId
      };
    }
  };
}
