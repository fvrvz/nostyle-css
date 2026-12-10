<script setup lang="ts">
import { computed } from "vue";
import { createRadioGroupController } from "@nostyle/core/machines/controls";
import { useCoreStore } from "../services.js";

export interface VueRadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

const props = defineProps<{
  legend: string;
  options: VueRadioOption[];
  modelValue?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const ctrl = createRadioGroupController({
  ...(props.modelValue !== undefined ? { defaultValue: props.modelValue } : {}),
});
const state = useCoreStore(ctrl);
const current = computed(() => props.modelValue ?? state.value.value);

function onSelect(opt: VueRadioOption) {
  if (opt.disabled) return;
  ctrl.select(opt.value);
  emit("update:modelValue", opt.value);
}
</script>

<template>
  <fieldset v-bind="ctrl.getGroupProps()" class="stack stack-sm" style="border: 0; padding: 0; margin: 0">
    <legend class="font-medium text-sm mb-2">{{ legend }}</legend>
    <div v-for="opt in options" :key="opt.value" class="ns-control-row">
      <button
        v-bind="ctrl.getItemProps(opt.value, opt.disabled)"
        :id="`${ctrl.id}-${opt.value}`"
        type="button"
        class="radio"
        :aria-checked="current === opt.value"
        :data-state="current === opt.value ? 'checked' : 'unchecked'"
        @click="onSelect(opt)"
      >
        <span
          v-if="current === opt.value"
          style="width: 0.5rem; height: 0.5rem; border-radius: 9999px; background: currentColor"
        />
      </button>
      <label :for="`${ctrl.id}-${opt.value}`" class="text-sm cursor-pointer">{{ opt.label }}</label>
    </div>
  </fieldset>
</template>
