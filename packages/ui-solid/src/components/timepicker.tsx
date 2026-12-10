import { Show, type JSX } from "solid-js";
import { createTimePickerController, type TimePickerOptions } from "@nostyle/core/machines/timepicker";

export function TimePicker(props: TimePickerOptions & { label?: string }): JSX.Element {
  const ctrl = createTimePickerController(props);
  return (
    <div class="stack stack-sm">
      <Show when={props.label}>
        <label for={ctrl.id} class="text-sm font-medium">
          {props.label}
        </label>
      </Show>
      <input id={ctrl.id} type="time" class="input" value={ctrl.toIsoTime()} />
    </div>
  );
}
