import type { JSX } from "solid-js";

export function Badge(props: {
  label?: string;
  children?: JSX.Element;
  variant?: "primary" | "success" | "warning" | "danger" | "neutral";
}): JSX.Element {
  return <span class={`badge badge-${props.variant ?? "primary"}`}>{props.children ?? props.label}</span>;
}
