import { LitElement, html } from "lit";
import { createId } from "@nostyle/core/a11y";

export class NsInputElement extends LitElement {
  static formAssociated = true;
  static override properties = {
    label: { type: String },
    value: { type: String, reflect: true },
    type: { type: String },
    placeholder: { type: String },
    hint: { type: String },
    error: { type: String },
    required: { type: Boolean, reflect: true },
  };
  declare label: string;
  declare value: string;
  declare type: string;
  declare placeholder: string;
  declare hint: string;
  declare error: string;
  declare required: boolean;
  private readonly inputId = createId("ns-el-input");

  constructor() {
    super();
    this.label = "";
    this.value = "";
    this.type = "text";
    this.placeholder = "";
    this.hint = "";
    this.error = "";
    this.required = false;
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="stack stack-sm">
      ${this.label ? html`<label for=${this.inputId} class="text-sm font-medium">${this.label}</label>` : ""}
      <input
        id=${this.inputId}
        type=${this.type}
        class="input"
        .value=${this.value}
        placeholder=${this.placeholder}
        ?required=${this.required}
        aria-invalid=${this.error ? "true" : "false"}
        @input=${(e: Event) => {
          this.value = (e.target as HTMLInputElement).value;
          this.dispatchEvent(new CustomEvent("ns-input", { detail: { value: this.value } }));
        }}
      />
      ${this.hint ? html`<span class="text-xs text-muted">${this.hint}</span>` : ""}
      ${this.error ? html`<span role="status" class="text-xs text-danger">${this.error}</span>` : ""}
    </div>`;
  }
}
