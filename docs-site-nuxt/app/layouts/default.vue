<script setup lang="ts">
const headerRef = ref<{ mobileNavOpen: Ref<boolean> } | null>(null);
const mobileNavOpen = computed(() => headerRef.value?.mobileNavOpen ?? false);

function closeMobileNav() {
  if (headerRef.value) {
    headerRef.value.mobileNavOpen = false;
  }
}
</script>

<template>
  <div class="docs-shell min-h-screen flex flex-col">
    <SiteHeader ref="headerRef" />

    <div class="docs-body">
      <!-- Desktop sidebar -->
      <aside class="docs-sidebar-desktop">
        <div class="docs-sidebar-scroll">
          <DocsNav />
        </div>
      </aside>

      <!-- Mobile sidebar overlay -->
      <Transition name="slide">
        <div
          v-if="mobileNavOpen"
          class="mobile-overlay fixed z-10"
          @click.self="closeMobileNav"
        >
          <aside
            class="mobile-sidebar bg-surface overflow-y-auto border-b shadow-lg"
          >
            <DocsNav mobile @navigate="closeMobileNav" />
          </aside>
        </div>
      </Transition>

      <!-- Main content -->
      <main class="docs-main">
        <slot />
        <DocsFooter />
      </main>
    </div>
  </div>
</template>

<style scoped>
.docs-body {
  width: 100%;
  max-width: 90rem;
  margin-inline: auto;
  padding-inline: clamp(0.75rem, 2.5vw, 2rem);
  display: flex;
  flex: 1;
  gap: 0;
}
.docs-sidebar-desktop {
  width: 260px;
  flex-shrink: 0;
  border-right: 1px solid var(--ns-border);
}
.docs-sidebar-scroll {
  position: sticky;
  top: 3.5rem; /* header height */
  max-height: calc(100dvh - 3.5rem);
  overflow-y: auto;
  padding: 1rem 0;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
.docs-sidebar-scroll:hover {
  scrollbar-color: var(--ns-border) transparent;
}
.docs-sidebar-scroll::-webkit-scrollbar {
  width: 4px;
}
.docs-sidebar-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.docs-sidebar-scroll::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 4px;
}
.docs-sidebar-scroll:hover::-webkit-scrollbar-thumb {
  background: var(--ns-border);
}
.docs-main {
  flex: 1;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem) clamp(0.75rem, 3vw, 2.5rem);
}
.mobile-overlay {
  top: 3.5rem;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgb(0 0 0 / 0.3);
  backdrop-filter: blur(2px);
}
.mobile-sidebar {
  width: 280px;
  max-width: 80vw;
  height: 100%;
}
.slide-enter-active,
.slide-leave-active {
  transition: opacity 200ms ease;
}
.slide-enter-active .mobile-sidebar,
.slide-leave-active .mobile-sidebar {
  transition: transform 200ms ease;
}
.slide-enter-from {
  opacity: 0;
}
.slide-enter-from .mobile-sidebar {
  transform: translateX(-100%);
}
.slide-leave-to {
  opacity: 0;
}
.slide-leave-to .mobile-sidebar {
  transform: translateX(-100%);
}
@media (max-width: 768px) {
  .docs-sidebar-desktop {
    display: none;
  }
}
@media (min-width: 769px) {
  .mobile-overlay {
    display: none;
  }
}
</style>
