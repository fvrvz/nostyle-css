import type { JSX } from "solid-js";

export function Progress(props: { value: number; max?: number; label: string }): JSX.Element {
  const max = () => props.max ?? 100;
  return (
    <progress
      class="progress"
      aria-label={props.label}
      max={max()}
      value={props.value}
    />
  );
}
