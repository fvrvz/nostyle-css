<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "info" | "success" | "warning" | "danger";
    title?: string;
  }>(),
  {
    variant: "info",
    title: "",
  }
);
</script>

<template>
  <div class="alert" :data-variant="variant" :role="variant === 'danger' ? 'alert' : 'status'">
    <slot name="icon" />
    <div class="ns-alert-body">
      <slot name="header">
        <div v-if="title" class="font-semibold text-sm">{{ title }}</div>
      </slot>
      <slot />
      <div v-if="$slots.actions" class="ns-alert-actions">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>
