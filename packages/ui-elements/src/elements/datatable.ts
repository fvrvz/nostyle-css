import { LitElement, html } from "lit";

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
  private searchTimer: ReturnType<typeof setTimeout> | undefined;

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
          const val = (e.target as HTMLInputElement).value;
          clearTimeout(this.searchTimer);
          this.searchTimer = setTimeout(() => { this.search = val; }, 250);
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
