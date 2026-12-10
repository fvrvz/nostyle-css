import { LitElement, html } from "lit";

export class NsCheckboxElement extends LitElement {
  static formAssociated = true;
  static override properties = {
    checked: { type: Boolean, reflect: true },
    label: { type: String },
    disabled: { type: Boolean, reflect: true },
  };
  declare checked: boolean;
  declare label: string;
  declare disabled: boolean;

  constructor() {
    super();
    this.checked = false;
    this.label = "";
    this.disabled = false;
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="ns-control-row">
      <button
        type="button"
        role="checkbox"
        class="checkbox"
        aria-checked=${String(this.checked)}
        data-state=${this.checked ? "checked" : "unchecked"}
        ?disabled=${this.disabled}
        @click=${() => {
          if (this.disabled) return;
          this.checked = !this.checked;
          this.dispatchEvent(new CustomEvent("ns-change", { detail: { checked: this.checked } }));
        }}
      >${this.checked ? "✓" : ""}</button>
      ${this.label ? html`<span class="text-sm">${this.label}</span>` : ""}
    </div>`;
  }
}
