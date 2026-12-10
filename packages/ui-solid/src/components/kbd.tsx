import type { JSX } from "solid-js";

export function Kbd(props: { text?: string; children?: JSX.Element }): JSX.Element {
  return <kbd class="kbd">{props.children ?? props.text}</kbd>;
}
