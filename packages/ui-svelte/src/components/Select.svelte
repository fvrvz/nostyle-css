<script lang="ts">
  import type { SelectOption } from "@nostyle/core/machines/select";
  import type { HTMLSelectAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLSelectAttributes, "value"> {
    value?: string;
    label?: string;
    options: SelectOption[];
  }

  let {
    value = $bindable(""),
    label,
    options = [],
    id = `ns-select-${Math.random().toString(36).slice(2, 8)}`,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={id} class="text-sm font-medium">{label}</label>
  {/if}
  <select {...rest} {id} class={`select${className ? ` ${className}` : ""}`} bind:value>
    {#each options as opt (opt.value)}
      <option value={opt.value} disabled={opt.disabled}>{opt.label}</option>
    {/each}
  </select>
</div>
