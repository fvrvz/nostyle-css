import { For, type JSX } from "solid-js";
import { createTabsController, type TabItem } from "@nostyle/core/machines/tabs";
import { useCoreSignal } from "../services.js";

export function Tabs(props: {
  ariaLabel: string;
  items: Array<TabItem & { label: string; content: string }>;
}): JSX.Element {
  const ctrl = createTabsController({ items: props.items });
  const state = useCoreSignal(ctrl);

  return (
    <div class="stack">
      <div role="tablist" aria-label={props.ariaLabel} class="tab-list">
        <For each={props.items}>
          {(item) => {
            const selected = () => state().value === item.value;
            return (
              <button
                type="button"
                role="tab"
                class="tab"
                aria-selected={selected()}
                data-state={selected() ? "active" : "inactive"}
                tabIndex={selected() ? 0 : -1}
                onClick={() => ctrl.select(item.value)}
              >
                {item.label}
              </button>
            );
          }}
        </For>
      </div>
      <For each={props.items}>
        {(item) => (
          <div role="tabpanel" hidden={state().value !== item.value}>
            {item.content}
          </div>
        )}
      </For>
    </div>
  );
}
