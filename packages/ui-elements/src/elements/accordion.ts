import { LitElement, html } from "lit";

export interface ElementAccordionItem {
  value: string;
  title: string;
  content: string;
  open?: boolean;
}

export class NsAccordionElement extends LitElement {
  static override properties = {
    items: { type: Array },
  };
  declare items: ElementAccordionItem[];

  constructor() {
    super();
    this.items = [];
  }

  override createRenderRoot() {
    return this;
  }

  override render() {
    return html`<div class="ns-accordion">
      ${this.items.map(
        (item) => html`<details class="ns-accordion-item" ?open=${Boolean(item.open)}>
          <summary class="ns-accordion-trigger">${item.title}</summary>
          <div class="ns-accordion-panel">${item.content}</div>
        </details>`
      )}
    </div>`;
  }
}
