<script setup lang="ts">
import {
  AppWindow,
  BookOpenText,
  Boxes,
  Calendar,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  CircleDashed,
  Command,
  Component,
  Droplets,
  Fence,
  FormInput,
  Layers,
  ListFilter,
  MessageSquareMore,
  Paintbrush,
  PanelRightOpen,
  Ruler,
  Sparkles,
  Table2,
  ToggleRight,
  Type,
} from "@lucide/vue";
import { Select } from "@nostyle/vue";

defineProps<{
  mobile?: boolean;
}>();

const emit = defineEmits<{
  navigate: [];
}>();

const route = useRoute();
const activeProduct = computed<"css" | "uikit">(() =>
  route.path.startsWith("/docs/css") ? "css" : "uikit"
);
const cssVersion = ref("v2.1.0");
const uikitVersion = ref("v0.1.0");
const cssVersionOptions = [
  { value: "v2.1.0", label: "CSS v2.1.0 (Latest)" },
  { value: "v2.0.0", label: "CSS v2.0.0" },
];
const uikitVersionOptions = [
  { value: "v0.1.0", label: "UIKit v0.1.0 (Latest)" },
];

interface NavLink {
  title: string;
  to: string;
  icon: unknown;
  badge?: string;
}

interface NavSection {
  id: string;
  title: string;
  links: NavLink[];
}

const cssSections: NavSection[] = [
  {
    id: "css-start",
    title: "Getting Started",
    links: [
      { title: "Installation", to: "/docs/css/installation", icon: BookOpenText },
      { title: "CSS Buttons", to: "/docs/css/buttons", icon: AppWindow },
      { title: "CSS Forms", to: "/docs/css/forms", icon: FormInput },
    ],
  },
  {
    id: "css-utilities",
    title: "Design Tokens & Utilities",
    links: [
      { title: "Typography", to: "/docs/css/typography", icon: Type },
      { title: "Spacing", to: "/docs/css/spacing", icon: Ruler },
      { title: "Colors", to: "/docs/css/colors", icon: Droplets },
      { title: "Borders", to: "/docs/css/borders", icon: Fence },
      { title: "Border Radius", to: "/docs/css/border-radius", icon: CircleDashed },
    ],
  },
];

const uikitSections: NavSection[] = [
  {
    id: "uikit-start",
    title: "Getting Started",
    links: [
      { title: "UIKit Overview", to: "/docs/uikit/overview", icon: Boxes },
      { title: "Theming & ThemeService", to: "/docs/uikit/theming", icon: Paintbrush },
      { title: "Icons & IconRegistry", to: "/docs/uikit/icons", icon: Sparkles, badge: "New" },
      { title: "Debounce & Throttle", to: "/docs/uikit/timing", icon: Command, badge: "New" },
    ],
  },
  {
    id: "uikit-forms",
    title: "Form & Input Controls",
    links: [
      { title: "Button", to: "/docs/uikit/buttons", icon: AppWindow },
      { title: "Input & Textarea", to: "/docs/uikit/forms", icon: FormInput },
      { title: "Select & Dropdown", to: "/docs/uikit/select", icon: ListFilter, badge: "New" },
      { title: "Switch", to: "/docs/uikit/switch", icon: ToggleRight, badge: "New" },
      { title: "Slider", to: "/docs/uikit/slider", icon: Ruler, badge: "New" },
      { title: "Date, Time & DateTime", to: "/docs/uikit/date-picker", icon: Calendar, badge: "New" },
    ],
  },
  {
    id: "uikit-overlays",
    title: "Overlays & Feedback",
    links: [
      { title: "Dialog & Drawer", to: "/docs/uikit/dialog", icon: PanelRightOpen, badge: "New" },
      { title: "Popover", to: "/docs/uikit/popover", icon: MessageSquareMore, badge: "New" },
      { title: "Tooltip", to: "/docs/uikit/tooltip", icon: Sparkles, badge: "New" },
      { title: "Alert & Toast", to: "/docs/uikit/toast", icon: Layers, badge: "New" },
    ],
  },
  {
    id: "uikit-nav",
    title: "Navigation & Data",
    links: [
      { title: "Tabs & Accordion", to: "/docs/uikit/tabs", icon: Layers, badge: "New" },
      { title: "DataTable & Pagination", to: "/docs/uikit/data-table", icon: Table2, badge: "New" },
      { title: "Command Palette", to: "/docs/uikit/command", icon: Command, badge: "New" },
      { title: "All 33 Components", to: "/docs/uikit/all-components", icon: Component },
    ],
  },
];

const sections = computed(() =>
  activeProduct.value === "css" ? cssSections : uikitSections
);

const openMap = ref<Record<string, boolean>>({});

function isSectionActive(section: NavSection): boolean {
  return section.links.some((l) => l.to === route.path);
}

watch(
  () => route.path,
  () => {
    for (const s of sections.value) {
      if (isSectionActive(s) || s.id === "css-start" || s.id === "uikit-start") {
        openMap.value[s.id] = true;
      }
    }
  },
  { immediate: true },
);

const allExpanded = computed(() => sections.value.every((s) => !!openMap.value[s.id]));

function toggleAll() {
  const next = !allExpanded.value;
  for (const s of sections.value) {
    openMap.value[s.id] = next;
  }
}

function onToggle(id: string, event: Event) {
  const el = event.target as HTMLDetailsElement;
  openMap.value[id] = el.open;
}
</script>

<template>
  <nav :class="['docs-sidebar', { 'docs-sidebar--mobile': mobile }]" aria-label="Documentation">
    <!-- Product Switcher + Version Dropdown -->
    <div style="padding: 0 0.75rem 0.75rem; display: flex; flex-direction: column; gap: 0.5rem;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.25rem; padding: 0.25rem; border-radius: var(--ns-radius-md); background: var(--ns-surface-alt); border: 1px solid var(--ns-border);">
        <NuxtLink
          to="/docs/css/installation"
          class="text-xs font-semibold"
          style="text-align: center; padding: 0.375rem 0.5rem; border-radius: var(--ns-radius-sm); text-decoration: none;"
          :style="activeProduct === 'css' ? 'background: var(--ns-surface); color: var(--ns-primary); box-shadow: var(--ns-shadow-sm);' : 'color: var(--ns-muted);'"
          @click="emit('navigate')"
        >
          NoStyle CSS
        </NuxtLink>
        <NuxtLink
          to="/docs/uikit/overview"
          class="text-xs font-semibold"
          style="text-align: center; padding: 0.375rem 0.5rem; border-radius: var(--ns-radius-sm); text-decoration: none;"
          :style="activeProduct === 'uikit' ? 'background: var(--ns-surface); color: var(--ns-primary); box-shadow: var(--ns-shadow-sm);' : 'color: var(--ns-muted);'"
          @click="emit('navigate')"
        >
          UIKit
        </NuxtLink>
      </div>

      <Select
        v-if="activeProduct === 'css'"
        v-model="cssVersion"
        label="CSS Version"
        :options="cssVersionOptions"
        placeholder="CSS Version"
      />
      <Select
        v-else
        v-model="uikitVersion"
        label="UIKit Version"
        :options="uikitVersionOptions"
        placeholder="UIKit Version"
      />
    </div>

    <div class="flex items-center justify-between px-3 mb-3">
      <span class="text-xs font-semibold text-muted uppercase tracking-wide">
        {{ activeProduct === "css" ? "CSS Docs" : "UIKit Docs" }}
      </span>
      <button
        type="button"
        class="ns-icon-btn"
        :title="allExpanded ? 'Collapse all' : 'Expand all'"
        :aria-label="allExpanded ? 'Collapse all' : 'Expand all'"
        :aria-expanded="allExpanded"
        @click="toggleAll"
      >
        <ChevronsDownUp v-if="allExpanded" :size="14" aria-hidden="true" />
        <ChevronsUpDown v-else :size="14" aria-hidden="true" />
      </button>
    </div>

    <div class="docs-nav-accordion flex flex-col gap-1">
      <details
        v-for="section in sections"
        :key="section.id"
        class="docs-nav-group"
        :open="!!openMap[section.id]"
        @toggle="onToggle(section.id, $event)"
      >
        <summary class="docs-nav-summary rounded-md text-xs font-semibold uppercase tracking-wide">
          <ChevronRight :size="14" class="docs-nav-chevron" aria-hidden="true" />
          <span class="flex-1">{{ section.title }}</span>
          <span class="docs-nav-count text-xs font-medium">{{ section.links.length }}</span>
        </summary>
        <div class="docs-nav-links flex flex-col gap-0.5 pl-3 pt-1 pb-2">
          <NuxtLink
            v-for="link in section.links"
            :key="link.to"
            :to="link.to"
            class="docs-nav-link px-3 py-2 rounded-md text-sm transition inline-flex items-center justify-between gap-2"
            active-class="docs-nav-link-active"
            @click="emit('navigate')"
          >
            <span class="inline-flex items-center gap-2 min-w-0">
              <component :is="link.icon" :size="15" :stroke-width="2" class="shrink-0" />
              <span class="truncate">{{ link.title }}</span>
            </span>
            <span v-if="link.badge" class="docs-nav-badge">{{ link.badge }}</span>
          </NuxtLink>
        </div>
      </details>
    </div>
  </nav>
</template>

<style scoped>
.docs-sidebar {
  padding: 1rem 0.75rem;
}
.docs-sidebar--mobile {
  padding: 1rem;
}
.docs-expand-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: var(--ns-radius-sm);
}
.docs-expand-btn:hover {
  background: var(--ns-surface-alt);
}
.docs-nav-summary {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
  color: var(--ns-muted);
  user-select: none;
  transition: color 0.15s ease, background 0.15s ease;
}
.docs-nav-summary::-webkit-details-marker {
  display: none;
}
.docs-nav-summary:hover {
  color: var(--ns-text);
  background: var(--ns-surface-alt);
}
.docs-nav-chevron {
  flex-shrink: 0;
  transition: rotate 0.2s ease;
}
.docs-nav-group[open] > .docs-nav-summary .docs-nav-chevron {
  rotate: 90deg;
}
.docs-nav-count {
  font-size: 0.6875rem;
  color: var(--ns-muted);
  background: var(--ns-surface-alt);
  padding: 0.05rem 0.4rem;
  border-radius: 999px;
}
.docs-nav-badge {
  font-size: 0.625rem;
  font-weight: 600;
  color: var(--ns-primary);
  background: color-mix(in srgb, var(--ns-primary) 12%, transparent);
  padding: 0.05rem 0.375rem;
  border-radius: 999px;
  flex-shrink: 0;
}
.docs-nav-group::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  contain: layout;
}
.docs-nav-group:not([open])::details-content {
  block-size: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .docs-nav-group::details-content {
    transition: block-size 0.22s ease-in-out, content-visibility 0.22s ease-in-out allow-discrete;
  }
}
</style>
