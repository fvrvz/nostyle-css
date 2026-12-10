<script lang="ts">
  interface Props {
    width?: string;
    height?: string;
  }
  let { width = "100%", height = "1rem" }: Props = $props();
</script>

<div aria-hidden="true" class="skeleton" style={`width:${width};height:${height}`}></div>
