import { LitElement, html } from "lit";

export class NsSkeletonElement extends LitElement {
  static override properties = {
    width: { type: String },
    height: { type: String },
  };
  declare width: string;
  declare height: string;

  constructor() {
    super();
    this.width = "100%";
    this.height = "1rem";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div aria-hidden="true" class="skeleton" style="width:${this.width};height:${this.height}"></div>`;
  }
}
