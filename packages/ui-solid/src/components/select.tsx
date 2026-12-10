import { For, Show, type JSX } from "solid-js";
import { createSelectController, type SelectOption } from "@nostyle/core/machines/select";
import { useCoreSignal } from "../services.js";

export function Select(props: {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}): JSX.Element {
  const ctrl = createSelectController({
    options: props.options,
    ...(props.defaultValue !== undefined ? { defaultValue: props.defaultValue } : {}),
    ...(props.onValueChange !== undefined ? { onValueChange: props.onValueChange } : {}),
  });
  const state = useCoreSignal(ctrl);
  const selectedLabel = () => props.options.find((o) => o.value === state().value)?.label ?? props.placeholder ?? "Select...";

  return (
    <div class="stack stack-sm relative">
      <Show when={props.label}>
        <label class="text-sm font-medium">{props.label}</label>
      </Show>
      <button type="button" class="select-trigger" onClick={() => ctrl.toggle()}>
        {selectedLabel()}
      </button>
      <Show when={state().open}>
        <div role="listbox" class="select-content">
          <For each={props.options}>
            {(opt) => (
              <div
                role="option"
                class="select-item"
                aria-selected={opt.value === state().value}
                onClick={() => ctrl.select(opt.value)}
              >
                {opt.label}
              </div>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
}
