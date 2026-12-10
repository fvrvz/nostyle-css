<script lang="ts">
  interface Props {
    value?: string;
    label?: string;
    placeholder?: string;
    hint?: string;
    disabled?: boolean;
    id?: string;
  }

  let {
    value = $bindable(""),
    label,
    placeholder = "",
    hint,
    disabled = false,
    id = `ns-input-${Math.random().toString(36).slice(2, 8)}`,
  }: Props = $props();
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={id} class="text-sm font-medium">{label}</label>
  {/if}
  <input {id} class="input" bind:value {placeholder} {disabled} />
  {#if hint}
    <span class="text-xs text-muted">{hint}</span>
  {/if}
</div>
