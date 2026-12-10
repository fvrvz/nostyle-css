import type { JSX } from "solid-js";

export function Skeleton(props: { width?: string; height?: string }): JSX.Element {
  return (
    <div
      class="skeleton"
      aria-hidden="true"
      style={{ width: props.width ?? "100%", height: props.height ?? "1rem" }}
    />
  );
}
