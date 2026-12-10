<script lang="ts">
  interface Props {
    checked?: boolean;
    label?: string;
    disabled?: boolean;
  }

  let { checked = $bindable(false), label, disabled = false }: Props = $props();
</script>

<label class="inline-flex items-center gap-2.5 cursor-pointer">
  <button
    type="button"
    role="switch"
    class="switch"
    aria-checked={checked}
    {disabled}
    onclick={() => {
      if (!disabled) checked = !checked;
    }}
  >
    <span class="switch-thumb"></span>
  </button>
  {#if label}
    <span class="text-sm">{label}</span>
  {/if}
</label>
