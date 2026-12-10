<script lang="ts">
  interface RadioOption {
    value: string;
    label: string;
    disabled?: boolean;
  }
  interface Props {
    legend: string;
    options: RadioOption[];
    value?: string;
  }
  let { legend, options, value = $bindable("") }: Props = $props();
</script>

<fieldset class="stack stack-sm" style="border:0;padding:0;margin:0">
  <legend class="font-medium text-sm mb-2">{legend}</legend>
  {#each options as opt (opt.value)}
    <div class="ns-control-row">
      <button
        type="button"
        role="radio"
        class="radio"
        aria-checked={value === opt.value}
        data-state={value === opt.value ? "checked" : "unchecked"}
        disabled={opt.disabled ?? false}
        onclick={() => { if (!opt.disabled) value = opt.value; }}
      ></button>
      <span class="text-sm">{opt.label}</span>
    </div>
  {/each}
</fieldset>
