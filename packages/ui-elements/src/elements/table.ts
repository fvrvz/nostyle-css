import { LitElement, html } from "lit";

export class NsTableElement extends LitElement {
  static override properties = {
    columns: { type: Array },
    rows: { type: Array },
  };
  declare columns: Array<{ key: string; header: string }>;
  declare rows: Array<Record<string, unknown>>;

  constructor() {
    super();
    this.columns = [];
    this.rows = [];
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="ns-table-wrap">
      <table class="ns-table">
        <thead>
          <tr>${this.columns.map((c) => html`<th>${c.header}</th>`)}</tr>
        </thead>
        <tbody>
          ${this.rows.map((r) => html`<tr>${this.columns.map((c) => html`<td>${String(r[c.key] ?? "")}</td>`)}</tr>`)}
        </tbody>
      </table>
    </div>`;
  }
}
