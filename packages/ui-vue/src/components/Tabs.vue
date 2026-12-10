<script setup lang="ts">
import { computed } from "vue";
import { createTabsController, type TabItem } from "@nostyle/core/machines/tabs";
import { useCoreStore } from "../services.js";

export type VueTabItem = TabItem & { label: string; content?: string };

const props = defineProps<{
  ariaLabel: string;
  items: VueTabItem[];
  modelValue?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const ctrl = createTabsController({
  items: props.items,
  ...(props.modelValue !== undefined ? { defaultValue: props.modelValue } : {}),
});
const state = useCoreStore(ctrl);
const active = computed(() => props.modelValue ?? state.value.value);

function selectTab(val: string) {
  ctrl.select(val);
  emit("update:modelValue", val);
}

function onKeyDown(e: KeyboardEvent) {
  const next = ctrl.handleKeyDown(e.key, active.value);
  if (next) emit("update:modelValue", next);
}
</script>

<template>
  <div class="stack">
    <div v-bind="ctrl.getTabListProps()" :aria-label="ariaLabel" class="tab-list">
      <button
        v-for="item in items"
        :key="item.value"
        v-bind="ctrl.getTabProps(item.value, item.disabled)"
        type="button"
        class="tab"
        :aria-selected="active === item.value"
        :data-state="active === item.value ? 'active' : 'inactive'"
        :tabindex="active === item.value ? 0 : -1"
        @click="selectTab(item.value)"
        @keydown="onKeyDown"
      >
        {{ item.label }}
      </button>
    </div>
    <div
      v-for="item in items"
      :key="item.value"
      v-bind="ctrl.getPanelProps(item.value)"
      :hidden="active !== item.value"
      :tabindex="active === item.value ? 0 : undefined"
    >
      {{ item.content }}
    </div>
  </div>
</template>
