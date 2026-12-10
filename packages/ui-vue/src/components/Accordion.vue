<script setup lang="ts">
import { ChevronDown } from "lucide";
import Icon from "./Icon.vue";

export interface VueAccordionItem {
  value: string;
  title: string;
  content: string;
  open?: boolean;
}

defineProps<{
  items: VueAccordionItem[];
}>();
</script>

<template>
  <div class="ns-accordion">
    <details v-for="item in items" :key="item.value" class="ns-accordion-item" :open="item.open">
      <summary class="ns-accordion-trigger">
        <span>{{ item.title }}</span>
        <Icon :icon="ChevronDown" :size="16" class="ns-accordion-chevron" />
      </summary>
      <div class="ns-accordion-panel">{{ item.content }}</div>
    </details>
  </div>
</template>
