<script setup lang="ts">
import { computed } from "vue";
import { Check, ChevronDown } from "lucide";
import { createSelectController, type SelectOption } from "@nostyle/core/machines/select";
import { useCoreStore } from "../services.js";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    options: SelectOption[];
    modelValue?: string;
    placeholder?: string;
    disabled?: boolean;
  }>(),
  {
    placeholder: "Select an option",
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const ctrl = createSelectController({
  options: props.options,
  ...(props.modelValue !== undefined ? { defaultValue: props.modelValue } : {}),
});
const state = useCoreStore(ctrl);
const currentVal = computed(() => props.modelValue ?? state.value.value);
const selected = computed(() => props.options.find((o) => o.value === currentVal.value));
const triggerProps = ctrl.getTriggerProps();

function choose(value: string) {
  ctrl.select(value);
  emit("update:modelValue", value);
}
</script>

<template>
  <div class="stack stack-sm relative">
    <label v-if="label" :for="triggerProps.id" class="font-medium text-sm">{{ label }}</label>
    <button
      v-bind="triggerProps"
      type="button"
      class="select-trigger"
      :disabled="disabled"
      @click="!disabled && ctrl.toggle()"
    >
      <span>{{ selected ? selected.label : placeholder }}</span>
      <Icon :icon="ChevronDown" :size="16" />
    </button>
    <div v-if="state.open" v-bind="ctrl.getListboxProps()" class="select-content">
      <div
        v-for="(opt, idx) in options"
        :key="opt.value"
        v-bind="ctrl.getOptionProps(opt, idx)"
        :aria-selected="currentVal === opt.value"
        class="select-item"
        @click="choose(opt.value)"
      >
        <span>{{ opt.label }}</span>
        <Icon v-if="currentVal === opt.value" :icon="Check" :size="15" />
      </div>
    </div>
  </div>
</template>
