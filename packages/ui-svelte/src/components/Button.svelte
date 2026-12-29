<script lang="ts">
  import type { Snippet } from "svelte";
  import Spinner from "./Spinner.svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLButtonAttributes, "type" | "onclick"> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg" | "icon";
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    loading?: boolean;
    onclick?: (e: MouseEvent) => void;
    children?: Snippet;
  }

  let {
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    loading = false,
    onclick,
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<button
  {...rest}
  {type}
  class={`btn btn-${variant}${size !== "md" ? ` btn-${size}` : ""}${className ? ` ${className}` : ""}`}
  disabled={disabled || loading}
  aria-busy={loading}
  {onclick}
>
  {#if loading}
    <Spinner size="sm" color="current" />
  {/if}
  {@render children?.()}
</button>
