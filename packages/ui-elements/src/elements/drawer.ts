import { LitElement, css, html } from "lit";

export class NsDrawerElement extends LitElement {
  static override styles = css`
    .ns-drawer-backdrop {
      position: fixed; inset: 0; z-index: 60;
      background: rgb(2 6 23 / 0.45); backdrop-filter: blur(2px);
    }
    .ns-drawer-panel {
      position: fixed; background: var(--ns-surface, #fff); color: var(--ns-text, #0f172a);
      border-color: var(--ns-border, #e2e8f0); box-shadow: 0 20px 50px rgb(2 6 23 / 0.25);
      display: flex; flex-direction: column; padding: 1.25rem; gap: 1rem;
    }
    .ns-drawer-right { inset: 0 0 0 auto; width: min(26rem, 92vw); border-left: 1px solid var(--ns-border, #e2e8f0); }
    .ns-drawer-left { inset: 0 auto 0 0; width: min(26rem, 92vw); border-right: 1px solid var(--ns-border, #e2e8f0); }
    .ns-drawer-top { inset: 0 0 auto 0; max-height: 75vh; border-bottom: 1px solid var(--ns-border, #e2e8f0); }
    .ns-drawer-bottom { inset: auto 0 0 0; max-height: 75vh; border-top: 1px solid var(--ns-border, #e2e8f0); }
  `;

  static override properties = {
    open: { type: Boolean, reflect: true },
    side: { type: String, reflect: true },
    heading: { type: String },
  };
  declare open: boolean;
  declare side: string;
  declare heading: string;

  constructor() {
    super();
    this.open = false;
    this.side = "right";
    this.heading = "";
  }

  override render() {
    if (!this.open) return html``;
    return html`
      <div class="ns-drawer-backdrop" @click=${(e: MouseEvent) => { if (e.target === e.currentTarget) this.open = false; }}>
        <aside class="ns-drawer-panel ns-drawer-${this.side}" role="dialog" aria-modal="true">
          <header><slot name="header"><strong>${this.heading}</strong></slot></header>
          <div><slot></slot></div>
          <footer><slot name="footer"></slot></footer>
        </aside>
      </div>
    `;
  }
}
