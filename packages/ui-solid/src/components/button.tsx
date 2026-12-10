import { Show, type JSX } from "solid-js";
import { Spinner } from "./spinner.js";

export interface SolidButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaDisabled?: boolean;
  loading?: boolean;
  onClick?: (e: MouseEvent) => void;
  label?: string;
  children?: JSX.Element;
}

export function Button(props: SolidButtonProps): JSX.Element {
  const cls = () =>
    [
      "btn",
      `btn-${props.variant ?? "primary"}`,
      props.size && props.size !== "md" ? `btn-${props.size}` : "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <button
      type={props.type ?? "button"}
      class={cls()}
      disabled={props.disabled || props.loading}
      aria-disabled={props.ariaDisabled || props.loading ? "true" : undefined}
      aria-busy={props.loading ? "true" : undefined}
      onClick={(e) => {
        if (props.disabled || props.ariaDisabled || props.loading) {
          e.preventDefault();
          return;
        }
        props.onClick?.(e);
      }}
    >
      <Show when={props.loading}>
        <Spinner size="sm" color="current" />
      </Show>
      {props.children ?? props.label}
    </button>
  );
}
