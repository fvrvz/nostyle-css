import { Show, type JSX } from "solid-js";

export function Alert(props: {
  variant?: "info" | "success" | "warning" | "danger";
  title?: string;
  message?: string;
  children?: JSX.Element;
}): JSX.Element {
  return (
    <div
      class="alert"
      data-variant={props.variant ?? "info"}
      role={props.variant === "danger" ? "alert" : "status"}
    >
      <div class="ns-alert-body">
        <Show when={props.title}>
          <div class="font-semibold text-sm">{props.title}</div>
        </Show>
        <Show when={props.message}>
          <div class="text-xs text-muted">{props.message}</div>
        </Show>
        {props.children}
      </div>
    </div>
  );
}
