<script lang="ts">
  interface Props {
    label?: string;
    value?: string;
    placeholder?: string;
  }
  let { label, value = $bindable(""), placeholder = "" }: Props = $props();
</script>

<div class="stack stack-sm">
  {#if label}<label class="text-sm font-medium">{label}</label>{/if}
  <textarea class="textarea" bind:value {placeholder}></textarea>
</div>
