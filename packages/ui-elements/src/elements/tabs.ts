import { LitElement, html } from "lit";
import { createTabsController, type TabItem } from "@nostyle/core/machines/tabs";

/**
 * <ns-tabs> — WAI-ARIA Tabs inside a single shadow tree so ARIA IDs resolve cleanly.
 */
export class NsTabsElement extends LitElement {
  static override properties = {
    items: { type: Array },
    value: { type: String, reflect: true },
    label: { type: String },
  };

  declare items: Array<TabItem & { label: string; content: string }>;
  declare value: string;
  declare label: string;

  constructor() {
    super();
    this.items = [];
    this.value = "";
    this.label = "Tabs";
  }

  override render() {
    const ctrl = createTabsController({
      items: this.items,
      ...(this.value ? { defaultValue: this.value } : {}),
    });
    const active = this.value || ctrl.getState().value;
    return html`
      <div role="tablist" aria-label=${this.label}>
        ${this.items.map((item) => {
          const selected = active === item.value;
          return html`
            <button
              type="button"
              role="tab"
              aria-selected=${String(selected)}
              tabindex=${selected ? 0 : -1}
              @click=${() => {
                this.value = item.value;
              }}
            >
              ${item.label}
            </button>
          `;
        })}
      </div>
      ${this.items.map(
        (item) => html`
          <div role="tabpanel" ?hidden=${active !== item.value}>
            ${item.content}
          </div>
        `
      )}
    `;
  }
}
