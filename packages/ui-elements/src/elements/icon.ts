import { LitElement, html } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import {
  defaultIconRegistry,
  iconNodeToSvg,
  type LucideIconNode,
} from "@nostyle/core/icons";

/**
 * <ns-icon> — Renders a Lucide IconNode or registered SVG from @nostyle/core/icons.
 */
export class NsIconElement extends LitElement {
  static override properties = {
    name: { type: String },
    icon: { attribute: false },
    size: { type: Number },
    label: { type: String },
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
      ...(this.label ? { ariaLabel: this.label } : {}),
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
