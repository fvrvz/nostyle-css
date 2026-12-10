import { Show, type JSX } from "solid-js";

export function DateTimePicker(props: { label?: string; value?: string }): JSX.Element {
  return (
    <div class="stack stack-sm">
      <Show when={props.label}>
        <label class="text-sm font-medium">{props.label}</label>
      </Show>
      <input type="datetime-local" class="input" value={props.value ?? ""} />
    </div>
  );
}
