<script lang="ts">
  import { createDatePickerController } from "@nostyle/core/machines/datepicker";

  interface Props {
    value?: string;
    label?: string;
    locale?: string;
  }

  let { value = $bindable(""), label, locale }: Props = $props();
  const picker = createDatePickerController({
    defaultValue: value || null,
    ...(locale !== undefined ? { locale } : {}),
  });
</script>

<div class="stack stack-sm">
  {#if label}
    <label for={picker.id} class="text-sm font-medium">{label}</label>
  {/if}
  <input
    id={picker.id}
    type="date"
    class="input"
    bind:value
    onchange={() => {
      if (value) picker.selectDate(value);
    }}
  />
</div>
