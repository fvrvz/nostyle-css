import { createId, getNextRovingIndex, type Orientation } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface TabItem {
  value: string;
  disabled?: boolean;
}

export interface TabsState {
  value: string;
  orientation: Orientation;
}

export interface TabsOptions {
  id?: string;
  items: TabItem[];
  defaultValue?: string;
  orientation?: Orientation;
  onValueChange?: (value: string) => void;
}

export interface TabsController extends SubscribableStore<TabsState> {
  readonly id: string;
  select: (value: string) => void;
  handleKeyDown: (key: string, currentValue: string) => string | null;
  getTabListProps: () => {
    role: "tablist";
    "aria-orientation": Orientation;
  };
  getTabProps: (value: string, disabled?: boolean) => {
    id: string;
    role: "tab";
    "aria-selected": boolean;
    "aria-controls": string;
    "aria-disabled": boolean | undefined;
    "data-state": "active" | "inactive";
    tabIndex: 0 | -1;
  };
  getPanelProps: (value: string) => {
    id: string;
    role: "tabpanel";
    "aria-labelledby": string;
    hidden: boolean;
    tabIndex: 0;
  };
}

/**
 * Creates a headless WAI-ARIA Tabs controller with roving tabindex keyboard navigation.
 */
export function createTabsController(options: TabsOptions): TabsController {
  const id = options.id ?? createId("ns-tabs");
  const orientation = options.orientation ?? "horizontal";
  const firstEnabled =
    options.defaultValue ??
    options.items.find((i) => !i.disabled)?.value ??
    options.items[0]?.value ??
    "";

  const store = createStore<TabsState>({
    value: firstEnabled,
    orientation
  });

  const select = (value: string): void => {
    const item = options.items.find((i) => i.value === value);
    if (!item || item.disabled) return;
    if (store.getState().value === value) return;
    store.setState((prev) => ({ ...prev, value }));
    options.onValueChange?.(value);
  };

  const handleKeyDown = (key: string, currentValue: string): string | null => {
    const currentIndex = options.items.findIndex((i) => i.value === currentValue);
    if (currentIndex === -1) return null;

    const nextIndex = getNextRovingIndex(key, {
      currentIndex,
      itemCount: options.items.length,
      orientation: store.getState().orientation,
      loop: true,
      isDisabled: (idx) => Boolean(options.items[idx]?.disabled)
    });

    if (nextIndex === null) return null;
    const nextItem = options.items[nextIndex];
    if (!nextItem) return null;
    select(nextItem.value);
    return nextItem.value;
  };

  const getTabListProps = () => ({
    role: "tablist" as const,
    "aria-orientation": store.getState().orientation
  });

  const getTabProps = (value: string, disabled?: boolean) => {
    const active = store.getState().value === value;
    return {
      id: `${id}-tab-${value}`,
      role: "tab" as const,
      "aria-selected": active,
      "aria-controls": `${id}-panel-${value}`,
      "aria-disabled": disabled ? true : undefined,
      "data-state": (active ? "active" : "inactive") as "active" | "inactive",
      tabIndex: (active ? 0 : -1) as 0 | -1
    };
  };

  const getPanelProps = (value: string) => {
    const active = store.getState().value === value;
    return {
      id: `${id}-panel-${value}`,
      role: "tabpanel" as const,
      "aria-labelledby": `${id}-tab-${value}`,
      hidden: !active,
      tabIndex: 0 as const
    };
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    select,
    handleKeyDown,
    getTabListProps,
    getTabProps,
    getPanelProps
  };
}
