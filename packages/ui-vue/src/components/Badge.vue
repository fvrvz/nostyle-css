<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "primary" | "success" | "warning" | "danger" | "neutral";
  }>(),
  {
    variant: "primary",
  }
);
</script>

<template>
  <span :class="`badge badge-${variant}`">
    <slot />
  </span>
</template>
