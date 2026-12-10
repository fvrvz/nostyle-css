import type { JSX } from "solid-js";

export function Card(props: {
  children?: JSX.Element;
  content?: HTMLElement | string;
  className?: string;
}): JSX.Element {
  return <div class={`card ns-card ${props.className ?? ""}`.trim()}>{props.children ?? props.content}</div>;
}
