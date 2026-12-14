<script setup lang="ts">
import { clientBrands } from "~/config/client-brands";
import { useAssetPath } from "~/composables/useAssetPath";

const assetPath = useAssetPath();
</script>

<template>
  <section
    class="client-showcase py-8 border-y bg-surface-alt"
    aria-labelledby="client-showcase-title"
  >
    <div class="container">
      <h2
        id="client-showcase-title"
        class="client-showcase__title text-xs font-semibold text-muted uppercase tracking-wide"
      >
        Trusted Across Production Apps &amp; SaaS Workspaces
      </h2>

      <div class="client-marquee-shell">
        <div
          class="client-marquee"
          role="region"
          aria-label="Client logos"
          tabindex="0"
        >
          <div class="client-marquee__track">
            <ul
              v-for="copy in 2"
              :key="copy"
              class="client-marquee__group"
              :class="{ 'client-marquee__group--clone': copy === 2 }"
              :aria-hidden="copy === 2 ? 'true' : undefined"
              :inert="copy === 2"
            >
              <li
                v-for="brand in clientBrands"
                :key="brand.name"
                class="client-brand-item"
                :style="{ '--brand-color': brand.brandColor }"
              >
                <a
                  v-if="brand.website"
                  class="client-brand"
                  :href="brand.website"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    class="client-brand__logo"
                    :src="assetPath(brand.logoSrc)"
                    :alt="brand.name"
                    width="175"
                    height="40"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <span v-else class="client-brand">
                  <img
                    class="client-brand__logo"
                    :src="assetPath(brand.logoSrc)"
                    :alt="brand.name"
                    width="175"
                    height="40"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.client-showcase__title {
  margin: 0 0 1.25rem;
  text-align: center;
}

.client-marquee:focus-visible {
  outline: 2px solid CanvasText;
  outline-offset: 3px;
}

.client-marquee {
  position: relative;
  overflow: hidden;
  padding-block: 0.25rem;
}

.client-marquee::before,
.client-marquee::after {
  position: absolute;
  z-index: 1;
  inset-block: 0;
  width: 2.5rem;
  content: "";
  pointer-events: none;
}

.client-marquee::before {
  inset-inline-start: 0;
  background: linear-gradient(90deg, var(--ns-surface-alt), transparent);
}

.client-marquee::after {
  inset-inline-end: 0;
  background: linear-gradient(270deg, var(--ns-surface-alt), transparent);
}

.client-marquee__track {
  display: flex;
  width: max-content;
}

.client-marquee__group {
  display: flex;
  flex: none;
  align-items: center;
  gap: clamp(1.25rem, 3vw, 2.5rem);
  margin: 0;
  padding: 0 clamp(1.25rem, 3vw, 2.5rem) 0 0;
  list-style: none;
}

.client-brand-item {
  flex: none;
}

.client-brand {
  display: inline-flex;
  align-items: center;
  border-radius: 0.25rem;
  color: var(--ns-muted);
  text-decoration: none;
  white-space: nowrap;
  transition: color 180ms ease;
}

.client-brand:hover,
.client-brand:focus-visible {
  color: var(--brand-color);
}

.client-brand:focus-visible {
  outline: 2px solid CanvasText;
  outline-offset: 4px;
}

.client-brand__logo {
  width: auto;
  max-width: 14.5rem;
  height: 3.25rem;
  flex: none;
  object-fit: contain;
  filter: var(--client-brand-logo-filter, grayscale(1));
  opacity: 0.78;
  transition:
    filter 220ms ease,
    opacity 220ms ease,
    transform 220ms ease;
}

:global(:root[data-theme="dark"]) {
  --client-brand-logo-filter: brightness(0) invert(1);
}

.client-brand:hover .client-brand__logo,
.client-brand:focus-visible .client-brand__logo {
  filter: grayscale(0);
  opacity: 1;
  transform: scale(1.06);
}

:global(:root[data-theme="dark"]) .client-brand:hover .client-brand__logo,
:global(:root[data-theme="dark"]) .client-brand:focus-visible .client-brand__logo {
  filter: brightness(0) invert(1) drop-shadow(0 0 8px color-mix(in srgb, var(--brand-color) 65%, transparent));
}

@media (prefers-reduced-motion: no-preference) {
  .client-marquee__track {
    animation: client-brand-marquee 38s linear infinite;
  }

  .client-marquee:hover .client-marquee__track,
  .client-marquee:focus-within .client-marquee__track {
    animation-play-state: paused;
  }
}

@media (prefers-reduced-motion: reduce) {
  .client-marquee {
    overflow-x: auto;
  }

  .client-marquee__group--clone {
    display: none;
  }
}

@keyframes client-brand-marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>
