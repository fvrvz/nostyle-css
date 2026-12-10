<script lang="ts">
  interface Props {
    value: number;
    max?: number;
    label: string;
  }
  let { value, max = 100, label }: Props = $props();
  const pct = $derived(Math.max(0, Math.min(100, (value / max) * 100)));
</script>

<div role="progressbar" class="progress" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
  <div class="progress-bar" style={`inline-size:${pct}%`}></div>
</div>
