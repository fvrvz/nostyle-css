import { LitElement, css, html } from "lit";

export class NsToastElement extends LitElement {
  static override styles = css`
    .ns-toast-item {
      padding: 0.875rem 1rem; border-radius: var(--ns-radius-lg, 12px);
      border: 1px solid var(--ns-border, #e2e8f0); background: var(--ns-surface, #fff);
      color: var(--ns-text, #0f172a); box-shadow: 0 10px 25px rgb(2 6 23 / 0.14);
      display: flex; align-items: flex-start; justify-content: space-between; gap: 0.75rem;
    }
    .ns-toast-close {
      display: inline-flex; align-items: center; justify-content: center;
      width: 1.75rem; height: 1.75rem; border: 1px solid var(--ns-border, #e2e8f0);
      border-radius: 6px; background: var(--ns-surface, #fff); color: var(--ns-muted, #64748b);
      cursor: pointer; flex-shrink: 0;
    }
  `;

  static override properties = {
    open: { type: Boolean, reflect: true },
    variant: { type: String, reflect: true },
    heading: { type: String },
    description: { type: String },
  };
  declare open: boolean;
  declare variant: string;
  declare heading: string;
  declare description: string;

  constructor() {
    super();
    this.open = true;
    this.variant = "info";
    this.heading = "";
    this.description = "";
  }

  override render() {
    if (!this.open) return html``;
    return html`<div class="ns-toast-item" data-variant=${this.variant} role="status">
      <div>
        <strong>${this.heading}</strong>
        ${this.description ? html`<div>${this.description}</div>` : ""}
        <slot></slot>
      </div>
      <button type="button" class="ns-toast-close" aria-label="Dismiss" @click=${() => {
        this.open = false;
        this.dispatchEvent(new CustomEvent("ns-dismiss"));
      }}>✕</button>
    </div>`;
  }
}
