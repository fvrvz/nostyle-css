import { LitElement, css, html } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import {
  defaultIconRegistry,
  iconNodeToSvg,
  type LucideIconNode
} from "@fayso/ui-core/icons";
import {
  bindDialogLightDismiss,
  closeTopLayerDialog
} from "@fayso/ui-core/machines/dialog";
import {
  createTabsController,
  type TabItem
} from "@fayso/ui-core/machines/tabs";
export {
  createThemeService,
  THEME_PRESETS,
  type ThemeMode,
  type ThemePreset,
  type ThemeService,
  type ThemeState
} from "@fayso/ui-core/theme";

/**
 * <ns-switch> — Accessible Form-Associated Switch using ElementInternals (MWG accessible-web-components).
 * Host owns the role/state via ElementInternals; tabIndex is set in connectedCallback (never constructor).
 */
export class NsSwitchElement extends LitElement {
  static formAssociated = true;

  static override properties = {
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { type: String },
    value: { type: String }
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
        composed: true
      })
    );
  }

  override render() {
    return html`<span class="thumb" aria-hidden="true"></span>`;
  }
}

/**
 * <ns-button> — Wraps a native <button type="button"> using delegatesFocus: true (MWG pattern).
 */
export class NsButtonElement extends LitElement {
  static override shadowRootOptions: ShadowRootInit = {
    mode: "open",
    delegatesFocus: true
  };

  static override properties = {
    variant: { type: String },
    disabled: { type: Boolean, reflect: true },
    softDisabled: { type: Boolean, attribute: "soft-disabled" }
  };

  static override styles = css`
    :host {
      display: inline-block;
    }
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
    button:focus-visible {
      outline: 2px solid var(--ns-primary, #2563eb);
      outline-offset: 2px;
    }
  `;

  declare variant: "primary" | "secondary";
  declare disabled: boolean;
  declare softDisabled: boolean;

  constructor() {
    super();
    this.variant = "primary";
    this.disabled = false;
    this.softDisabled = false;
  }

  override render() {
    return html`
      <button
        type="button"
        class=${this.variant}
        ?disabled=${this.disabled}
        aria-disabled=${this.softDisabled ? "true" : "false"}
      >
        <slot></slot>
      </button>
    `;
  }
}

/**
 * <ns-dialog> — Shadow-encapsulated native <dialog> using showModal() and closeTopLayerDialog().
 */
export class NsDialogElement extends LitElement {
  static override properties = {
    open: { type: Boolean, reflect: true },
    label: { type: String }
  };

  static override styles = css`
    dialog {
      margin: auto;
      inline-size: min(100% - 2rem, 32rem);
      padding: 1.5rem;
      border: 1px solid var(--ns-border, #e2e8f0);
      border-radius: var(--ns-radius-lg, 16px);
      background: var(--ns-surface, #ffffff);
      color: var(--ns-text, #0f172a);
    }
    dialog:modal {
      overscroll-behavior: contain;
    }
    dialog::backdrop {
      background: rgb(2 6 23 / 0.5);
      overflow: hidden;
      overscroll-behavior: contain;
    }
  `;

  declare open: boolean;
  declare label: string;
  #unbind = () => {};

  constructor() {
    super();
    this.open = false;
    this.label = "Dialog";
  }

  override updated(changed: Map<string, unknown>): void {
    const dialog = this.renderRoot.querySelector("dialog");
    if (!dialog || !changed.has("open")) return;
    if (this.open && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      this.#unbind = bindDialogLightDismiss(dialog, () => this.#close());
    } else if (!this.open && dialog.open) {
      void closeTopLayerDialog(dialog);
      this.#unbind();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#unbind();
  }

  #close(): void {
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog) {
      void closeTopLayerDialog(dialog, undefined, () => {
        this.open = false;
        this.dispatchEvent(new CustomEvent("close"));
      });
    } else {
      this.open = false;
    }
  }

  override render() {
    return html`
      <dialog
        aria-label=${this.label}
        closedby="any"
        @cancel=${(e: Event) => {
          e.preventDefault();
          this.#close();
        }}
      >
        <slot></slot>
      </dialog>
    `;
  }
}

/**
 * <ns-tabs> — WAI-ARIA Tabs inside a single shadow tree so ARIA IDs resolve cleanly.
 */
export class NsTabsElement extends LitElement {
  static override properties = {
    items: { type: Array },
    value: { type: String, reflect: true },
    label: { type: String }
  };

  declare items: Array<TabItem & { label: string; content: string }>;
  declare value: string;
  declare label: string;

  constructor() {
    super();
    this.items = [];
    this.value = "";
    this.label = "Tabs";
  }

  override render() {
    const ctrl = createTabsController({
      items: this.items,
      ...(this.value ? { defaultValue: this.value } : {})
    });
    const active = this.value || ctrl.getState().value;
    return html`
      <div role="tablist" aria-label=${this.label}>
        ${this.items.map((item) => {
          const selected = active === item.value;
          return html`
            <button
              type="button"
              role="tab"
              aria-selected=${String(selected)}
              tabindex=${selected ? 0 : -1}
              @click=${() => {
                this.value = item.value;
              }}
            >
              ${item.label}
            </button>
          `;
        })}
      </div>
      ${this.items.map(
        (item) => html`
          <div role="tabpanel" ?hidden=${active !== item.value}>
            ${item.content}
          </div>
        `
      )}
    `;
  }
}

/**
 * <ns-icon> — Renders a Lucide IconNode or registered SVG from @fayso/ui-core/icons.
 */
export class NsIconElement extends LitElement {
  static override properties = {
    name: { type: String },
    icon: { attribute: false },
    size: { type: Number },
    label: { type: String }
  };

  declare name: string;
  declare icon: LucideIconNode | undefined;
  declare size: number;
  declare label: string;

  constructor() {
    super();
    this.name = "";
    this.size = 18;
    this.label = "";
  }

  override render() {
    const opts = {
      size: this.size,
      ...(this.label ? { ariaLabel: this.label } : {})
    };
    let svg = "";
    if (this.icon) {
      svg = iconNodeToSvg(this.icon, opts);
    } else if (this.name) {
      const entry = defaultIconRegistry.get(this.name);
      if (entry?.kind === "lucide") svg = iconNodeToSvg(entry.node, opts);
      else if (entry?.kind === "svg") svg = entry.svg;
    }
    return html`${unsafeHTML(svg)}`;
  }
}

/**
 * Registers all NoStyle custom elements safely (idempotent).
 */
export function defineNoStyleElements(): void {
  const defs: Array<[string, CustomElementConstructor]> = [
    ["ns-switch", NsSwitchElement],
    ["ns-button", NsButtonElement],
    ["ns-dialog", NsDialogElement],
    ["ns-tabs", NsTabsElement],
    ["ns-icon", NsIconElement]
  ];
  for (const [tag, ctor] of defs) {
    if (!customElements.get(tag)) {
      customElements.define(tag, ctor);
    }
  }
}
