<script lang="ts">
  import type { SelectOption } from "@nostyle/core/machines/select";

  interface Props {
    value?: string;
    label?: string;
    options: SelectOption[];
    disabled?: boolean;
  }

  let { value = $bindable(""), label, options = [], disabled = false }: Props = $props();
  const id = `ns-select-${Math.random().toString(36).slice(2, 8)}`;
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={id} class="text-sm font-medium">{label}</label>
  {/if}
  <select {id} class="select" bind:value {disabled}>
    {#each options as opt (opt.value)}
      <option value={opt.value} disabled={opt.disabled}>{opt.label}</option>
    {/each}
  </select>
</div>
