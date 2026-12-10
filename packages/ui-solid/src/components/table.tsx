import { For, type JSX } from "solid-js";

export function Table(props: {
  columns: Array<{ key: string; header: string }>;
  rows: Array<Record<string, unknown>>;
}): JSX.Element {
  return (
    <div class="ns-table-wrap">
      <table class="ns-table">
        <thead>
          <tr>
            <For each={props.columns}>{(col) => <th>{col.header}</th>}</For>
          </tr>
        </thead>
        <tbody>
          <For each={props.rows}>
            {(row) => (
              <tr>
                <For each={props.columns}>{(col) => <td>{String(row[col.key] ?? "")}</td>}</For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}
