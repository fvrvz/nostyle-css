import { LitElement, html } from "lit";
import { createId } from "@nostyle/core/a11y";

export class NsDateTimePickerElement extends LitElement {
  static override properties = {
    label: { type: String },
    value: { type: String, reflect: true },
  };
  declare label: string;
  declare value: string;
  private readonly inputId = createId("ns-el-dtp");

  constructor() {
    super();
    this.label = "";
    this.value = "";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="stack stack-sm">
      ${this.label ? html`<label for=${this.inputId} class="text-sm font-medium">${this.label}</label>` : ""}
      <input
        id=${this.inputId}
        type="datetime-local"
        class="input"
        .value=${this.value}
        @change=${(e: Event) => {
          this.value = (e.target as HTMLInputElement).value;
          this.dispatchEvent(new CustomEvent("ns-change", { detail: { value: this.value } }));
        }}
      />
    </div>`;
  }
}
