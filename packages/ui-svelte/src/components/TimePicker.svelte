<script lang="ts">
  import { createTimePickerController } from "@nostyle/core/machines/timepicker";

  interface Props {
    value?: string;
    label?: string;
    locale?: string;
    hourCycle?: "12" | "24";
  }

  let { value = $bindable("09:00"), label, locale, hourCycle }: Props = $props();
  const picker = createTimePickerController({
    ...(locale !== undefined ? { locale } : {}),
    ...(hourCycle !== undefined ? { hourCycle } : {}),
  });
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={picker.id} class="text-sm font-medium">{label}</label>
  {/if}
  <input id={picker.id} type="time" class="input" bind:value />
</div>
