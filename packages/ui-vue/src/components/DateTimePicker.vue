<script setup lang="ts">
import { createDateTimePickerController } from "@nostyle/core/machines/datetimepicker";
import type { HourCycle } from "@nostyle/core/machines/timepicker";
import { useCoreStore } from "../services.js";

const props = defineProps<{
  label?: string;
  locale?: string;
  hourCycle?: HourCycle;
}>();

const controller = createDateTimePickerController({
  ...(props.locale !== undefined ? { locale: props.locale } : {}),
  ...(props.hourCycle !== undefined ? { hourCycle: props.hourCycle } : {}),
});
const state = useCoreStore(controller);

function onInput(e: Event) {
  const [d, t] = (e.target as HTMLInputElement).value.split("T");
  if (d) controller.date.selectDate(d);
  if (t) {
    const [hh, mm] = t.split(":").map(Number);
    if (!Number.isNaN(hh) && !Number.isNaN(mm)) controller.time.setTime(hh!, mm!);
  }
}
</script>

<template>
  <div class="stack stack-sm">
    <label v-if="label" :for="controller.id" class="text-sm font-medium">{{ label }}</label>
    <input
      :id="controller.id"
      type="datetime-local"
      class="input"
      :value="controller.toIsoDateTime() ?? ''"
      @input="onInput"
    />
    <span class="text-xs text-muted" :data-iso="state.isoDate ?? ''">{{ controller.formatDisplay() }}</span>
  </div>
</template>
