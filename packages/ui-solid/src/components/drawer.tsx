import { Show, type JSX } from "solid-js";
import { createDrawerController, type DrawerSide } from "@nostyle/core/machines/drawer";
import { useCoreSignal } from "../services.js";

export function Drawer(props: {
  title?: string;
  side?: DrawerSide;
  open?: boolean;
  children?: JSX.Element;
  content?: HTMLElement;
}): JSX.Element {
  const ctrl = createDrawerController({
    ...(props.side !== undefined ? { side: props.side } : {}),
    ...(props.open !== undefined ? { defaultOpen: props.open } : {}),
  });
  const state = useCoreSignal(ctrl);

  return (
    <Show when={state().open}>
      <aside class={`ns-drawer-panel ns-drawer-${props.side ?? "right"}`} role="dialog" aria-modal="true">
        <Show when={props.title}>
          <header class="ns-drawer-header">
            <h3 class="m-0 text-base font-semibold">{props.title}</h3>
          </header>
        </Show>
        <div class="ns-drawer-body">{props.children ?? props.content}</div>
      </aside>
    </Show>
  );
}
