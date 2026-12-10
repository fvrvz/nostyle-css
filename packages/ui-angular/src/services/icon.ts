import { Service } from "@angular/core";
import {
  createIconRegistry,
  iconNodeToSvg,
  type IconInput,
  type IconRegistry,
  type LucideIconNode,
} from "@nostyle/core/icons";

@Service({ autoProvided: true })
export class IconService {
  readonly registry: IconRegistry;

  constructor(initial?: Record<string, IconInput>) {
    this.registry = createIconRegistry(initial);
  }

  register(name: string, icon: IconInput): void {
    this.registry.register(name, icon);
  }

  toSvg(
    nameOrNode: string | LucideIconNode,
    options?: { size?: number | string; ariaLabel?: string }
  ): string {
    if (Array.isArray(nameOrNode)) {
      return iconNodeToSvg(nameOrNode, options);
    }
    const entry = this.registry.get(nameOrNode);
    if (!entry) return "";
    if (entry.kind === "lucide") return iconNodeToSvg(entry.node, options);
    if (entry.kind === "svg") return entry.svg;
    return "";
  }
}
