import { LitElement, html } from "lit";
import { createId } from "@nostyle/core/a11y";

export class NsTextareaElement extends LitElement {
  static formAssociated = true;
  static override properties = {
    label: { type: String },
    value: { type: String, reflect: true },
    placeholder: { type: String },
  };
  declare label: string;
  declare value: string;
  declare placeholder: string;
  private readonly inputId = createId("ns-el-ta");

  constructor() {
    super();
    this.label = "";
    this.value = "";
    this.placeholder = "";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="stack stack-sm">
      ${this.label ? html`<label for=${this.inputId} class="text-sm font-medium">${this.label}</label>` : ""}
      <textarea
        id=${this.inputId}
        class="textarea"
        .value=${this.value}
        placeholder=${this.placeholder}
        @input=${(e: Event) => {
          this.value = (e.target as HTMLTextAreaElement).value;
          this.dispatchEvent(new CustomEvent("ns-input", { detail: { value: this.value } }));
        }}
      ></textarea>
    </div>`;
  }
}
