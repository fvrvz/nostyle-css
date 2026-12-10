import { LitElement, css, html } from "lit";

export class NsTooltipElement extends LitElement {
  static override styles = css`
    .ns-tooltip-anchor { position: relative; display: inline-flex; align-items: center; }
    .ns-floating-tooltip {
      position: absolute; bottom: calc(100% + 0.5rem); left: 50%; transform: translateX(-50%);
      padding: 0.375rem 0.625rem; border-radius: 6px; font-size: 0.75rem; white-space: nowrap;
      background: var(--ns-text, #0f172a); color: var(--ns-surface, #fff); z-index: 50;
    }
  `;

  static override properties = {
    content: { type: String },
    open: { type: Boolean, state: true },
  };
  declare content: string;
  declare open: boolean;

  constructor() {
    super();
    this.content = "";
    this.open = false;
  }

  override render() {
    return html`<span
      class="ns-tooltip-anchor"
      @mouseenter=${() => { this.open = true; }}
      @mouseleave=${() => { this.open = false; }}
      @focusin=${() => { this.open = true; }}
      @focusout=${() => { this.open = false; }}
    >
      <slot></slot>
      ${this.open ? html`<span role="tooltip" class="ns-floating-tooltip">${this.content}</span>` : ""}
    </span>`;
  }
}
