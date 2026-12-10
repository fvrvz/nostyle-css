import { Show, type JSX } from "solid-js";
import { createId } from "@nostyle/core/a11y";

export function Textarea(props: {
  label?: string;
  value?: string;
  placeholder?: string;
  onInput?: (value: string) => void;
}): JSX.Element {
  const id = createId("ns-solid-ta");
  return (
    <div class="stack stack-sm">
      <Show when={props.label}>
        <label for={id} class="text-sm font-medium">
          {props.label}
        </label>
      </Show>
      <textarea
        id={id}
        class="textarea"
        value={props.value ?? ""}
        placeholder={props.placeholder}
        onInput={(e) => props.onInput?.(e.currentTarget.value)}
      />
    </div>
  );
}
