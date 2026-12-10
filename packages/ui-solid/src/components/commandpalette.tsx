import { For, type JSX } from "solid-js";
import { createCommandController, type CommandItem } from "@nostyle/core/machines/command";
import { useCoreSignal } from "../services.js";

export function CommandPalette(props: { items: CommandItem[]; placeholder?: string }): JSX.Element {
  const ctrl = createCommandController(props.items);
  const state = useCoreSignal(ctrl);
  const filtered = () => {
    void state().query;
    return ctrl.getFilteredItems();
  };

  return (
    <div class="command">
      <input
        type="search"
        class="command-input"
        placeholder={props.placeholder ?? "Type a command..."}
        value={state().query}
        onInput={(e) => ctrl.setQuery(e.currentTarget.value)}
      />
      <div role="listbox" class="command-list">
        <For each={filtered()}>
          {(item) => (
            <button
              type="button"
              class="command-item"
              style={{ width: "100%", border: "0", background: "transparent", "text-align": "start" }}
              onClick={() => item.onSelect?.()}
            >
              {item.label}
            </button>
          )}
        </For>
      </div>
    </div>
  );
}
