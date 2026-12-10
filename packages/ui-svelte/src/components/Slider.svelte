<script lang="ts">
  interface Props {
    value?: number;
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    disabled?: boolean;
  }

  let {
    value = $bindable(50),
    min = 0,
    max = 100,
    step = 1,
    label,
    disabled = false,
  }: Props = $props();

  const id = `ns-slider-${Math.random().toString(36).slice(2, 8)}`;
</script>

<div class="stack stack-sm">
  {#if label}
    <div class="flex items-center justify-between text-sm">
      <label for={id} class="font-medium">{label}</label>
      <span class="text-muted tabular-nums">{value}</span>
    </div>
  {/if}
  <input
    {id}
    type="range"
    class="ns-slider-input w-full"
    bind:value
    {min}
    {max}
    {step}
    {disabled}
  />
</div>
