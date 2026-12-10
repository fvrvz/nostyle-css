<script setup lang="ts">
defineProps<{
  src?: string;
  alt: string;
  fallback: string;
}>();
</script>

<template>
  <span class="avatar">
    <img v-if="src" :src="src" :alt="alt" />
    <span v-else :aria-label="alt">{{ fallback }}</span>
  </span>
</template>
