import { LitElement, html } from "lit";

export class NsBreadcrumbElement extends LitElement {
  static override properties = {
    items: { type: Array },
  };
  declare items: Array<{ label: string; href?: string }>;

  constructor() {
    super();
    this.items = [];
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<nav aria-label="Breadcrumb" class="breadcrumb">
      <ol style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;list-style:none;margin:0;padding:0">
        ${this.items.map((item, idx) => {
          const isLast = idx === this.items.length - 1;
          return html`<li class="ns-control-row">
            ${item.href && !isLast ? html`<a href=${item.href}>${item.label}</a>` : html`<span aria-current=${isLast ? "page" : "false"}>${item.label}</span>`}
            ${!isLast ? html`<span aria-hidden="true">/</span>` : ""}
          </li>`;
        })}
      </ol>
    </nav>`;
  }
}
