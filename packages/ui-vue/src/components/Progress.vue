<script setup lang="ts">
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

</script>

<template>
  <progress
    class="progress"
    :aria-label="label"
    :max="max"
    :value="value"
  />
</template>
