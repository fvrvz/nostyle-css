import { LitElement, css, html } from "lit";
import { bindDialogLightDismiss, closeTopLayerDialog } from "@nostyle/core/machines/dialog";

/**
 * <ns-dialog> — Shadow-encapsulated native <dialog> using showModal() and closeTopLayerDialog().
 */
export class NsDialogElement extends LitElement {
  static override properties = {
    open: { type: Boolean, reflect: true },
    label: { type: String },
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
    dialog:modal { overscroll-behavior: contain; }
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
