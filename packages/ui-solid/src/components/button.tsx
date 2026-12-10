import type { JSX } from "solid-js";

export interface SolidButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaDisabled?: boolean;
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
      disabled={props.disabled}
      aria-disabled={props.ariaDisabled ? "true" : undefined}
      onClick={(e) => {
        if (props.disabled || props.ariaDisabled) {
          e.preventDefault();
          return;
        }
        props.onClick?.(e);
      }}
    >
      {props.children ?? props.label}
    </button>
  );
}
