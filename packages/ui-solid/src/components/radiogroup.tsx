import { For, type JSX } from "solid-js";
import { createRadioGroupController } from "@nostyle/core/machines/controls";
import { useCoreSignal } from "../services.js";

export function RadioGroup(props: {
  legend: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}): JSX.Element {
  const ctrl = createRadioGroupController({
    ...(props.defaultValue !== undefined ? { defaultValue: props.defaultValue } : {}),
    ...(props.onValueChange !== undefined ? { onValueChange: props.onValueChange } : {}),
  });
  const state = useCoreSignal(ctrl);

  return (
    <fieldset class="stack stack-sm" style={{ border: "0", padding: "0", margin: "0" }}>
      <legend class="text-sm font-medium mb-2">{props.legend}</legend>
      <For each={props.options}>
        {(opt) => {
          const checked = () => state().value === opt.value;
          return (
            <div class="ns-control-row">
              <button
                type="button"
                role="radio"
                class="radio"
                aria-checked={checked()}
                data-state={checked() ? "checked" : "unchecked"}
                disabled={opt.disabled}
                onClick={() => !opt.disabled && ctrl.select(opt.value)}
              />
              <span class="text-sm">{opt.label}</span>
            </div>
          );
        }}
      </For>
    </fieldset>
  );
}
