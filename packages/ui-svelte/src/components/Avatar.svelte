<script lang="ts">
  interface Props {
    src?: string;
    alt: string;
    fallback: string;
  }
  let { src, alt, fallback }: Props = $props();
</script>

<span class="avatar">
  {#if src}
    <img {src} {alt} />
  {:else}
    <span aria-label={alt}>{fallback}</span>
  {/if}
</span>
