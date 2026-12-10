<script lang="ts">
  interface AccordionItem {
    value: string;
    title: string;
    content: string;
    open?: boolean;
  }

  interface Props {
    items: AccordionItem[];
  }

  let { items = [] }: Props = $props();
</script>

<div class="ns-accordion">
  {#each items as item (item.value)}
    <details class="ns-accordion-item" open={item.open}>
      <summary class="ns-accordion-trigger">{item.title}</summary>
      <div class="ns-accordion-panel">{item.content}</div>
    </details>
  {/each}
</div>
