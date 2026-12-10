<script setup lang="ts">
import { createDatePickerController, type DatePickerOptions } from "@nostyle/core/machines/datepicker";
import { useCoreStore } from "../services.js";

const props = defineProps<{
  label?: string;
  locale?: string;
  format?: DatePickerOptions["format"];
  defaultValue?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const controller = createDatePickerController({
  ...(props.locale !== undefined ? { locale: props.locale } : {}),
  ...(props.format !== undefined ? { format: props.format } : {}),
  ...(props.defaultValue !== undefined ? { defaultValue: props.defaultValue } : {}),
});
const state = useCoreStore(controller);

function onInput(e: Event) {
  const val = (e.target as HTMLInputElement).value;
  if (val) {
    controller.selectDate(val);
    emit("update:modelValue", val);
  }
}
</script>

<template>
  <div class="stack stack-sm">
    <label v-if="label" :for="controller.id" class="text-sm font-medium">{{ label }}</label>
    <input
      :id="controller.id"
      type="date"
      class="input"
      :value="state.selectedIso ?? ''"
      @input="onInput"
    />
    <span v-if="state.selectedIso" class="text-xs text-muted">{{ controller.formatDisplay() }}</span>
  </div>
</template>
