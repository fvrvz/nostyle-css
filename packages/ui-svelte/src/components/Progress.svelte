<script lang="ts">
  interface Props {
    value: number;
    max?: number;
    label: string;
  }
  let { value, max = 100, label }: Props = $props();
</script>

<progress class="progress" aria-label={label} max={max} value={value}></progress>
