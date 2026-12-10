<script lang="ts">
  import type { Snippet } from "svelte";
  import type { TooltipPosition } from "@nostyle/core/machines/tooltip";

  interface Props {
    content: string;
    position?: TooltipPosition;
    arrow?: boolean;
    children?: Snippet;
  }

  let { content, position = "top", arrow = true, children }: Props = $props();
  let open = $state(false);
</script>

<span
  class="ns-tooltip-anchor"
  role="group"
  onmouseenter={() => (open = true)}
  onmouseleave={() => (open = false)}
  onfocusin={() => (open = true)}
  onfocusout={() => (open = false)}
>
  <span>{@render children?.()}</span>
  <span
    role="tooltip"
    class="ns-floating-tooltip"
    data-position={position}
    data-arrow={arrow ? "true" : "false"}
    class:is-visible={open}
  >
    {content}
  </span>
</span>
