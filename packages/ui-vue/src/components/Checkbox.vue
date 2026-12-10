<script setup lang="ts">
import { computed } from "vue";
import { Check } from "lucide";
import { createCheckboxController } from "@nostyle/core/machines/controls";
import { useCoreStore } from "../services.js";
import Icon from "./Icon.vue";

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

const ctrl = createCheckboxController({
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
      v-bind="ctrl.getCheckboxProps()"
      type="button"
      class="checkbox"
      :aria-checked="checked"
      :data-state="checked ? 'checked' : 'unchecked'"
      :disabled="disabled"
      @click="onToggle"
    >
      <Icon v-if="checked" :icon="Check" :size="13" :stroke-width="3" />
    </button>
    <label v-if="label" :for="ctrl.id" class="text-sm cursor-pointer">{{ label }}</label>
  </div>
</template>
