import { useMemo, useSyncExternalStore } from "react";
import { Search } from "lucide";
import {
  createCommandController,
  type CommandItem
} from "@fayso/ui-core/machines/command";
import { Icon, type ReactIconInput } from "./Icon.js";

export type { CommandItem };

export interface CommandPaletteProps {
  items: CommandItem[];
  placeholder?: string;
  emptyText?: string;
  searchIcon?: ReactIconInput;
  className?: string;
}

/**
 * Accessible keyboard-driven CommandPalette component backed by @fayso/ui-core.
 */
export function CommandPalette({
  items,
  placeholder = "Type a command or search...",
  emptyText = "No matching commands.",
  searchIcon = Search,
  className
}: CommandPaletteProps) {
  const controller = useMemo(() => createCommandController(items), [items]);
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const filtered = controller.getFilteredItems();

  return (
    <div className={`command ${className ?? ""}`.trim()}>
      <div className="flex items-center gap-2 px-3 border-b">
        <Icon icon={searchIcon} size={16} />
        <input
          type="search"
          aria-label="Command search"
          className="command-input flex-1"
          placeholder={placeholder}
          value={state.query}
          onChange={(e) => controller.setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(e.key)) {
              e.preventDefault();
              controller.handleKeyDown(e.key);
            }
          }}
        />
      </div>
      <div role="listbox" aria-label="Commands" className="command-list">
        {filtered.length === 0 ? (
          <div className="p-3 text-sm text-muted">{emptyText}</div>
        ) : (
          filtered.map((item, idx) => (
            <div
              key={item.id}
              role="option"
              aria-selected={state.highlightedIndex === idx}
              aria-disabled={item.disabled ? true : undefined}
              data-highlighted={state.highlightedIndex === idx ? "true" : undefined}
              className="command-item"
              onClick={() => controller.selectIndex(idx)}
            >
              <span>{item.label}</span>
              {item.shortcut ? <kbd className="kbd">{item.shortcut}</kbd> : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
