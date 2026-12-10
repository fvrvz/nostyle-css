import { LitElement, html } from "lit";
import type { SelectOption } from "@nostyle/core/machines/select";

export class NsSelectElement extends LitElement {
  static formAssociated = true;
  static override properties = {
    label: { type: String },
    value: { type: String, reflect: true },
    placeholder: { type: String },
    options: { type: Array },
    open: { type: Boolean, state: true },
  };
  declare label: string;
  declare value: string;
  declare placeholder: string;
  declare options: SelectOption[];
  declare open: boolean;

  constructor() {
    super();
    this.label = "";
    this.value = "";
    this.placeholder = "Select an option";
    this.options = [];
    this.open = false;
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    const selected = this.options.find((o) => o.value === this.value);
    return html`<div class="stack stack-sm relative">
      ${this.label ? html`<span class="text-sm font-medium">${this.label}</span>` : ""}
      <button type="button" class="select-trigger" aria-expanded=${String(this.open)} @click=${() => { this.open = !this.open; }}>
        <span>${selected ? selected.label : this.placeholder}</span>
      </button>
      ${this.open
        ? html`<div role="listbox" class="select-content">
            ${this.options.map(
              (opt) => html`<div
                role="option"
                class="select-item"
                aria-selected=${String(opt.value === this.value)}
                @click=${() => {
                  this.value = opt.value;
                  this.open = false;
                  this.dispatchEvent(new CustomEvent("ns-change", { detail: { value: opt.value } }));
                }}
              >${opt.label}</div>`
            )}
          </div>`
        : ""}
    </div>`;
  }
}
