import { createSignal, Show, type JSX } from "solid-js";

export function Popover(props: {
  triggerLabel: string;
  children?: JSX.Element;
  content?: HTMLElement;
}): JSX.Element {
  const [open, setOpen] = createSignal(false);
  return (
    <div class="ns-popover-anchor">
      <button type="button" class="btn btn-outline" aria-expanded={open()} onClick={() => setOpen((v) => !v)}>
        {props.triggerLabel}
      </button>
      <Show when={open()}>
        <div class="ns-floating-popover card shadow-lg">{props.children ?? props.content}</div>
      </Show>
    </div>
  );
}
