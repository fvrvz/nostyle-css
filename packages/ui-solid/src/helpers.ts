import {
  defaultIconRegistry,
  iconNodeToSvg,
  type IconRegistry,
  type LucideIconNode,
} from "@nostyle/core/icons";

export function renderSolidIconSvg(
  input: LucideIconNode | string,
  options: {
    size?: number | string;
    ariaLabel?: string;
    registry?: IconRegistry;
  } = {}
): string {
  if (Array.isArray(input)) return iconNodeToSvg(input, options);
  const entry = (options.registry ?? defaultIconRegistry).get(input);
  if (!entry) return "";
  if (entry.kind === "lucide") return iconNodeToSvg(entry.node, options);
  if (entry.kind === "svg") return entry.svg;
  return "";
}
