<script setup lang="ts">
import { computed } from "vue";
import { createCommandController, type CommandItem } from "@nostyle/core/machines/command";
import { useCoreStore } from "../services.js";

const props = withDefaults(
  defineProps<{
    items: CommandItem[];
    placeholder?: string;
  }>(),
  {
    placeholder: "Type a command...",
  }
);

const emit = defineEmits<{
  select: [item: CommandItem];
}>();

const ctrl = createCommandController(props.items);
const state = useCoreStore(ctrl);
const filtered = computed(() => {
  void state.value.query;
  return ctrl.getFilteredItems();
});

function choose(item: CommandItem) {
  item.onSelect?.();
  emit("select", item);
}
</script>

<template>
  <div class="command">
    <input
      type="search"
      class="command-input"
      :placeholder="placeholder"
      :value="state.query"
      @input="ctrl.setQuery(($event.target as HTMLInputElement).value)"
    />
    <div role="listbox" class="command-list">
      <button
        v-for="item in filtered"
        :key="item.id"
        type="button"
        class="command-item"
        style="width: 100%; border: 0; background: transparent; text-align: start"
        @click="choose(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
