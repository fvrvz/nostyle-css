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
  }>(),
  {
    modelValue: "",
    required: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const inputId = props.id ?? createId("ns-vue-textarea");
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
    <textarea
      :id="inputId"
      class="textarea"
      :value="modelValue"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <span v-if="error" :id="errorId" role="status" class="text-sm text-danger">{{ error }}</span>
  </div>
</template>
