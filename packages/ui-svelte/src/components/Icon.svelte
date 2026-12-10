<script lang="ts">
  import { defaultIconRegistry, iconNodeToSvg, type IconRegistry, type LucideIconNode } from "@nostyle/core/icons";

  interface Props {
    name?: string;
    icon?: LucideIconNode;
    registry?: IconRegistry;
    size?: number | string;
    ariaLabel?: string;
  }

  let { name, icon, registry = defaultIconRegistry, size = 18, ariaLabel }: Props = $props();

  const svg = $derived.by(() => {
    const opts = { size, ...(ariaLabel !== undefined ? { ariaLabel } : {}) };
    if (icon) return iconNodeToSvg(icon, opts);
    if (!name) return "";
    const entry = registry.get(name);
    if (!entry) return "";
    return entry.kind === "lucide" ? iconNodeToSvg(entry.node, opts) : entry.svg;
  });
</script>

<span class="inline-flex items-center justify-center">{@html svg}</span>
