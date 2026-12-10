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
    const pct = Math.max(0, Math.min(100, (this.value / this.max) * 100));
    return html`<div role="progressbar" class="progress" aria-label=${this.label} aria-valuenow=${String(this.value)} aria-valuemin="0" aria-valuemax=${String(this.max)}>
      <div class="progress-bar" style="inline-size:${pct}%"></div>
    </div>`;
  }
}
