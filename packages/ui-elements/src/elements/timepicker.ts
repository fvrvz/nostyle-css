import { LitElement, html } from "lit";
import { createTimePickerController } from "@nostyle/core/machines/timepicker";

export class NsTimePickerElement extends LitElement {
  static override properties = {
    label: { type: String },
    value: { type: String, reflect: true },
  };
  declare label: string;
  declare value: string;
  private ctrl = createTimePickerController();

  constructor() {
    super();
    this.label = "";
    this.value = this.ctrl.toIsoTime();
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="stack stack-sm">
      ${this.label ? html`<label for=${this.ctrl.id} class="text-sm font-medium">${this.label}</label>` : ""}
      <input
        id=${this.ctrl.id}
        type="time"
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
