import { LitElement, css, html } from "lit";

export class NsBadgeElement extends LitElement {
  static override styles = css`
    .badge {
      display: inline-flex; align-items: center; padding: 0.125rem 0.5rem;
      border-radius: 9999px; font-size: 0.75rem; font-weight: 500;
      border: 1px solid var(--ns-border, #e2e8f0);
    }
  `;

  static override properties = {
    variant: { type: String, reflect: true },
  };
  declare variant: string;

  constructor() {
    super();
    this.variant = "primary";
  }

  override render() {
    return html`<span class="badge badge-${this.variant}"><slot></slot></span>`;
  }
}
