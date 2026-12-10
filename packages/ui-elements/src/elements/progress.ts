import { LitElement, html } from "lit";

export class NsProgressElement extends LitElement {
  static override properties = {
    value: { type: Number, reflect: true },
    max: { type: Number },
    label: { type: String },
  };
  declare value: number;
  declare max: number;
  declare label: string;

  constructor() {
    super();
    this.value = 0;
    this.max = 100;
    this.label = "Progress";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<progress class="progress" aria-label=${this.label} max=${this.max} value=${this.value}></progress>`;
  }
}
