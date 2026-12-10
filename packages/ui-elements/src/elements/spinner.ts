import { LitElement, html } from "lit";

export class NsSpinnerElement extends LitElement {
  static override properties = {
    size: { type: String, reflect: true },
    variant: { type: String, reflect: true },
    color: { type: String, reflect: true },
    label: { type: String },
  };
  declare size: string;
  declare variant: string;
  declare color: string;
  declare label: string;

  constructor() {
    super();
    this.size = "md";
    this.variant = "ring";
    this.color = "current";
    this.label = "Loading";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<span role="status" aria-label=${this.label} class="ns-spinner ns-spinner-${this.size} ns-spinner-${this.color}">
      ${this.variant === "dots"
        ? html`<span class="ns-spinner-dots" aria-hidden="true"><span></span><span></span><span></span></span>`
        : this.variant === "bars"
          ? html`<span class="ns-spinner-bars" aria-hidden="true"><span></span><span></span><span></span></span>`
          : html`<span class="ns-spinner-ring" aria-hidden="true"></span>`}
    </span>`;
  }
}
