<script lang="ts">
  import type { HTMLTextareaAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLTextareaAttributes, "value"> {
    label?: string;
    value?: string;
  }
  let {
    label,
    value = $bindable(""),
    id = `ns-textarea-${Math.random().toString(36).slice(2, 8)}`,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div class="stack stack-sm">
  {#if label}<label for={id} class="text-sm font-medium">{label}</label>{/if}
  <textarea {...rest} {id} class={`textarea${className ? ` ${className}` : ""}`} bind:value></textarea>
</div>
