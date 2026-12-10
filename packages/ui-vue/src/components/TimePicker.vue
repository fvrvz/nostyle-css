<script setup lang="ts">
import { createTimePickerController, type HourCycle } from "@nostyle/core/machines/timepicker";
import { useCoreStore } from "../services.js";

const props = defineProps<{
  label?: string;
  locale?: string;
  hourCycle?: HourCycle;
}>();

const controller = createTimePickerController({
  ...(props.locale !== undefined ? { locale: props.locale } : {}),
  ...(props.hourCycle !== undefined ? { hourCycle: props.hourCycle } : {}),
});
const state = useCoreStore(controller);

function onInput(e: Event) {
  const [hh, mm] = (e.target as HTMLInputElement).value.split(":").map(Number);
  if (!Number.isNaN(hh) && !Number.isNaN(mm)) controller.setTime(hh!, mm!);
}
</script>

<template>
  <div class="stack stack-sm">
    <label v-if="label" :for="controller.id" class="text-sm font-medium">{{ label }}</label>
    <div class="flex items-center gap-2">
      <input
        :id="controller.id"
        type="time"
        class="input"
        :value="controller.toIsoTime()"
        @input="onInput"
      />
      <span class="text-xs text-muted">{{ controller.formatDisplay() }} ({{ state.hourCycle }}h)</span>
    </div>
  </div>
</template>
