<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLInputAttributes, "value"> {
    value?: string;
    label?: string;
    hint?: string;
  }

  let {
    value = $bindable(""),
    label,
    hint,
    id = `ns-input-${Math.random().toString(36).slice(2, 8)}`,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={id} class="text-sm font-medium">{label}</label>
  {/if}
  <input {...rest} {id} class={`input${className ? ` ${className}` : ""}`} bind:value />
  {#if hint}
    <span class="text-xs text-muted">{hint}</span>
  {/if}
</div>
