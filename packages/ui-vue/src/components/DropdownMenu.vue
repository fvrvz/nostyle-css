<script setup lang="ts">
import { createDropdownMenuController, type MenuItem } from "@nostyle/core/machines/menu";
import { useCoreStore } from "../services.js";

const props = withDefaults(
  defineProps<{
    triggerLabel?: string;
    items: MenuItem[];
  }>(),
  {
    triggerLabel: "Menu",
  }
);

const emit = defineEmits<{
  select: [item: MenuItem];
}>();

const ctrl = createDropdownMenuController({ items: props.items });
const state = useCoreStore(ctrl);

function choose(item: MenuItem) {
  item.onSelect?.();
  emit("select", item);
  ctrl.close();
}
</script>

<template>
  <div class="ns-popover-anchor">
    <button type="button" class="btn btn-outline" :aria-expanded="String(state.open)" @click="ctrl.toggle()">
      {{ triggerLabel }}
    </button>
    <div v-if="state.open" role="menu" class="ns-floating-popover ns-menu">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        role="menuitem"
        class="ns-menu-item"
        :disabled="item.disabled"
        @click="choose(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
