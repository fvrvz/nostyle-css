import { LitElement, html } from "lit";

export class NsAvatarElement extends LitElement {
  static override properties = {
    src: { type: String },
    alt: { type: String },
    fallback: { type: String },
  };
  declare src: string;
  declare alt: string;
  declare fallback: string;

  constructor() {
    super();
    this.src = "";
    this.alt = "";
    this.fallback = "";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<span class="avatar">
      ${this.src ? html`<img src=${this.src} alt=${this.alt} />` : html`<span aria-label=${this.alt}>${this.fallback}</span>`}
    </span>`;
  }
}
