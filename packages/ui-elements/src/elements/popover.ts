import { LitElement, css, html } from "lit";

export class NsPopoverElement extends LitElement {
  static override styles = css`
    .ns-popover-anchor { position: relative; display: inline-block; }
    .ns-popover-trigger {
      display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
      padding: 0.5rem 0.875rem; border-radius: var(--ns-radius-md, 8px);
      border: 1px solid var(--ns-border, #e2e8f0); background: transparent;
      color: var(--ns-text, #0f172a); font: inherit; font-size: 0.875rem; font-weight: 600; cursor: pointer;
    }
    .ns-floating-popover {
      position: absolute; top: calc(100% + 0.5rem); left: 0; z-index: 40;
      min-width: 14rem; padding: 1rem; border-radius: var(--ns-radius-lg, 12px);
      border: 1px solid var(--ns-border, #e2e8f0); background: var(--ns-surface, #fff);
      color: var(--ns-text, #0f172a); box-shadow: 0 12px 30px rgb(2 6 23 / 0.16);
    }
  `;

  static override properties = {
    open: { type: Boolean, reflect: true },
    triggerLabel: { type: String, attribute: "trigger-label" },
  };
  declare open: boolean;
  declare triggerLabel: string;

  constructor() {
    super();
    this.open = false;
    this.triggerLabel = "Open popover";
  }

  override render() {
    return html`<div class="ns-popover-anchor">
      <button type="button" class="ns-popover-trigger" aria-expanded=${String(this.open)} @click=${() => { this.open = !this.open; }}>
        <slot name="trigger">${this.triggerLabel}</slot>
      </button>
      ${this.open ? html`<div class="ns-floating-popover" role="region"><slot></slot></div>` : ""}
    </div>`;
  }
}
