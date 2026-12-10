<script lang="ts">
  import { getPaginationRange } from "@nostyle/core/machines/pagination";

  interface Props {
    page?: number;
    totalPages?: number;
    maxVisiblePages?: number;
  }

  let { page = $bindable(1), totalPages = 1, maxVisiblePages = 3 }: Props = $props();
  const tokens = $derived(getPaginationRange({ page, totalPages, maxVisiblePages }));
</script>

<nav aria-label="Pagination" class="pagination">
  <button type="button" class="page-item" disabled={page <= 1} onclick={() => (page = Math.max(1, page - 1))}>‹</button>
  {#each tokens as t}
    {#if t === "ellipsis"}
      <span class="px-2 text-muted" aria-hidden="true">…</span>
    {:else}
      <button
        type="button"
        class="page-item"
        aria-current={t === page ? "page" : undefined}
        onclick={() => (page = t)}
      >
        {t}
      </button>
    {/if}
  {/each}
  <button type="button" class="page-item" disabled={page >= totalPages} onclick={() => (page = Math.min(totalPages, page + 1))}>›</button>
</nav>
