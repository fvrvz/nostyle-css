import { createId, getNextRovingIndex } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface SelectOption<TValue extends string = string> {
  value: TValue;
  label: string;
  disabled?: boolean;
}

export interface SelectState<TValue extends string = string> {
  open: boolean;
  value: TValue | null;
  highlightedIndex: number;
  searchQuery: string;
}

export interface SelectConfig<TValue extends string = string> {
  id?: string;
  options: SelectOption<TValue>[];
  defaultValue?: TValue | null;
  onValueChange?: (value: TValue) => void;
  onOpenChange?: (open: boolean) => void;
}

export interface SelectController<TValue extends string = string>
  extends SubscribableStore<SelectState<TValue>> {
  readonly id: string;
  open: () => void;
  close: () => void;
  toggle: () => void;
  select: (value: TValue) => void;
  highlight: (index: number) => void;
  setSearchQuery: (query: string) => void;
  getFilteredOptions: () => SelectOption<TValue>[];
  handleKeyDown: (key: string) => void;
  getTriggerProps: () => {
    id: string;
    role: "combobox";
    "aria-expanded": boolean;
    "aria-controls": string;
    "aria-haspopup": "listbox";
    "data-state": "open" | "closed";
  };
  getListboxProps: () => {
    id: string;
    role: "listbox";
    "aria-labelledby": string;
  };
  getOptionProps: (option: SelectOption<TValue>, index: number) => {
    role: "option";
    "aria-selected": boolean;
    "aria-disabled": boolean | undefined;
    "data-highlighted": "true" | undefined;
  };
}

/**
 * Creates a headless accessible Select / Combobox controller with keyboard navigation & filtering.
 */
export function createSelectController<TValue extends string = string>(
  config: SelectConfig<TValue>
): SelectController<TValue> {
  const id = config.id ?? createId("ns-select");
  const initialIndex =
    config.defaultValue != null
      ? Math.max(
          0,
          config.options.findIndex((o) => o.value === config.defaultValue)
        )
      : 0;

  const store = createStore<SelectState<TValue>>({
    open: false,
    value: config.defaultValue ?? null,
    highlightedIndex: initialIndex,
    searchQuery: ""
  });

  const getFilteredOptions = (): SelectOption<TValue>[] => {
    const q = store.getState().searchQuery.trim().toLowerCase();
    if (!q) return config.options;
    return config.options.filter((o) => o.label.toLowerCase().includes(q));
  };

  const open = (): void => {
    if (store.getState().open) return;
    store.setState((s) => ({ ...s, open: true }));
    config.onOpenChange?.(true);
  };

  const close = (): void => {
    if (!store.getState().open) return;
    store.setState((s) => ({ ...s, open: false, searchQuery: "" }));
    config.onOpenChange?.(false);
  };

  const toggle = (): void => {
    if (store.getState().open) close();
    else open();
  };

  const select = (value: TValue): void => {
    const match = config.options.find((o) => o.value === value);
    if (!match || match.disabled) return;
    store.setState((s) => ({ ...s, value, open: false, searchQuery: "" }));
    config.onValueChange?.(value);
    config.onOpenChange?.(false);
  };

  const highlight = (index: number): void => {
    const list = getFilteredOptions();
    if (index < 0 || index >= list.length) return;
    store.setState((s) => ({ ...s, highlightedIndex: index }));
  };

  const setSearchQuery = (searchQuery: string): void => {
    store.setState((s) => ({ ...s, searchQuery, highlightedIndex: 0 }));
  };

  const handleKeyDown = (key: string): void => {
    const list = getFilteredOptions();
    const state = store.getState();

    if (!state.open && (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ")) {
      open();
      return;
    }

    if (key === "Escape") {
      close();
      return;
    }

    if (key === "Enter" && state.open) {
      const target = list[state.highlightedIndex];
      if (target && !target.disabled) {
        select(target.value);
      }
      return;
    }

    const nextIndex = getNextRovingIndex(key, {
      currentIndex: state.highlightedIndex,
      itemCount: list.length,
      orientation: "vertical",
      loop: true,
      isDisabled: (idx) => Boolean(list[idx]?.disabled)
    });

    if (nextIndex !== null) {
      highlight(nextIndex);
    }
  };

  const getTriggerProps = () => {
    const s = store.getState();
    return {
      id: `${id}-trigger`,
      role: "combobox" as const,
      "aria-expanded": s.open,
      "aria-controls": `${id}-listbox`,
      "aria-haspopup": "listbox" as const,
      "data-state": (s.open ? "open" : "closed") as "open" | "closed"
    };
  };

  const getListboxProps = () => ({
    id: `${id}-listbox`,
    role: "listbox" as const,
    "aria-labelledby": `${id}-trigger`
  });

  const getOptionProps = (option: SelectOption<TValue>, index: number) => {
    const s = store.getState();
    return {
      role: "option" as const,
      "aria-selected": s.value === option.value,
      "aria-disabled": option.disabled ? true : undefined,
      "data-highlighted": s.highlightedIndex === index ? ("true" as const) : undefined
    };
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    open,
    close,
    toggle,
    select,
    highlight,
    setSearchQuery,
    getFilteredOptions,
    handleKeyDown,
    getTriggerProps,
    getListboxProps,
    getOptionProps
  };
}
