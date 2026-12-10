<script setup lang="ts">
import { ref } from "vue";
import { createId } from "@nostyle/core/a11y";

const props = withDefaults(
  defineProps<{
    triggerLabel?: string;
    defaultOpen?: boolean;
  }>(),
  {
    triggerLabel: "Open popover",
    defaultOpen: false,
  }
);

const open = ref(props.defaultOpen);
const id = createId("ns-vue-pop");
</script>

<template>
  <div class="ns-popover-anchor">
    <button
      type="button"
      class="btn btn-outline"
      :aria-expanded="String(open)"
      :aria-controls="id"
      @click="open = !open"
    >
      <slot name="trigger">{{ triggerLabel }}</slot>
    </button>
    <Transition name="ns-fade">
      <div v-if="open" :id="id" class="ns-floating-popover card shadow-lg" role="region">
        <slot />
      </div>
    </Transition>
  </div>
</template>
