import { Show, type JSX } from "solid-js";
import { createCheckboxController } from "@nostyle/core/machines/controls";
import { useCoreSignal } from "../services.js";

export function Checkbox(props: {
  label?: string;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}): JSX.Element {
  const ctrl = createCheckboxController({
    ...(props.defaultChecked !== undefined ? { defaultChecked: props.defaultChecked } : {}),
    ...(props.onCheckedChange !== undefined ? { onCheckedChange: props.onCheckedChange } : {}),
  });
  const state = useCoreSignal(ctrl);

  return (
    <div class="ns-control-row">
      <button
        id={ctrl.id}
        type="button"
        role="checkbox"
        class="checkbox"
        aria-checked={state().checked}
        data-state={state().checked ? "checked" : "unchecked"}
        onClick={() => ctrl.toggle()}
      >
        {state().checked ? "✓" : null}
      </button>
      <Show when={props.label}>
        <label for={ctrl.id} class="text-sm cursor-pointer">
          {props.label}
        </label>
      </Show>
    </div>
  );
}
