import { createId, getNextRovingIndex } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface MenuItem {
  id: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface MenuState {
  open: boolean;
  highlightedIndex: number;
}

export interface MenuOptions {
  id?: string;
  items: MenuItem[];
  onOpenChange?: (open: boolean) => void;
}

export interface MenuController extends SubscribableStore<MenuState> {
  readonly id: string;
  open: () => void;
  close: () => void;
  toggle: () => void;
  handleKeyDown: (key: string) => void;
  selectIndex: (index: number) => void;
  getTriggerProps: () => {
    id: string;
    "aria-haspopup": "menu";
    "aria-expanded": boolean;
    "aria-controls": string;
  };
  getMenuProps: () => {
    id: string;
    role: "menu";
    "aria-labelledby": string;
  };
}

/**
 * Creates a headless WAI-ARIA Menu controller with ArrowUp/Down/Home/End/Escape handling.
 */
export function createDropdownMenuController(
  options: MenuOptions
): MenuController {
  const id = options.id ?? createId("ns-menu");
  const store = createStore<MenuState>({
    open: false,
    highlightedIndex: 0
  });

  const open = () => {
    if (store.getState().open) return;
    store.setState({ open: true, highlightedIndex: 0 });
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

  const selectIndex = (index: number) => {
    const item = options.items[index];
    if (!item || item.disabled) return;
    item.onSelect?.();
    close();
  };

  const handleKeyDown = (key: string) => {
    const s = store.getState();
    if (!s.open && (key === "ArrowDown" || key === "Enter" || key === " ")) {
      open();
      return;
    }
    if (key === "Escape") {
      close();
      return;
    }
    if (key === "Enter" && s.open) {
      selectIndex(s.highlightedIndex);
      return;
    }
    const next = getNextRovingIndex(key, {
      currentIndex: s.highlightedIndex,
      itemCount: options.items.length,
      orientation: "vertical",
      loop: true,
      isDisabled: (i) => Boolean(options.items[i]?.disabled)
    });
    if (next !== null) {
      store.setState((prev) => ({ ...prev, highlightedIndex: next }));
    }
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    open,
    close,
    toggle,
    handleKeyDown,
    selectIndex,
    getTriggerProps: () => ({
      id: `${id}-trigger`,
      "aria-haspopup": "menu" as const,
      "aria-expanded": store.getState().open,
      "aria-controls": `${id}-menu`
    }),
    getMenuProps: () => ({
      id: `${id}-menu`,
      role: "menu" as const,
      "aria-labelledby": `${id}-trigger`
    })
  };
}
