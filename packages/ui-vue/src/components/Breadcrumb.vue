<script setup lang="ts">
export interface VueBreadcrumbItem {
  label: string;
  href?: string;
}

defineProps<{
  items: VueBreadcrumbItem[];
}>();
</script>

<template>
  <nav aria-label="Breadcrumb" class="breadcrumb">
    <ol style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; list-style: none; margin: 0; padding: 0">
      <li v-for="(item, idx) in items" :key="`${item.label}-${idx}`" class="ns-control-row">
        <a v-if="item.href && idx < items.length - 1" :href="item.href">{{ item.label }}</a>
        <span v-else :aria-current="idx === items.length - 1 ? 'page' : undefined">{{ item.label }}</span>
        <span v-if="idx < items.length - 1" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>
