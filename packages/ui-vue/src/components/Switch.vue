<script setup lang="ts">
import { computed } from "vue";
import { createSwitchController } from "@nostyle/core/machines/controls";
import { useCoreStore } from "../services.js";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    label?: string;
    disabled?: boolean;
  }>(),
  {
    modelValue: undefined,
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

const ctrl = createSwitchController({
  defaultChecked: Boolean(props.modelValue),
  disabled: props.disabled,
});
const state = useCoreStore(ctrl);
const checked = computed(() => props.modelValue ?? state.value.checked);

function onToggle() {
  if (props.disabled) return;
  ctrl.toggle();
  emit("update:modelValue", !checked.value);
}
</script>

<template>
  <div class="ns-control-row">
    <button
      v-bind="ctrl.getSwitchProps()"
      class="switch"
      :aria-checked="checked"
      :data-state="checked ? 'checked' : 'unchecked'"
      :disabled="disabled"
      @click="onToggle"
    >
      <span class="switch-thumb" />
    </button>
    <label v-if="label" :for="ctrl.id" class="text-sm cursor-pointer">{{ label }}</label>
  </div>
</template>
