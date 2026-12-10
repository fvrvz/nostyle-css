import { LitElement, html } from "lit";
import type { MenuItem } from "@nostyle/core/machines/menu";

export class NsDropdownMenuElement extends LitElement {
  static override properties = {
    triggerLabel: { type: String, attribute: "trigger-label" },
    items: { type: Array },
    open: { type: Boolean, state: true },
  };
  declare triggerLabel: string;
  declare items: MenuItem[];
  declare open: boolean;

  constructor() {
    super();
    this.triggerLabel = "Menu";
    this.items = [];
    this.open = false;
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="ns-popover-anchor">
      <button type="button" class="btn btn-outline" aria-expanded=${String(this.open)} @click=${() => { this.open = !this.open; }}>
        ${this.triggerLabel}
      </button>
      ${this.open
        ? html`<div role="menu" class="ns-floating-popover ns-menu">
            ${this.items.map(
              (item) => html`<button
                type="button"
                role="menuitem"
                class="ns-menu-item"
                ?disabled=${Boolean(item.disabled)}
                @click=${() => {
                  item.onSelect?.();
                  this.open = false;
                  this.dispatchEvent(new CustomEvent("ns-select", { detail: { item } }));
                }}
              >${item.label}</button>`
            )}
          </div>`
        : ""}
    </div>`;
  }
}
