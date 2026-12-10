import { LitElement, css, html } from "lit";

export class NsAlertElement extends LitElement {
  static override styles = css`
    .alert {
      padding: 0.875rem 1rem; border-radius: var(--ns-radius-lg, 12px);
      border: 1px solid var(--ns-border, #e2e8f0); background: var(--ns-surface, #fff);
      color: var(--ns-text, #0f172a); display: flex; flex-direction: column; gap: 0.375rem;
    }
  `;

  static override properties = {
    variant: { type: String, reflect: true },
    heading: { type: String },
  };
  declare variant: string;
  declare heading: string;

  constructor() {
    super();
    this.variant = "info";
    this.heading = "";
  }

  override render() {
    return html`
      <div class="alert" data-variant=${this.variant} role="status">
        <slot name="header"><strong>${this.heading}</strong></slot>
        <slot></slot>
        <slot name="actions"></slot>
      </div>
    `;
  }
}
