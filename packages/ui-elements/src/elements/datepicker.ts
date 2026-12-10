import { LitElement, html } from "lit";
import { createDatePickerController } from "@nostyle/core/machines/datepicker";

export class NsDatePickerElement extends LitElement {
  static override properties = {
    label: { type: String },
    value: { type: String, reflect: true },
    locale: { type: String },
  };
  declare label: string;
  declare value: string;
  declare locale: string;
  private ctrl = createDatePickerController();

  constructor() {
    super();
    this.label = "";
    this.value = "";
    this.locale = "";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="stack stack-sm">
      ${this.label ? html`<label for=${this.ctrl.id} class="text-sm font-medium">${this.label}</label>` : ""}
      <input
        id=${this.ctrl.id}
        type="date"
        class="input"
        .value=${this.value}
        @change=${(e: Event) => {
          this.value = (e.target as HTMLInputElement).value;
          if (this.value) this.ctrl.selectDate(this.value);
          this.dispatchEvent(new CustomEvent("ns-change", { detail: { value: this.value } }));
        }}
      />
    </div>`;
  }
}
