import { LitElement, html } from "lit";

export class NsRadioGroupElement extends LitElement {
  static override properties = {
    legend: { type: String },
    value: { type: String, reflect: true },
    options: { type: Array },
  };
  declare legend: string;
  declare value: string;
  declare options: Array<{ value: string; label: string; disabled?: boolean }>;

  constructor() {
    super();
    this.legend = "";
    this.value = "";
    this.options = [];
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<fieldset class="stack stack-sm" style="border:0;padding:0;margin:0">
      ${this.legend ? html`<legend class="font-medium text-sm mb-2">${this.legend}</legend>` : ""}
      ${this.options.map(
        (opt) => html`<div class="ns-control-row">
          <button
            type="button"
            role="radio"
            class="radio"
            aria-checked=${String(this.value === opt.value)}
            data-state=${this.value === opt.value ? "checked" : "unchecked"}
            ?disabled=${Boolean(opt.disabled)}
            @click=${() => {
              if (opt.disabled) return;
              this.value = opt.value;
              this.dispatchEvent(new CustomEvent("ns-change", { detail: { value: opt.value } }));
            }}
          ></button>
          <span class="text-sm">${opt.label}</span>
        </div>`
      )}
    </fieldset>`;
  }
}
