import { LitElement, css, html } from "lit";

/**
 * <ns-switch> — Accessible Form-Associated Switch using ElementInternals (MWG accessible-web-components).
 */
export class NsSwitchElement extends LitElement {
  static formAssociated = true;

  static override properties = {
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { type: String },
    value: { type: String },
  };

  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      inline-size: 2.75rem;
      block-size: 1.5rem;
      padding: 2px;
      box-sizing: border-box;
      border: 1px solid var(--ns-border, #e2e8f0);
      border-radius: 9999px;
      background: var(--ns-surface-alt, #f1f5f9);
      cursor: pointer;
      transition: background-color 140ms ease, border-color 140ms ease;
    }
    :host([checked]) {
      background: var(--ns-primary, #2563eb);
      border-color: var(--ns-primary, #2563eb);
    }
    :host([disabled]) {
      opacity: 0.55;
      cursor: not-allowed;
    }
    :host(:focus-visible) {
      outline: 2px solid var(--ns-primary, #2563eb);
      outline-offset: 2px;
    }
    .thumb {
      display: block;
      inline-size: 1.125rem;
      block-size: 1.125rem;
      border-radius: 9999px;
      background: var(--ns-surface, #ffffff);
      box-shadow: 0 1px 2px rgb(2 6 23 / 0.12);
      transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    :host([checked]) .thumb {
      transform: translateX(1.25rem);
    }
  `;

  declare checked: boolean;
  declare disabled: boolean;
  declare name: string;
  declare value: string;

  #internals: ElementInternals | null = null;

  constructor() {
    super();
    this.checked = false;
    this.disabled = false;
    this.name = "";
    this.value = "on";
    if (typeof this.attachInternals === "function") {
      this.#internals = this.attachInternals();
    }
    this.#syncAria();
    this.addEventListener("click", () => this.toggle());
    this.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        this.toggle();
      }
    });
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute("tabindex") && !this.disabled) {
      this.tabIndex = 0;
    }
  }

  override updated(): void {
    this.#syncAria();
  }

  #syncAria(): void {
    const val = String(this.checked);
    if (this.#internals && "role" in this.#internals) {
      this.#internals.role = "switch";
      this.#internals.ariaChecked = val;
      this.#internals.ariaDisabled = String(this.disabled);
      this.#internals.setFormValue?.(this.checked ? this.value : null);
    } else {
      this.setAttribute("role", "switch");
      this.setAttribute("aria-checked", val);
    }
  }

  toggle(): void {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.#syncAria();
    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { checked: this.checked },
        bubbles: true,
        composed: true,
      })
    );
  }

  override render() {
    return html`<span class="thumb" aria-hidden="true"></span>`;
  }
}
