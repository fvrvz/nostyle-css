<script setup lang="ts">
import { computed } from "vue";
import { defaultIconRegistry, type IconRegistry, type LucideIconNode } from "@nostyle/core/icons";

const props = withDefaults(
  defineProps<{
    name?: string;
    icon?: LucideIconNode;
    registry?: IconRegistry;
    size?: number | string;
    strokeWidth?: number;
    ariaLabel?: string;
  }>(),
  {
    registry: () => defaultIconRegistry,
    size: 18,
    strokeWidth: 2,
  }
);

const resolved = computed(() => {
  if (props.icon) return { kind: "lucide" as const, node: props.icon };
  if (!props.name) return null;
  const entry = props.registry.get(props.name);
  if (!entry || entry.kind === "component") return null;
  return entry;
});
</script>

<template>
  <span
    v-if="resolved?.kind === 'svg'"
    v-html="resolved.svg"
    :role="ariaLabel ? 'img' : undefined"
    :aria-label="ariaLabel"
    :aria-hidden="ariaLabel ? undefined : 'true'"
  />
  <svg
    v-else-if="resolved?.kind === 'lucide'"
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="ariaLabel ? 'img' : undefined"
    :aria-label="ariaLabel"
    :aria-hidden="ariaLabel ? undefined : 'true'"
  >
    <component v-for="([tag, attrs], idx) in resolved.node" :is="tag" :key="idx" v-bind="attrs" />
  </svg>
</template>
