<script lang="ts">
  interface BreadcrumbItem {
    label: string;
    href?: string;
  }
  interface Props {
    items: BreadcrumbItem[];
  }
  let { items }: Props = $props();
</script>

<nav aria-label="Breadcrumb" class="breadcrumb">
  <ol style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;list-style:none;margin:0;padding:0">
    {#each items as item, i (item.label + i)}
      <li class="ns-control-row">
        {#if item.href && i < items.length - 1}
          <a href={item.href}>{item.label}</a>
        {:else}
          <span aria-current={i === items.length - 1 ? "page" : undefined}>{item.label}</span>
        {/if}
        {#if i < items.length - 1}<span aria-hidden="true">/</span>{/if}
      </li>
    {/each}
  </ol>
</nav>
