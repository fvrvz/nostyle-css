<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { X } from "lucide";
import { createId } from "@nostyle/core/a11y";
import {
  bindDialogLightDismiss,
  closeTopLayerDialog,
  type DialogCloseBehavior,
} from "@nostyle/core/machines/dialog";
import Button from "./Button.vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    open: boolean;
    title: string;
    closedBy?: DialogCloseBehavior;
  }>(),
  {
    closedBy: "any",
  }
);

const emit = defineEmits<{
  "update:open": [value: boolean];
}>();

const dialogRef = ref<HTMLDialogElement | null>(null);
const titleId = createId("ns-vue-dialog-title");
let unbind = () => {};

watch(
  () => props.open,
  (isOpen) => {
    const el = dialogRef.value;
    if (!el) return;
    if (isOpen && !el.open) {
      el.removeAttribute("data-closing");
      if (typeof el.showModal === "function") el.showModal();
      else el.setAttribute("open", "");
    } else if (!isOpen && el.open) {
      void closeTopLayerDialog(el);
    }
  }
);

onMounted(() => {
  const el = dialogRef.value;
  if (!el) return;
  if (props.closedBy === "any") {
    unbind = bindDialogLightDismiss(el, () => {
      void closeTopLayerDialog(el, undefined, () => emit("update:open", false));
    });
  }
});

onUnmounted(() => unbind());

function onCancel(e: Event) {
  e.preventDefault();
  if (props.closedBy === "none") return;
  if (dialogRef.value) {
    void closeTopLayerDialog(dialogRef.value, undefined, () => emit("update:open", false));
  }
}
</script>

<template>
  <dialog
    ref="dialogRef"
    class="ns-dialog"
    :aria-labelledby="titleId"
    :closedby="closedBy"
    @cancel="onCancel"
  >
    <div class="ns-dialog-header">
      <h1 :id="titleId" class="text-lg font-semibold m-0">{{ title }}</h1>
      <Button variant="ghost" size="icon" aria-label="Close dialog" @click="emit('update:open', false)">
        <Icon :icon="X" :size="18" />
      </Button>
    </div>
    <slot />
  </dialog>
</template>
