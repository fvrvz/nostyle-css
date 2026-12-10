import { Show, type JSX } from "solid-js";

export function Toast(props: {
  variant?: "info" | "success" | "warning" | "danger";
  title: string;
  description?: string;
}): JSX.Element {
  return (
    <div class="ns-toast-item" data-variant={props.variant ?? "info"} role="status">
      <div class="ns-toast-body">
        <div class="text-sm font-semibold">{props.title}</div>
        <Show when={props.description}>
          <div class="text-xs text-muted">{props.description}</div>
        </Show>
      </div>
    </div>
  );
}
