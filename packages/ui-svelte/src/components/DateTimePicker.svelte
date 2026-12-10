<script lang="ts">
  import { createDateTimePickerController } from "@nostyle/core/machines/datetimepicker";

  interface Props {
    value?: string;
    label?: string;
    locale?: string;
  }

  let { value = $bindable(""), label, locale }: Props = $props();
  const picker = createDateTimePickerController({
    ...(locale !== undefined ? { locale } : {}),
  });
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={picker.id} class="text-sm font-medium">{label}</label>
  {/if}
  <input id={picker.id} type="datetime-local" class="input" bind:value />
</div>
