<script setup lang="ts">
import { X } from "lucide";
import type { DrawerSide } from "@nostyle/core/machines/drawer";
import Icon from "./Icon.vue";

withDefaults(
  defineProps<{
    open: boolean;
    side?: DrawerSide;
    title?: string;
  }>(),
  {
    side: "right",
    title: "",
  }
);

const emit = defineEmits<{
  "update:open": [value: boolean];
}>();
</script>

<template>
  <Teleport to="body">
    <Transition name="ns-fade">
      <div
        v-if="open"
        class="ns-drawer-backdrop"
        @click="if ($event.target === $event.currentTarget) emit('update:open', false);"
      >
        <Transition :name="`ns-slide-${side}`" appear>
          <aside :class="`ns-drawer-panel ns-drawer-${side}`" role="dialog" aria-modal="true">
            <header class="ns-drawer-header">
              <slot name="header">
                <h3 class="m-0 text-base font-semibold">{{ title }}</h3>
              </slot>
              <button
                type="button"
                class="ns-icon-btn"
                aria-label="Close drawer"
                @click="emit('update:open', false)"
              >
                <Icon :icon="X" :size="16" />
              </button>
            </header>
            <div class="ns-drawer-body">
              <slot />
            </div>
            <footer v-if="$slots.footer" class="ns-drawer-footer">
              <slot name="footer" />
            </footer>
          </aside>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
