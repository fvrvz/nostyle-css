import { ChangeDetectionStrategy, Component, computed, inject, input, type InputSignal } from "@angular/core";
import { defaultIconRegistry, iconNodeToSvg, type LucideIconNode } from "@nostyle/core/icons";
import { IconService } from "../services/icon.js";

@Component({
  selector: "ns-icon",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="inline-flex items-center justify-center" [innerHTML]="svg()"></span>`,
})
export class Icon {
  private readonly iconService = inject(IconService, { optional: true });
  readonly name: InputSignal<string | undefined> = input<string>();
  readonly icon: InputSignal<LucideIconNode | undefined> = input<LucideIconNode>();
  readonly size: InputSignal<number | string> = input<number | string>(18);
  readonly ariaLabel: InputSignal<string | undefined> = input<string>();

  readonly svg = computed(() => {
    const node = this.icon();
    const label = this.ariaLabel();
    const opts: { size?: number | string; ariaLabel?: string } =
      label !== undefined ? { size: this.size(), ariaLabel: label } : { size: this.size() };
    if (node) return iconNodeToSvg(node, opts);
    const n = this.name();
    if (!n) return "";
    if (this.iconService) return this.iconService.toSvg(n, opts);
    const entry = defaultIconRegistry.get(n);
    if (!entry) return "";
    if (entry.kind === "lucide") return iconNodeToSvg(entry.node, opts);
    if (entry.kind === "svg") return entry.svg;
    return "";
  });
}
