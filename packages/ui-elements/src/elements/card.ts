import { LitElement, css, html } from "lit";

export class NsCardElement extends LitElement {
  static override styles = css`
    .card {
      padding: 1.25rem; border-radius: var(--ns-radius-lg, 12px);
      border: 1px solid var(--ns-border, #e2e8f0); background: var(--ns-surface, #fff);
      color: var(--ns-text, #0f172a);
    }
  `;

  override render() {
    return html`<div class="card"><slot></slot></div>`;
  }
}
