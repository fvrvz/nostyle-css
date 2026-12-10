import { LitElement, html } from "lit";
import { DebounceController } from "../timing.js";

export interface ElementDataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}

export class NsDataTableElement extends LitElement {
  static override properties = {
    columns: { type: Array },
    rows: { type: Array },
    search: { type: String, state: true },
  };
  declare columns: ElementDataTableColumn[];
  declare rows: Array<Record<string, unknown>>;
  declare search: string;
  private readonly debouncedSearch = new DebounceController<[string]>(
    this,
    (val) => { this.search = val; },
    250
  );

  constructor() {
    super();
    this.columns = [];
    this.rows = [];
    this.search = "";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    const q = this.search.trim().toLowerCase();
    const filtered = q
      ? this.rows.filter((r) => Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(q)))
      : this.rows;
    return html`<div class="stack stack-sm">
      <input
        type="search"
        class="input"
        placeholder="Search..."
        .value=${this.search}
        @input=${(e: Event) => {
          this.debouncedSearch.run((e.target as HTMLInputElement).value);
        }}
      />
      <div class="ns-table-wrap">
        <table class="ns-table">
          <thead><tr>${this.columns.map((c) => html`<th>${c.label}</th>`)}</tr></thead>
          <tbody>${filtered.map((r) => html`<tr>${this.columns.map((c) => html`<td>${String(r[c.key] ?? "")}</td>`)}</tr>`)}</tbody>
        </table>
      </div>
    </div>`;
  }
}
