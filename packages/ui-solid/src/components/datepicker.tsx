import { Show, type JSX } from "solid-js";
import { createDatePickerController, type DatePickerOptions } from "@nostyle/core/machines/datepicker";

export function DatePicker(props: DatePickerOptions & { label?: string }): JSX.Element {
  const ctrl = createDatePickerController(props);
  return (
    <div class="stack stack-sm">
      <Show when={props.label}>
        <label for={ctrl.id} class="text-sm font-medium">
          {props.label}
        </label>
      </Show>
      <input
        id={ctrl.id}
        type="date"
        class="input"
        value={ctrl.getState().selectedIso ?? ""}
        onChange={(e) => {
          if (e.currentTarget.value) ctrl.selectDate(e.currentTarget.value);
        }}
      />
    </div>
  );
}
