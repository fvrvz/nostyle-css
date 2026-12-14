<script setup lang="ts">
import { Heart } from "@lucide/vue";
import { useAssetPath } from "~/composables/useAssetPath";

const assetPath = useAssetPath();
const route = useRoute();
const reportBugTo = computed(() => ({
  path: "/report-bug",
  query: { page: route.path },
}));
</script>

<template>
  <footer class="docs-footer mt-8 py-6">
    <div
      class="flex items-center justify-between gap-4 text-xs text-muted sm:flex-col"
    >
      <div class="inline-flex items-center gap-2">
        <span>Powered by</span>
        <a
          href="https://github.com/fvrvz"
          target="_blank"
          rel="noreferrer"
          class="inline-flex items-center gap-1 transition"
          style="color: #a855f7"
        >
          <img
            :src="assetPath('/fayso-logo-light.svg')"
            alt="FaySo"
            width="81"
            height="24"
            class="fayso-logo-light"
          />
          <img
            :src="assetPath('/fayso-logo-dark.svg')"
            alt="FaySo"
            width="81"
            height="24"
            class="fayso-logo-dark"
          />
        </a>
      </div>
      <div class="inline-flex items-center gap-1">
        <span>Made with</span>
        <Heart :size="12" :stroke-width="2.5" style="color: #ec4899" />
        <span>by Faraaz Khan</span>
      </div>
      <NuxtLink :to="reportBugTo" class="text-primary underline-offset-4 hover:underline">
        Report a documentation bug
      </NuxtLink>
    </div>
  </footer>
</template>
