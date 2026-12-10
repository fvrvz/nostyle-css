<script lang="ts">
  interface Props {
    checked?: boolean;
    label?: string;
    disabled?: boolean;
  }
  let { checked = $bindable(false), label, disabled = false }: Props = $props();
</script>

<div class="ns-control-row">
  <button
    type="button"
    role="checkbox"
    class="checkbox"
    aria-checked={checked}
    data-state={checked ? "checked" : "unchecked"}
    {disabled}
    onclick={() => { if (!disabled) checked = !checked; }}
  >
    {#if checked}<span>✓</span>{/if}
  </button>
  {#if label}<span class="text-sm">{label}</span>{/if}
</div>
