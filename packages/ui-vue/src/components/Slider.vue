<script setup lang="ts">
import { createSliderController } from "@nostyle/core/machines/slider";
import { useCoreStore } from "../services.js";

const props = withDefaults(
  defineProps<{
    modelValue?: number;
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    disabled?: boolean;
  }>(),
  {
    modelValue: 50,
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: number];
}>();

const controller = createSliderController({
  defaultValue: props.modelValue,
  min: props.min,
  max: props.max,
  step: props.step,
  disabled: props.disabled,
});
useCoreStore(controller);

function onInput(e: Event) {
  const next = Number((e.target as HTMLInputElement).value);
  controller.setValue(next);
  emit("update:modelValue", next);
}
</script>

<template>
  <div class="stack stack-sm">
    <div v-if="label" class="flex justify-between text-sm">
      <label :for="controller.id" class="font-medium">{{ label }}</label>
      <span class="text-muted tabular-nums">{{ modelValue }}</span>
    </div>
    <input
      :id="controller.id"
      type="range"
      class="ns-slider-input w-full"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      :disabled="disabled"
      @input="onInput"
    />
  </div>
</template>
