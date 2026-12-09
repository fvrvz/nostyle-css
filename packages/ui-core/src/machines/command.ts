import { getNextRovingIndex } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface CommandItem {
  id: string;
  label: string;
  keywords?: string[];
  shortcut?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface CommandState {
  query: string;
  highlightedIndex: number;
}

export interface CommandController extends SubscribableStore<CommandState> {
  setQuery: (query: string) => void;
  getFilteredItems: () => CommandItem[];
  handleKeyDown: (key: string) => void;
  selectIndex: (index: number) => void;
}

/**
 * Creates a headless CommandPalette controller with keyword filtering & keyboard navigation.
 */
export function createCommandController(
  items: CommandItem[]
): CommandController {
  const store = createStore<CommandState>({
    query: "",
    highlightedIndex: 0
  });

  const getFilteredItems = (): CommandItem[] => {
    const q = store.getState().query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      if (item.label.toLowerCase().includes(q)) return true;
      return item.keywords?.some((kw) => kw.toLowerCase().includes(q)) ?? false;
    });
  };

  const setQuery = (query: string): void => {
    store.setState({ query, highlightedIndex: 0 });
  };

  const selectIndex = (index: number): void => {
    const filtered = getFilteredItems();
    const item = filtered[index];
    if (!item || item.disabled) return;
    item.onSelect?.();
  };

  const handleKeyDown = (key: string): void => {
    const filtered = getFilteredItems();
    const state = store.getState();

    if (key === "Enter") {
      selectIndex(state.highlightedIndex);
      return;
    }

    const nextIndex = getNextRovingIndex(key, {
      currentIndex: state.highlightedIndex,
      itemCount: filtered.length,
      orientation: "vertical",
      loop: true,
      isDisabled: (idx) => Boolean(filtered[idx]?.disabled)
    });

    if (nextIndex !== null) {
      store.setState((s) => ({ ...s, highlightedIndex: nextIndex }));
    }
  };

  return {
    getState: store.getState,
    subscribe: store.subscribe,
    setQuery,
    getFilteredItems,
    handleKeyDown,
    selectIndex
  };
}
