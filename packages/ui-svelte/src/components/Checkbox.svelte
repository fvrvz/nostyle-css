<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLButtonAttributes, "type"> {
    checked?: boolean;
    label?: string;
  }
  let { checked = $bindable(false), label, disabled = false, class: className, onclick, ...rest }: Props = $props();
</script>

<div class="ns-control-row">
  <button
    {...rest}
    type="button"
    role="checkbox"
    class={`checkbox${className ? ` ${className}` : ""}`}
    aria-checked={checked}
    aria-label={rest["aria-label"] ?? label}
    data-state={checked ? "checked" : "unchecked"}
    {disabled}
    onclick={(e) => { if (!disabled) { checked = !checked; onclick?.(e); } }}
  >
    {#if checked}<span>✓</span>{/if}
  </button>
  {#if label}<span class="text-sm">{label}</span>{/if}
</div>
