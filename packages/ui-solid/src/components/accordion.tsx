import { For, type JSX } from "solid-js";

export function Accordion(props: {
  items: Array<{ value: string; title: string; content: string; open?: boolean }>;
}): JSX.Element {
  return (
    <div class="ns-accordion">
      <For each={props.items}>
        {(item) => (
          <details class="ns-accordion-item" open={item.open}>
            <summary class="ns-accordion-trigger">{item.title}</summary>
            <div class="ns-accordion-panel">{item.content}</div>
          </details>
        )}
      </For>
    </div>
  );
}
