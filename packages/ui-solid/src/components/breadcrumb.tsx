import { For, Show, type JSX } from "solid-js";

export function Breadcrumb(props: { items: Array<{ label: string; href?: string }> }): JSX.Element {
  return (
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <ol
        style={{
          display: "flex",
          "flex-wrap": "wrap",
          "align-items": "center",
          gap: "0.5rem",
          "list-style": "none",
          margin: "0",
          padding: "0",
        }}
      >
        <For each={props.items}>
          {(item, idx) => {
            const isLast = () => idx() === props.items.length - 1;
            return (
              <li class="ns-control-row">
                <Show
                  when={item.href && !isLast()}
                  fallback={<span aria-current={isLast() ? "page" : undefined}>{item.label}</span>}
                >
                  <a href={item.href}>{item.label}</a>
                </Show>
                <Show when={!isLast()}>
                  <span aria-hidden="true">/</span>
                </Show>
              </li>
            );
          }}
        </For>
      </ol>
    </nav>
  );
}
