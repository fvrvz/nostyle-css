import {
  inject,
  InjectionToken,
  Service,
  type Provider,
} from "@angular/core";
import {
  createIconRegistry,
  iconNodeToSvg,
  type IconInput,
  type IconRegistry,
  type LucideIconNode,
} from "@nostyle/core/icons";

const iconServiceInitialIcons = new InjectionToken<
  Record<string, IconInput> | undefined
>("NoStyle IconService initial icons");

@Service()
export class IconService {
  readonly registry: IconRegistry = createIconRegistry(
    inject(iconServiceInitialIcons, { optional: true }) ?? undefined
  );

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

export function provideIconService(
  initial?: Record<string, IconInput>
): Provider[] {
  return [
    IconService,
    { provide: iconServiceInitialIcons, useValue: initial },
  ];
}
