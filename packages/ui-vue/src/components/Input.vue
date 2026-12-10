<script setup lang="ts">
import { computed } from "vue";
import { createId } from "@nostyle/core/a11y";

const props = withDefaults(
  defineProps<{
    id?: string;
    label: string;
    modelValue?: string;
    hint?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    type?: string;
  }>(),
  {
    modelValue: "",
    required: false,
    disabled: false,
    type: "text",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const inputId = props.id ?? createId("ns-vue-input");
const hintId = `${inputId}-hint`;
const errorId = `${inputId}-error`;
const describedBy = computed(
  () => [props.hint ? hintId : "", props.error ? errorId : ""].filter(Boolean).join(" ") || undefined
);
</script>

<template>
  <div class="stack stack-sm">
    <label :for="inputId" class="font-medium text-sm">
      {{ label }}<span v-if="required" aria-hidden="true"> *</span>
    </label>
    <span v-if="hint" :id="hintId" class="text-sm text-muted">{{ hint }}</span>
    <input
      :id="inputId"
      :type="type"
      class="input"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <span v-if="error" :id="errorId" role="status" class="text-sm text-danger">{{ error }}</span>
  </div>
</template>
