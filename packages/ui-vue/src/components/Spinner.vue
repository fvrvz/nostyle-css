<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg";
    variant?: "ring" | "dots" | "bars";
    color?: "current" | "primary" | "muted" | "success" | "warning" | "danger";
    label?: string;
  }>(),
  {
    size: "md",
    variant: "ring",
    color: "current",
    label: "Loading",
  }
);
</script>

<template>
  <span role="status" :aria-label="label" :class="`ns-spinner ns-spinner-${size} ns-spinner-${color}`">
    <span v-if="variant === 'ring'" class="ns-spinner-ring" aria-hidden="true" />
    <span v-else-if="variant === 'dots'" class="ns-spinner-dots" aria-hidden="true">
      <span /><span /><span />
    </span>
    <span v-else class="ns-spinner-bars" aria-hidden="true">
      <span /><span /><span />
    </span>
  </span>
</template>
