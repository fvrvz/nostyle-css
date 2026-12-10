import { LitElement, html } from "lit";
import { getPaginationRange } from "@nostyle/core/machines/pagination";

export class NsPaginationElement extends LitElement {
  static override properties = {
    page: { type: Number, reflect: true },
    totalPages: { type: Number, attribute: "total-pages" },
  };
  declare page: number;
  declare totalPages: number;

  constructor() {
    super();
    this.page = 1;
    this.totalPages = 1;
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    const tokens = getPaginationRange({ page: this.page, totalPages: this.totalPages });
    return html`<nav aria-label="Pagination" class="pagination">
      ${tokens.map((t) =>
        t === "ellipsis"
          ? html`<span class="px-2 text-muted">…</span>`
          : html`<button
              type="button"
              class="page-item"
              aria-current=${t === this.page ? "page" : "false"}
              @click=${() => {
                this.page = t;
                this.dispatchEvent(new CustomEvent("ns-page-change", { detail: { page: t } }));
              }}
            >${t}</button>`
      )}
    </nav>`;
  }
}
