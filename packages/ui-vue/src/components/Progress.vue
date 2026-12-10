<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    value: number;
    max?: number;
    label: string;
  }>(),
  {
    max: 100,
  }
);

const pct = computed(() => Math.max(0, Math.min(100, (props.value / props.max) * 100)));
</script>

<template>
  <div
    role="progressbar"
    class="progress"
    :aria-label="label"
    :aria-valuenow="value"
    :aria-valuemin="0"
    :aria-valuemax="max"
  >
    <div class="progress-bar" :style="{ inlineSize: `${pct}%` }" />
  </div>
</template>
