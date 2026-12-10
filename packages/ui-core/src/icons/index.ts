import type { IconNode } from "lucide";

export type LucideIconNode = IconNode;

export interface CustomSvgIcon {
  kind: "svg";
  svg: string;
  viewBox?: string;
}

export interface LucideRegisteredIcon {
  kind: "lucide";
  node: LucideIconNode;
}

export interface CustomComponentIcon<TComponent = unknown> {
  kind: "component";
  component: TComponent;
}

export type IconEntry<TComponent = unknown> =
  | LucideRegisteredIcon
  | CustomSvgIcon
  | CustomComponentIcon<TComponent>;

export type IconInput<TComponent = unknown> =
  | LucideIconNode
  | string
  | IconEntry<TComponent>;

export interface IconRegistry<TComponent = unknown> {
  register: (name: string, icon: IconInput<TComponent>) => void;
  registerMany: (icons: Record<string, IconInput<TComponent>>) => void;
  get: (name: string) => IconEntry<TComponent> | undefined;
  has: (name: string) => boolean;
  remove: (name: string) => boolean;
  clear: () => void;
  list: () => string[];
}

function normalizeIconInput<TComponent>(
  input: IconInput<TComponent>
): IconEntry<TComponent> {
  if (typeof input === "string") {
    return { kind: "svg", svg: input };
  }
  if (Array.isArray(input)) {
    return { kind: "lucide", node: input };
  }
  return input;
}

/**
 * Creates an isolated icon registry supporting Lucide icon nodes, raw SVG strings,
 * and framework component overrides.
 */
export function createIconRegistry<TComponent = unknown>(
  initial?: Record<string, IconInput<TComponent>>
): IconRegistry<TComponent> {
  const map = new Map<string, IconEntry<TComponent>>();

  const register = (name: string, icon: IconInput<TComponent>): void => {
    map.set(name, normalizeIconInput(icon));
  };

  const registerMany = (
    icons: Record<string, IconInput<TComponent>>
  ): void => {
    for (const [name, icon] of Object.entries(icons)) {
      register(name, icon);
    }
  };

  if (initial) {
    registerMany(initial);
  }

  return {
    register,
    registerMany,
    get: (name) => map.get(name),
    has: (name) => map.has(name),
    remove: (name) => map.delete(name),
    clear: () => map.clear(),
    list: () => Array.from(map.keys())
  };
}

/** Default global icon registry shared across UIKit adapters when no custom registry is supplied. */
export const defaultIconRegistry: IconRegistry = createIconRegistry();

export const registerIcon = defaultIconRegistry.register;
export const registerIcons = defaultIconRegistry.registerMany;
export const getIcon = defaultIconRegistry.get;
export const hasIcon = defaultIconRegistry.has;
export const clearIcons = defaultIconRegistry.clear;

/**
 * Injects any external icon pack (Lucide, Tabler, Heroicons SVG strings, or framework components)
 * into a target registry with an optional namespace prefix (e.g. "tabler:home").
 */
export function registerIconPack<TComponent = unknown, TSource = IconInput<TComponent>>(
  pack: Record<string, TSource>,
  options?: {
    registry?: IconRegistry<TComponent>;
    prefix?: string;
    transform?: (icon: TSource, name: string) => IconInput<TComponent>;
  }
): IconRegistry<TComponent> {
  const target = (options?.registry ?? defaultIconRegistry) as IconRegistry<TComponent>;
  const prefix = options?.prefix ? `${options.prefix}:` : "";
  for (const [name, raw] of Object.entries(pack)) {
    const entry = options?.transform
      ? options.transform(raw, name)
      : (raw as unknown as IconInput<TComponent>);
    target.register(`${prefix}${name}`, entry);
  }
  return target;
}

function escapeAttr(value: string | number): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * Serializes a Lucide IconNode into an accessible inline SVG string for SSR or vanilla adapters.
 */
export function iconNodeToSvg(
  node: LucideIconNode,
  options: {
    size?: number | string;
    strokeWidth?: number;
    className?: string;
    ariaLabel?: string;
  } = {}
): string {
  const size = options.size ?? 18;
  const strokeWidth = options.strokeWidth ?? 2;
  const classAttr = options.className
    ? ` class="${escapeAttr(options.className)}"`
    : "";
  const a11yAttr = options.ariaLabel
    ? ` role="img" aria-label="${escapeAttr(options.ariaLabel)}"`
    : ` aria-hidden="true"`;

  const children = node
    .map(([tag, attrs]) => {
      const attrStr = Object.entries(attrs)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `${k}="${escapeAttr(v as string | number)}"`)
        .join(" ");
      return `<${tag} ${attrStr}/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${escapeAttr(size)}" height="${escapeAttr(size)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${escapeAttr(strokeWidth)}" stroke-linecap="round" stroke-linejoin="round"${classAttr}${a11yAttr}>${children}</svg>`;
}
