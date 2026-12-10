import { Show, type JSX } from "solid-js";

export function Avatar(props: { src?: string; alt: string; fallback: string }): JSX.Element {
  return (
    <span class="avatar">
      <Show when={props.src} fallback={<span aria-label={props.alt}>{props.fallback}</span>}>
        <img src={props.src} alt={props.alt} />
      </Show>
    </span>
  );
}
