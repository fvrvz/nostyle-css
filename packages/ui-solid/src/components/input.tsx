import { Show, type JSX } from "solid-js";
import { createId } from "@nostyle/core/a11y";

export function Input(props: {
  id?: string;
  label: string;
  value?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  type?: string;
  onInput?: (value: string) => void;
}): JSX.Element {
  const inputId = props.id ?? createId("ns-solid-input");
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  return (
    <div class="stack stack-sm">
      <label for={inputId} class="font-medium text-sm">
        {props.label}
        <Show when={props.required}>
          <span aria-hidden="true"> *</span>
        </Show>
      </label>
      <Show when={props.hint}>
        <span id={hintId} class="text-sm text-muted">
          {props.hint}
        </span>
      </Show>
      <input
        id={inputId}
        type={props.type ?? "text"}
        class="input"
        value={props.value ?? ""}
        required={props.required}
        aria-invalid={props.error ? "true" : undefined}
        aria-describedby={[props.hint ? hintId : "", props.error ? errorId : ""].filter(Boolean).join(" ") || undefined}
        onInput={(e) => props.onInput?.(e.currentTarget.value)}
      />
      <Show when={props.error}>
        <span id={errorId} role="status" class="text-sm text-danger">
          {props.error}
        </span>
      </Show>
    </div>
  );
}
