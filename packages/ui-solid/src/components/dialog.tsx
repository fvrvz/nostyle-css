import type { JSX } from "solid-js";

export function Dialog(props: {
  title: string;
  open?: boolean;
  children?: JSX.Element;
  content?: HTMLElement;
}): JSX.Element {
  return (
    <dialog class="ns-dialog" open={props.open}>
      <div class="ns-dialog-header">
        <h3 class="m-0 text-base font-semibold">{props.title}</h3>
      </div>
      {props.children ?? props.content}
    </dialog>
  );
}
