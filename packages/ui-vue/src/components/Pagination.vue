<script setup lang="ts">
import { computed } from "vue";
import { ChevronLeft, ChevronRight } from "lucide";
import { getPaginationRange } from "@nostyle/core/machines/pagination";
import Icon from "./Icon.vue";

const props = defineProps<{
  page: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  "update:page": [page: number];
}>();

const tokens = computed(() => getPaginationRange({ page: props.page, totalPages: props.totalPages }));
</script>

<template>
  <nav aria-label="Pagination" class="pagination">
    <button
      type="button"
      class="page-item"
      :disabled="page <= 1"
      aria-label="Previous page"
      @click="emit('update:page', Math.max(1, page - 1))"
    >
      <Icon :icon="ChevronLeft" :size="16" />
    </button>
    <template v-for="(t, i) in tokens" :key="i">
      <span v-if="t === 'ellipsis'" class="px-2 text-muted" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="page-item"
        :aria-current="t === page ? 'page' : undefined"
        :aria-label="`Page ${t}`"
        @click="emit('update:page', t)"
      >
        {{ t }}
      </button>
    </template>
    <button
      type="button"
      class="page-item"
      :disabled="page >= totalPages"
      aria-label="Next page"
      @click="emit('update:page', Math.min(totalPages, page + 1))"
    >
      <Icon :icon="ChevronRight" :size="16" />
    </button>
  </nav>
</template>
