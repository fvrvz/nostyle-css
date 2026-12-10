import { LitElement, css, html } from "lit";

/**
 * <ns-button> — Wraps a native <button type="button"> using delegatesFocus: true (MWG pattern).
 */
export class NsButtonElement extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    mode: "open",
    delegatesFocus: true,
  };

  static override properties = {
    variant: { type: String },
    disabled: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
    softDisabled: { type: Boolean, attribute: "soft-disabled" },
  };

  static override styles = css`
    :host { display: inline-block; }
    button {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border: 1px solid transparent;
      border-radius: var(--ns-radius-md, 10px);
      padding: 0.625rem 1rem;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      background: var(--ns-primary, #2563eb);
      color: var(--ns-primary-text, #ffffff);
      transition: transform 140ms ease, background-color 140ms ease;
    }
    button.secondary {
      background: var(--ns-surface, #ffffff);
      border-color: var(--ns-border, #e2e8f0);
      color: var(--ns-text, #0f172a);
    }
    button:disabled,
    button[aria-disabled="true"] {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .ns-btn-spin {
      display: inline-block;
      width: 0.95rem;
      height: 0.95rem;
      border-radius: 9999px;
      border: 2px solid color-mix(in srgb, currentColor 25%, transparent);
      border-top-color: currentColor;
      animation: ns-spin 0.7s linear infinite;
    }
    @keyframes ns-spin { to { transform: rotate(360deg); } }
    button:focus-visible {
      outline: 2px solid var(--ns-primary, #2563eb);
      outline-offset: 2px;
    }
  `;

  declare variant: "primary" | "secondary";
  declare disabled: boolean;
  declare loading: boolean;
  declare softDisabled: boolean;

  constructor() {
    super();
    this.variant = "primary";
    this.disabled = false;
    this.loading = false;
    this.softDisabled = false;
  }

  override render() {
    return html`
      <button
        type="button"
        class=${this.variant}
        ?disabled=${this.disabled || this.loading}
        aria-disabled=${this.softDisabled || this.loading ? "true" : "false"}
        aria-busy=${this.loading ? "true" : "false"}
      >
        ${this.loading ? html`<span class="ns-btn-spin" aria-hidden="true"></span>` : ""}
        <slot></slot>
      </button>
    `;
  }
}
