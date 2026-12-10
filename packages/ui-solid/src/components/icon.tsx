import { createMemo, type JSX } from "solid-js";
import {
  defaultIconRegistry,
  iconNodeToSvg,
  type IconRegistry,
  type LucideIconNode,
} from "@nostyle/core/icons";

export interface SolidIconProps {
  name?: string;
  icon?: LucideIconNode;
  registry?: IconRegistry;
  size?: number | string;
  ariaLabel?: string;
}

export function Icon(props: SolidIconProps): JSX.Element {
  const svg = createMemo(() => {
    const reg = props.registry ?? defaultIconRegistry;
    const opts = {
      ...(props.size !== undefined ? { size: props.size } : {}),
      ...(props.ariaLabel !== undefined ? { ariaLabel: props.ariaLabel } : {}),
    };
    if (props.icon) return iconNodeToSvg(props.icon, opts);
    if (!props.name) return "";
    const entry = reg.get(props.name);
    if (!entry) return "";
    if (entry.kind === "lucide") return iconNodeToSvg(entry.node, opts);
    if (entry.kind === "svg") return entry.svg;
    return "";
  });

  return <span class="inline-flex items-center justify-center" innerHTML={svg()} />;
}
