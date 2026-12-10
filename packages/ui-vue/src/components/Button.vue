<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: string;
    size?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    ariaDisabled?: boolean;
    loading?: boolean;
  }>(),
  {
    variant: "primary",
    size: "md",
    type: "button",
    disabled: false,
    ariaDisabled: false,
    loading: false,
  }
);

const emit = defineEmits<{
  click: [e: MouseEvent];
}>();

function onClick(e: MouseEvent) {
  if (props.disabled || props.ariaDisabled || props.loading) {
    e.preventDefault();
    return;
  }
  emit("click", e);
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :aria-disabled="ariaDisabled ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :class="['btn', `btn-${variant}`, size !== 'md' ? `btn-${size}` : ''].filter(Boolean).join(' ')"
    @click="onClick"
  >
    <slot />
  </button>
</template>
