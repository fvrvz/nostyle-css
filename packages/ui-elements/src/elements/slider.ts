import { LitElement, html } from "lit";

export class NsSliderElement extends LitElement {
  static formAssociated = true;
  static override properties = {
    value: { type: Number, reflect: true },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    disabled: { type: Boolean, reflect: true },
  };
  declare value: number;
  declare min: number;
  declare max: number;
  declare step: number;
  declare disabled: boolean;

  constructor() {
    super();
    this.value = 50;
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.disabled = false;
  }

  /** No <slot> used: Light DOM inherits @fayso/nostyle-css .ns-slider-input directly. */
  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<input
      type="range"
      class="ns-slider-input"
      .value=${String(this.value)}
      min=${this.min}
      max=${this.max}
      step=${this.step}
      ?disabled=${this.disabled}
      @input=${(e: Event) => {
        this.value = Number((e.target as HTMLInputElement).value);
        this.dispatchEvent(new CustomEvent("ns-change", { detail: { value: this.value } }));
      }}
    />`;
  }
}
