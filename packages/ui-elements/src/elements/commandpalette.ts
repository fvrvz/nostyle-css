import { LitElement, html } from "lit";
import type { CommandItem } from "@nostyle/core/machines/command";

export class NsCommandPaletteElement extends LitElement {
  static override properties = {
    items: { type: Array },
    placeholder: { type: String },
    query: { type: String, state: true },
  };
  declare items: CommandItem[];
  declare placeholder: string;
  declare query: string;

  constructor() {
    super();
    this.items = [];
    this.placeholder = "Type a command...";
    this.query = "";
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    const q = this.query.trim().toLowerCase();
    const filtered = q ? this.items.filter((i) => i.label.toLowerCase().includes(q)) : this.items;
    return html`<div class="command">
      <input
        type="search"
        class="command-input"
        placeholder=${this.placeholder}
        .value=${this.query}
        @input=${(e: Event) => { this.query = (e.target as HTMLInputElement).value; }}
      />
      <div role="listbox" class="command-list">
        ${filtered.map(
          (item) => html`<button
            type="button"
            class="command-item"
            style="width:100%;border:0;background:transparent"
            @click=${() => {
              item.onSelect?.();
              this.dispatchEvent(new CustomEvent("ns-select", { detail: { item } }));
            }}
          >${item.label}</button>`
        )}
      </div>
    </div>`;
  }
}
