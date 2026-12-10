import { For, Show, type JSX } from "solid-js";
import { createDropdownMenuController, type MenuItem } from "@nostyle/core/machines/menu";
import { useCoreSignal } from "../services.js";

export function DropdownMenu(props: { triggerLabel: string; items: MenuItem[] }): JSX.Element {
  const ctrl = createDropdownMenuController({ items: props.items });
  const state = useCoreSignal(ctrl);

  return (
    <div class="ns-popover-anchor">
      <button type="button" class="btn btn-outline" aria-expanded={state().open} onClick={() => ctrl.toggle()}>
        {props.triggerLabel}
      </button>
      <Show when={state().open}>
        <div role="menu" class="ns-floating-popover ns-menu">
          <For each={props.items}>
            {(item) => (
              <button
                type="button"
                role="menuitem"
                class="ns-menu-item"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  ctrl.close();
                }}
              >
                {item.label}
              </button>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
}
