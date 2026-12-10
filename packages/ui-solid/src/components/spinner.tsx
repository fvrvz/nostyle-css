import { Match, Switch as SolidSwitch, type JSX } from "solid-js";

export interface SolidSpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "ring" | "dots" | "bars";
  color?: "current" | "primary" | "muted" | "success" | "warning" | "danger";
  label?: string;
}

export function Spinner(props: SolidSpinnerProps): JSX.Element {
  const cls = () =>
    `ns-spinner ns-spinner-${props.size ?? "md"} ns-spinner-${props.color ?? "current"}`;

  return (
    <span role="status" aria-label={props.label ?? "Loading"} class={cls()}>
      <SolidSwitch fallback={<span class="ns-spinner-ring" aria-hidden="true" />}>
        <Match when={props.variant === "dots"}>
          <span class="ns-spinner-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </Match>
        <Match when={props.variant === "bars"}>
          <span class="ns-spinner-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </Match>
      </SolidSwitch>
    </span>
  );
}
