import { LitElement, css, html } from "lit";

export class NsKbdElement extends LitElement {
  static override styles = css`
    .kbd {
      display: inline-flex; align-items: center; padding: 0.125rem 0.375rem;
      border-radius: 4px; font-size: 0.75rem; font-family: monospace;
      border: 1px solid var(--ns-border, #e2e8f0); background: var(--ns-surface, #f8fafc);
    }
  `;

  override render() {
    return html`<kbd class="kbd"><slot></slot></kbd>`;
  }
}
