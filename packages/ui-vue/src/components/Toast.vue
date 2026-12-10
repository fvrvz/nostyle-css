<script setup lang="ts">
import { X } from "lucide";
import Icon from "./Icon.vue";

withDefaults(
  defineProps<{
    open?: boolean;
    variant?: "info" | "success" | "warning" | "danger";
    title: string;
    description?: string;
  }>(),
  {
    open: true,
    variant: "info",
  }
);

const emit = defineEmits<{
  dismiss: [];
}>();
</script>

<template>
  <Transition name="ns-fade">
    <div v-if="open" class="ns-toast-item" :data-variant="variant" role="status">
      <div class="ns-toast-body">
        <div class="text-sm font-semibold">{{ title }}</div>
        <div v-if="description" class="text-xs text-muted">{{ description }}</div>
        <slot />
      </div>
      <button type="button" class="ns-icon-btn" aria-label="Dismiss notification" @click="emit('dismiss')">
        <Icon :icon="X" :size="14" />
      </button>
    </div>
  </Transition>
</template>
