import type { JSX } from "solid-js";

export function Progress(props: { value: number; max?: number; label: string }): JSX.Element {
  const max = () => props.max ?? 100;
  const pct = () => Math.max(0, Math.min(100, (props.value / max()) * 100));
  return (
    <div
      class="progress"
      role="progressbar"
      aria-label={props.label}
      aria-valuenow={props.value}
      aria-valuemin={0}
      aria-valuemax={max()}
    >
      <div class="progress-bar" style={{ "inline-size": `${pct()}%` }} />
    </div>
  );
}
