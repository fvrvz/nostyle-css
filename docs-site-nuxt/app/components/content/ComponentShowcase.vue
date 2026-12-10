<script setup lang="ts">
import {
  AlertTriangle,
  ArrowUpDown,
  Calendar as CalendarIcon,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code,
  Copy,
  Eye,
  Info,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  XCircle,
} from "@lucide/vue";
import {
  Button,
  Dialog,
  Input,
  Pagination,
  Select,
  Slider,
  Switch,
  Tabs,
} from "@nostyle/vue";
import { detectLang, getFileIcon, highlightCode } from "~/composables/useShiki";
import {
  buildShowcaseSnippet,
  type FrameworkKey,
  type ShowcaseKind,
} from "~/composables/useShowcaseSnippets";

const props = withDefaults(
  defineProps<{
    kind: ShowcaseKind;
    title?: string;
    description?: string;
  }>(),
  {
    title: "",
    description: "",
  },
);

const showCode = ref(false);
const activeFramework = ref<FrameworkKey>("vue");
const copied = ref(false);
const highlightedHtml = ref("");

// Interactive prop controls
const variant = ref<"primary" | "outline" | "ghost" | "danger">("primary");
const size = ref<"sm" | "md" | "lg">("md");
const disabled = ref(false);
const loading = ref(false);
const label = ref("Deploy Workspace");
const placeholder = ref("fayso-production");
const hint = ref("Bound live via @nostyle/core");
const switchChecked = ref(true);
const sliderValue = ref(65);
const selectedValue = ref("react");
const dialogOpen = ref(false);
const drawerOpen = ref(false);
const drawerSide = ref<"left" | "right" | "top" | "bottom">("right");
const popoverOpen = ref(false);
const popoverWrapRef = ref<HTMLElement | null>(null);
const tooltipVisible = ref(false);
const tooltipPosition = ref<"top" | "bottom" | "left" | "right">("top");
const tooltipArrow = ref(true);
const activeTab = ref("overview");
const page = ref(1);
const accentHex = ref("#2563eb");

// Region-aware Date / Time / DateTime state
const activeLocale = ref("en-US");
const hourCycle = ref<"12" | "24">("12");
const datePickerOpen = ref(false);
const datePickerWrapRef = ref<HTMLElement | null>(null);
const selectedDate = ref(new Date(2026, 11, 10));
const viewYear = ref(2026);
const viewMonth = ref(11);
const selectedHour = ref(14);
const selectedMinute = ref(30);

const localeOptions = [
  { value: "en-US", label: "en-US (MM/DD/YYYY)" },
  { value: "en-GB", label: "en-GB (DD/MM/YYYY)" },
  { value: "en-IN", label: "en-IN (DD/MM/YYYY)" },
  { value: "de-DE", label: "de-DE (DD.MM.YYYY)" },
  { value: "ja-JP", label: "ja-JP (YYYY/MM/DD)" },
];

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const weekdayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const formattedDate = computed(() =>
  new Intl.DateTimeFormat(activeLocale.value, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(selectedDate.value),
);

const formattedTime = computed(() => {
  const d = new Date(Date.UTC(2026, 0, 1, selectedHour.value, selectedMinute.value, 0));
  return new Intl.DateTimeFormat(activeLocale.value, {
    hour: "numeric",
    minute: "2-digit",
    hour12: hourCycle.value === "12",
    timeZone: "UTC",
  }).format(d);
});

const formattedDateTime = computed(() => `${formattedDate.value}, ${formattedTime.value}`);

const calendarDays = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1).getDay();
  const totalDays = new Date(viewYear.value, viewMonth.value + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  return cells;
});

function prevMonth() {
  if (viewMonth.value === 0) {
    viewMonth.value = 11;
    viewYear.value -= 1;
  } else {
    viewMonth.value -= 1;
  }
}

function nextMonth() {
  if (viewMonth.value === 11) {
    viewMonth.value = 0;
    viewYear.value += 1;
  } else {
    viewMonth.value += 1;
  }
}

function selectDay(day: number | null) {
  if (!day) return;
  selectedDate.value = new Date(viewYear.value, viewMonth.value, day);
  datePickerOpen.value = false;
}

function isSelectedDay(day: number | null): boolean {
  if (!day) return false;
  return (
    selectedDate.value.getFullYear() === viewYear.value &&
    selectedDate.value.getMonth() === viewMonth.value &&
    selectedDate.value.getDate() === day
  );
}

// DataTable filtering (250ms debounced), popover column filter, sorting & accordion row expansion
const tableSearch = ref("");
const debouncedSearch = ref("");
const filterPopoverOpen = ref(false);
const runtimeFilter = ref("all");
const sortKey = ref<"pkg" | "version" | "size">("pkg");
const sortDir = ref<"asc" | "desc">("asc");
const expandedRow = ref<string | null>(null);

let searchTimer: ReturnType<typeof setTimeout> | undefined;
watch(tableSearch, (val) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    debouncedSearch.value = val;
  }, 250);
});

const tableRows = [
  { pkg: "@fayso/nostyle-css", runtime: "CSS", version: "2.1.0", sizeKb: 7.1, status: "Stable" },
  { pkg: "@nostyle/core", runtime: "Headless TS", version: "0.1.0", sizeKb: 4.2, status: "Stable" },
  { pkg: "@nostyle/react", runtime: "React 19+", version: "0.1.0", sizeKb: 6.4, status: "Stable" },
  { pkg: "@nostyle/vue", runtime: "Vue 3.5+", version: "0.1.0", sizeKb: 5.8, status: "Stable" },
  { pkg: "@nostyle/svelte", runtime: "Svelte 5", version: "0.1.0", sizeKb: 4.9, status: "Stable" },
  { pkg: "@nostyle/angular", runtime: "Angular 22+", version: "0.1.0", sizeKb: 5.3, status: "Stable" },
  { pkg: "@nostyle/elements", runtime: "Web Components", version: "0.1.0", sizeKb: 5.1, status: "Stable" },
];

function toggleSort(key: "pkg" | "version" | "size") {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === "asc" ? "desc" : "asc";
  } else {
    sortKey.value = key;
    sortDir.value = "asc";
  }
}

const filteredSortedRows = computed(() => {
  const q = debouncedSearch.value.trim().toLowerCase();
  const list = tableRows.filter((r) => {
    const matchesSearch =
      !q ||
      r.pkg.toLowerCase().includes(q) ||
      r.runtime.toLowerCase().includes(q);
    const matchesCol =
      runtimeFilter.value === "all" ||
      (runtimeFilter.value === "framework" && r.runtime !== "CSS" && r.runtime !== "Headless TS") ||
      (runtimeFilter.value === "core" && (r.runtime === "CSS" || r.runtime === "Headless TS"));
    return matchesSearch && matchesCol;
  });

  return [...list].sort((a, b) => {
    const dir = sortDir.value === "asc" ? 1 : -1;
    if (sortKey.value === "size") return (a.sizeKb - b.sizeKb) * dir;
    return a[sortKey.value].localeCompare(b[sortKey.value]) * dir;
  });
});

// Floating Toast Stack
interface ToastItem {
  id: number;
  variant: "info" | "success" | "warning" | "danger";
  title: string;
  description: string;
}
const toasts = ref<ToastItem[]>([]);
let nextToastId = 1;

function triggerToast(kind: "info" | "success" | "warning" | "danger") {
  const presets = {
    info: { title: "Syncing tokens", description: "Updating CSS variables across workspace." },
    success: { title: "Changes saved", description: "Theme configuration published." },
    warning: { title: "CSS budget notice", description: "Bundle is at 88% of target limit." },
    danger: { title: "Deploy failed", description: "Missing environment token." },
  };
  const id = nextToastId++;
  toasts.value.push({ id, variant: kind, ...presets[kind] });
  setTimeout(() => dismissToast(id), 4500);
}

function dismissToast(id: number) {
  toasts.value = toasts.value.filter((t) => t.id !== id);
}

// Inline Alert Service state
const alertVariant = ref<"info" | "success" | "warning" | "danger">("info");

function handleGlobalKey(e: KeyboardEvent) {
  if (e.key === "Escape") {
    popoverOpen.value = false;
    datePickerOpen.value = false;
    drawerOpen.value = false;
    tooltipVisible.value = false;
  }
}

function handleGlobalClick(e: MouseEvent) {
  const target = e.target as Node;
  if (popoverOpen.value && popoverWrapRef.value && !popoverWrapRef.value.contains(target)) {
    popoverOpen.value = false;
  }
  if (datePickerOpen.value && datePickerWrapRef.value && !datePickerWrapRef.value.contains(target)) {
    datePickerOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("keydown", handleGlobalKey);
  document.addEventListener("click", handleGlobalClick);
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleGlobalKey);
  document.removeEventListener("click", handleGlobalClick);
});

const accentPresets = [
  { name: "Ocean", hex: "#1d4ed8" },
  { name: "Emerald", hex: "#047857" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Rose", hex: "#e11d48" },
];

const selectOptions = [
  { value: "react", label: "React (@nostyle/react)" },
  { value: "vue", label: "Vue 3 (@nostyle/vue)" },
  { value: "svelte", label: "Svelte 5 (@nostyle/svelte)" },
  { value: "solid", label: "SolidJS (@nostyle/solid)" },
  { value: "angular", label: "Angular 22+ (@nostyle/angular)" },
];

const tabItems = [
  { value: "overview", label: "Overview", content: "Framework-agnostic headless state machine from @nostyle/core." },
  { value: "tokens", label: "Tokens", content: "Uses CSS @layer and color-mix() for zero-specificity styling." },
  { value: "a11y", label: "Accessibility", content: "Roving tabindex, keyboard navigation, and WCAG 2.1 AA contrast." },
];

const accordionItems = [
  { value: "item-1", title: "Tree-shakeable subpath exports", content: "Import only the components you ship from @nostyle/* packages." },
  { value: "item-2", title: "Strict TypeScript contracts", content: "Every component and state machine includes complete .d.ts definitions." },
  { value: "item-3", title: "Native Web Standards", content: "Built on <dialog>, [popover], <details>, and CSS light-dark()." },
];

const commandQuery = ref("");
const commandItems = computed(() =>
  [
    { id: "theme", label: "Switch Theme Accent", shortcut: "T" },
    { id: "docs", label: "Open UIKit Overview", shortcut: "G D" },
    { id: "icons", label: "Browse IconRegistry", shortcut: "G I" },
    { id: "deploy", label: "Deploy to Cloudflare Workers", shortcut: "D" },
  ].filter((item) =>
    item.label.toLowerCase().includes(commandQuery.value.trim().toLowerCase()),
  ),
);

function setAccent(hex: string) {
  accentHex.value = hex;
  if (typeof document !== "undefined") {
    document.documentElement.style.setProperty("--ns-primary", hex);
  }
}

const frameworkTabs: { id: FrameworkKey; label: string; iconKey: string }[] = [
  { id: "vue", label: "Vue", iconKey: "vue" },
  { id: "react", label: "React", iconKey: "tsx" },
  { id: "svelte", label: "Svelte", iconKey: "svelte" },
  { id: "solid", label: "Solid", iconKey: "solid" },
  { id: "angular", label: "Angular", iconKey: "angular" },
  { id: "html", label: "HTML / Web Components", iconKey: "html" },
];

const generatedCode = computed(() =>
  buildShowcaseSnippet({
    kind: props.kind,
    framework: activeFramework.value,
    variant: variant.value,
    size: size.value,
    disabled: disabled.value,
    loading: loading.value,
    label: label.value,
    placeholder: placeholder.value,
    hint: hint.value,
    switchChecked: switchChecked.value,
    sliderValue: sliderValue.value,
    selectedValue: selectedValue.value,
    drawerSide: drawerSide.value,
    tooltipPosition: tooltipPosition.value,
    tooltipArrow: tooltipArrow.value,
    locale: activeLocale.value,
    hourCycle: hourCycle.value,
    accentHex: accentHex.value,
  }),
);

async function refreshHighlight() {
  const fwMeta = frameworkTabs.find((f) => f.id === activeFramework.value);
  highlightedHtml.value = await highlightCode(
    generatedCode.value,
    detectLang(fwMeta?.iconKey ?? "ts"),
  );
}

watch([generatedCode, activeFramework, showCode], () => {
  if (showCode.value) {
    refreshHighlight();
  }
}, { immediate: true });

async function copyCode() {
  await navigator.clipboard.writeText(generatedCode.value);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<template>
  <section class="ui-preview">
    <!-- Mature Header with generous y-padding -->
    <header class="ui-preview-header flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b">
      <div class="min-w-0">
        <h4 v-if="title" class="m-0 text-sm font-semibold">{{ title }}</h4>
        <p v-if="description" class="m-0 mt-0.5 text-xs text-muted">{{ description }}</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          v-if="showCode"
          type="button"
          class="copy-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded"
          @click="copyCode"
        >
          <Check v-if="copied" :size="12" aria-hidden="true" />
          <Copy v-else :size="12" aria-hidden="true" />
          {{ copied ? "Copied" : "Copy" }}
        </button>

        <div class="ui-preview-tabs flex items-center rounded-md overflow-hidden border text-xs">
          <button
            type="button"
            class="ui-preview-tab inline-flex items-center gap-1.5 px-3 py-1.5"
            :class="{ active: !showCode }"
            @click="showCode = false"
          >
            <Eye :size="13" aria-hidden="true" /> Preview
          </button>
          <button
            type="button"
            class="ui-preview-tab inline-flex items-center gap-1.5 px-3 py-1.5"
            :class="{ active: showCode }"
            @click="showCode = true"
          >
            <Code :size="13" aria-hidden="true" /> Code
          </button>
        </div>
      </div>
    </header>

    <!-- PREVIEW STAGE -->
    <div v-if="!showCode" class="ui-preview-stage">
      <div class="p-6 md:p-8 flex flex-col items-center justify-center gap-5 min-h-48">
        <!-- Button -->
        <template v-if="kind === 'button'">
          <div class="cluster">
            <Button :variant="variant" :size="size" :disabled="disabled" :loading="loading">
              {{ label }}
            </Button>
            <Button variant="outline" :size="size" :disabled="disabled">
              Secondary
            </Button>
          </div>
        </template>

        <!-- Input -->
        <template v-else-if="kind === 'input'">
          <div class="w-full max-w-sm">
            <Input
              v-model="placeholder"
              :label="label"
              :hint="hint"
              :disabled="disabled"
            />
          </div>
        </template>

        <!-- Switch -->
        <template v-else-if="kind === 'switch'">
          <Switch v-model="switchChecked" :label="label" :disabled="disabled" />
        </template>

        <!-- Slider -->
        <template v-else-if="kind === 'slider'">
          <div class="w-full max-w-sm">
            <Slider
              v-model="sliderValue"
              label="Edge Cache Threshold"
              :min="0"
              :max="100"
              :step="5"
              :disabled="disabled"
            />
          </div>
        </template>

        <!-- Select -->
        <template v-else-if="kind === 'select'">
          <div class="w-full max-w-sm">
            <Select
              v-model="selectedValue"
              :label="label"
              :options="selectOptions"
              :disabled="disabled"
            />
          </div>
        </template>

        <!-- Dialog -->
        <template v-else-if="kind === 'dialog'">
          <Button variant="primary" @click="dialogOpen = true">Open Dialog</Button>
          <Dialog v-model:open="dialogOpen" title="Deploy Confirmation">
            <p class="text-sm text-muted">
              Changes will be published immediately across all edge regions.
            </p>
            <div class="flex justify-end gap-2 mt-4">
              <Button variant="outline" @click="dialogOpen = false">Cancel</Button>
              <Button variant="primary" @click="dialogOpen = false">Confirm</Button>
            </div>
          </Dialog>
        </template>

        <!-- 4-Side Animated Slide-Over Drawer with Header/Footer Slots -->
        <template v-else-if="kind === 'drawer'">
          <Button variant="primary" @click="drawerOpen = true">
            Open {{ drawerSide }} Drawer
          </Button>
          <Teleport to="body">
            <Transition :name="`ns-slide-${drawerSide}`">
              <div
                v-if="drawerOpen"
                class="ns-drawer-backdrop"
                @click.self="drawerOpen = false"
              >
                <aside
                  class="ns-drawer-panel"
                  :class="`ns-drawer-${drawerSide}`"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Workspace Inspector"
                >
                  <header class="ns-drawer-header">
                    <div>
                      <h3 class="m-0 text-base font-semibold">Workspace Inspector</h3>
                      <p class="m-0 mt-0.5 text-xs text-muted">Side: {{ drawerSide }} · Custom header &amp; footer slots</p>
                    </div>
                    <button
                      type="button"
                      class="ns-icon-btn"
                      aria-label="Close drawer"
                      @click="drawerOpen = false"
                    >
                      <X :size="16" />
                    </button>
                  </header>
                  <div class="ns-drawer-body">
                    <p class="text-sm text-muted m-0">
                      Drawers slide smoothly from any of the 4 viewport edges (<code>left</code>, <code>right</code>, <code>top</code>, <code>bottom</code>) and support <code>DrawerService</code> programmatic triggers.
                    </p>
                    <Input v-model="placeholder" label="Environment Slug" />
                    <Switch v-model="switchChecked" label="Auto-deploy previews" />
                  </div>
                  <footer class="ns-drawer-footer">
                    <Button variant="outline" @click="drawerOpen = false">Cancel</Button>
                    <Button variant="primary" @click="drawerOpen = false">Save Changes</Button>
                  </footer>
                </aside>
              </div>
            </Transition>
          </Teleport>
        </template>

        <!-- Popover (floating, zero layout shift) -->
        <template v-else-if="kind === 'popover'">
          <div ref="popoverWrapRef" class="ns-popover-anchor">
            <Button
              variant="outline"
              :aria-expanded="popoverOpen"
              aria-haspopup="dialog"
              @click.stop="popoverOpen = !popoverOpen"
            >
              {{ popoverOpen ? "Close Popover" : "Toggle Popover" }}
            </Button>
            <Transition name="ns-pop-fade">
              <div
                v-if="popoverOpen"
                class="ns-floating-popover card shadow-lg p-4"
                role="dialog"
                aria-label="Token inspector"
              >
                <div class="font-semibold text-sm mb-1">Anchored Popover</div>
                <p class="text-xs text-muted m-0 mb-3">
                  Floats above the page without shifting surrounding layout. Dismiss with <code>Escape</code> or outside click.
                </p>
                <div class="flex justify-end">
                  <Button size="sm" variant="primary" @click="popoverOpen = false">Done</Button>
                </div>
              </div>
            </Transition>
          </div>
        </template>

        <!-- Tooltip (4 positions + optional pointer arrow) -->
        <template v-else-if="kind === 'tooltip'">
          <div
            class="ns-tooltip-anchor my-4"
            @mouseenter="tooltipVisible = true"
            @mouseleave="tooltipVisible = false"
            @focusin="tooltipVisible = true"
            @focusout="tooltipVisible = false"
          >
            <button
              type="button"
              class="btn btn-outline"
              aria-describedby="ns-demo-tooltip"
            >
              Hover or Focus Me
            </button>
            <span
              id="ns-demo-tooltip"
              role="tooltip"
              class="ns-floating-tooltip"
              :data-position="tooltipPosition"
              :data-arrow="tooltipArrow ? 'true' : 'false'"
              :class="{ 'is-visible': tooltipVisible }"
            >
              Position: {{ tooltipPosition }}
            </span>
          </div>
        </template>

        <!-- Tabs -->
        <template v-else-if="kind === 'tabs'">
          <div class="w-full max-w-lg">
            <Tabs v-model="activeTab" ariaLabel="Component tabs demo" :items="tabItems" />
          </div>
        </template>

        <!-- Accordion (polished UIKit styling) -->
        <template v-else-if="kind === 'accordion'">
          <div class="ns-accordion w-full max-w-lg">
            <details
              v-for="item in accordionItems"
              :key="item.value"
              class="ns-accordion-item"
              :open="item.value === 'item-1'"
            >
              <summary class="ns-accordion-trigger">
                <span>{{ item.title }}</span>
                <ChevronRight :size="15" class="ns-accordion-chevron" aria-hidden="true" />
              </summary>
              <div class="ns-accordion-panel">
                {{ item.content }}
              </div>
            </details>
          </div>
        </template>

        <!-- Full-Width Fluid DataTable with Search Icon, Column Filter, Sorting, Expandable Row & Compact Pagination -->
        <template v-else-if="kind === 'data-table'">
          <div class="w-full stack">
            <div class="ns-dt-toolbar">
              <div class="ns-search-wrap ns-dt-search">
                <Search :size="15" class="ns-search-icon" aria-hidden="true" />
                <input
                  v-model="tableSearch"
                  type="search"
                  class="input ns-search-input"
                  placeholder="Search packages or frameworks..."
                  aria-label="Search packages"
                />
              </div>

              <div class="ns-popover-anchor">
                <button
                  type="button"
                  class="btn btn-outline btn-sm"
                  :aria-expanded="filterPopoverOpen"
                  aria-label="Filter by runtime"
                  @click="filterPopoverOpen = !filterPopoverOpen"
                >
                  <SlidersHorizontal :size="14" aria-hidden="true" />
                  <span>Filter</span>
                  <span v-if="runtimeFilter !== 'all'" class="badge badge-primary">{{ runtimeFilter }}</span>
                </button>
                <div v-if="filterPopoverOpen" class="ns-floating-popover ns-menu" role="menu">
                  <button
                    v-for="f in ([
                      { id: 'all', label: 'All runtimes' },
                      { id: 'framework', label: 'Frameworks only' },
                      { id: 'core', label: 'Core & CSS only' },
                    ] as const)"
                    :key="f.id"
                    type="button"
                    role="menuitemradio"
                    :aria-checked="runtimeFilter === f.id"
                    class="ns-menu-item"
                    @click="runtimeFilter = f.id; filterPopoverOpen = false"
                  >
                    <Check v-if="runtimeFilter === f.id" :size="14" aria-hidden="true" />
                    <span v-else style="width: 14px; display: inline-block" />
                    <span>{{ f.label }}</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="ns-table-scroll">
              <table class="ns-table">
                <thead>
                  <tr>
                    <th class="w-8" aria-label="Expand" />
                    <th>
                      <button type="button" class="ns-sort-btn" @click="toggleSort('pkg')">
                        Package <ArrowUpDown :size="12" />
                      </button>
                    </th>
                    <th>Framework</th>
                    <th>
                      <button type="button" class="ns-sort-btn" @click="toggleSort('version')">
                        Version <ArrowUpDown :size="12" />
                      </button>
                    </th>
                    <th>
                      <button type="button" class="ns-sort-btn" @click="toggleSort('size')">
                        Gzip Size <ArrowUpDown :size="12" />
                      </button>
                    </th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <template v-for="row in filteredSortedRows" :key="row.pkg">
                    <tr class="ns-table-row" @click="expandedRow = expandedRow === row.pkg ? null : row.pkg">
                      <td>
                        <ChevronDown
                          :size="14"
                          class="transition-transform"
                          :style="{ transform: expandedRow === row.pkg ? 'rotate(180deg)' : 'rotate(0deg)' }"
                        />
                      </td>
                      <td><code>{{ row.pkg }}</code></td>
                      <td>{{ row.runtime }}</td>
                      <td><code>{{ row.version }}</code></td>
                      <td class="tabular-nums">{{ row.sizeKb.toFixed(1) }} KB</td>
                      <td><span class="ns-status-pill">{{ row.status }}</span></td>
                    </tr>
                    <tr v-if="expandedRow === row.pkg" class="ns-table-expand">
                      <td colspan="6">
                        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span class="text-muted">Install command:</span>
                          <code>pnpm add {{ row.pkg }}</code>
                        </div>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3">
              <span class="text-xs text-muted">{{ filteredSortedRows.length }} packages · Click any row to expand</span>
              <Pagination v-model:page="page" :totalPages="10" :maxVisiblePages="3" />
            </div>
          </div>
        </template>

        <!-- Region-Aware Custom DatePicker -->
        <template v-else-if="kind === 'date-picker'">
          <div ref="datePickerWrapRef" class="ns-datepicker-anchor w-full max-w-xs stack stack-sm">
            <label for="ns-dp-input" class="text-sm font-medium">Release Date ({{ activeLocale }})</label>
            <button
              id="ns-dp-input"
              type="button"
              class="ns-dp-trigger input flex items-center justify-between w-full text-left"
              :aria-expanded="datePickerOpen"
              @click.stop="datePickerOpen = !datePickerOpen"
            >
              <span>{{ formattedDate }}</span>
              <CalendarIcon :size="16" class="text-muted" aria-hidden="true" />
            </button>

            <Transition name="ns-pop-fade">
              <div v-if="datePickerOpen" class="ns-dp-popover card shadow-lg p-3" role="dialog" aria-label="Choose date">
                <div class="flex items-center justify-between mb-2">
                  <button type="button" class="ns-icon-btn" aria-label="Previous month" @click="prevMonth">
                    <ChevronLeft :size="15" />
                  </button>
                  <span class="text-sm font-semibold">{{ monthNames[viewMonth] }} {{ viewYear }}</span>
                  <button type="button" class="ns-icon-btn" aria-label="Next month" @click="nextMonth">
                    <ChevronRight :size="15" />
                  </button>
                </div>
                <div class="ns-dp-grid mb-1">
                  <span v-for="wd in weekdayNames" :key="wd" class="ns-dp-weekday">{{ wd }}</span>
                </div>
                <div class="ns-dp-grid">
                  <button
                    v-for="(day, idx) in calendarDays"
                    :key="idx"
                    type="button"
                    class="ns-dp-day"
                    :class="{ 'is-selected': isSelectedDay(day), 'is-empty': !day }"
                    :disabled="!day"
                    @click="selectDay(day)"
                  >
                    {{ day ?? "" }}
                  </button>
                </div>
              </div>
            </Transition>
          </div>
        </template>

        <!-- Region-Aware TimePicker -->
        <template v-else-if="kind === 'time-picker'">
          <div class="w-full max-w-xs stack stack-sm">
            <label for="ns-tp-hour" class="text-sm font-medium">Release Time ({{ hourCycle }}h · {{ activeLocale }})</label>
            <div class="card p-3 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <Clock :size="16" class="text-muted" aria-hidden="true" />
                <select id="ns-tp-hour" v-model.number="selectedHour" class="select py-1 px-2 text-sm" aria-label="Hour">
                  <option v-for="h in 24" :key="h - 1" :value="h - 1">{{ String(h - 1).padStart(2, "0") }}</option>
                </select>
                <span>:</span>
                <select v-model.number="selectedMinute" class="select py-1 px-2 text-sm" aria-label="Minute">
                  <option v-for="m in [0, 15, 30, 45]" :key="m" :value="m">{{ String(m).padStart(2, "0") }}</option>
                </select>
              </div>
              <span class="text-sm font-semibold text-primary">{{ formattedTime }}</span>
            </div>
          </div>
        </template>

        <!-- Region-Aware DateTimePicker -->
        <template v-else-if="kind === 'datetime-picker'">
          <div class="w-full max-w-sm stack stack-sm">
            <label class="text-sm font-medium">Scheduled Publish ({{ activeLocale }})</label>
            <div class="card p-4 stack stack-sm">
              <div class="flex items-center justify-between text-sm">
                <span class="inline-flex items-center gap-1.5 font-medium">
                  <CalendarIcon :size="15" class="text-muted" /> {{ formattedDate }}
                </span>
                <span class="inline-flex items-center gap-1.5 font-medium">
                  <Clock :size="15" class="text-muted" /> {{ formattedTime }}
                </span>
              </div>
              <div class="text-xs text-muted">Formatted output: <code>{{ formattedDateTime }}</code></div>
            </div>
          </div>
        </template>

        <!-- Command -->
        <template v-else-if="kind === 'command'">
          <div class="w-full max-w-md card p-3 stack stack-sm">
            <Input v-model="commandQuery" label="Command Search" placeholder="Type a command..." />
            <div class="flex flex-col gap-1">
              <button
                v-for="item in commandItems"
                :key="item.id"
                type="button"
                class="btn btn-ghost justify-between text-sm"
              >
                <span>{{ item.label }}</span>
                <kbd class="text-xs text-muted">{{ item.shortcut }}</kbd>
              </button>
            </div>
          </div>
        </template>

        <!-- Inline Alert with Slots -->
        <template v-else-if="kind === 'alert'">
          <div class="w-full max-w-lg stack">
            <div class="alert ns-alert-showcase" :data-variant="alertVariant" role="status">
              <Info v-if="alertVariant === 'info'" :size="18" class="ns-alert-icon" />
              <CheckCircle2 v-else-if="alertVariant === 'success'" :size="18" class="ns-alert-icon" />
              <AlertTriangle v-else-if="alertVariant === 'warning'" :size="18" class="ns-alert-icon" />
              <XCircle v-else :size="18" class="ns-alert-icon" />
              <div class="ns-alert-body">
                <div class="font-semibold text-sm">Deployment Status ({{ alertVariant }})</div>
                <div class="text-xs text-muted">Custom header, body, and action slots supported across all frameworks.</div>
              </div>
              <Button size="sm" variant="outline">View Logs</Button>
            </div>
          </div>
        </template>

        <!-- Floating Toast Notifications -->
        <template v-else-if="kind === 'toast'">
          <div class="cluster">
            <Button variant="primary" size="sm" @click="triggerToast('info')">Info Toast</Button>
            <Button variant="outline" size="sm" @click="triggerToast('success')">Success Toast</Button>
            <Button variant="outline" size="sm" @click="triggerToast('warning')">Warning Toast</Button>
            <Button variant="danger" size="sm" @click="triggerToast('danger')">Danger Toast</Button>
          </div>
          <Teleport to="body">
            <div class="ns-toast-region" role="region" aria-label="Notifications">
              <TransitionGroup name="ns-toast-slide">
                <div
                  v-for="t in toasts"
                  :key="t.id"
                  class="ns-toast-item"
                  :data-variant="t.variant"
                  role="status"
                >
                  <Info v-if="t.variant === 'info'" :size="18" class="ns-toast-icon" />
                  <CheckCircle2 v-else-if="t.variant === 'success'" :size="18" class="ns-toast-icon" />
                  <AlertTriangle v-else-if="t.variant === 'warning'" :size="18" class="ns-toast-icon" />
                  <XCircle v-else :size="18" class="ns-toast-icon" />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-semibold">{{ t.title }}</div>
                    <div class="text-xs text-muted">{{ t.description }}</div>
                  </div>
                  <button
                    type="button"
                    class="ns-icon-btn"
                    aria-label="Dismiss notification"
                    @click="dismissToast(t.id)"
                  >
                    <X :size="14" />
                  </button>
                </div>
              </TransitionGroup>
            </div>
          </Teleport>
        </template>

        <!-- ThemeService -->
        <template v-else-if="kind === 'theme'">
          <div class="stack items-center">
            <div class="cluster" role="group" aria-label="Accent color presets">
              <button
                v-for="preset in accentPresets"
                :key="preset.hex"
                type="button"
                class="btn btn-sm"
                :class="accentHex === preset.hex ? 'btn-primary' : 'btn-outline'"
                @click="setAccent(preset.hex)"
              >
                {{ preset.name }}
              </button>
            </div>
            <p class="text-xs text-muted m-0">
              Active <code>--ns-primary</code>: <code>{{ accentHex }}</code>
            </p>
          </div>
        </template>

        <!-- IconRegistry (Fixed Real Custom SVG + Lucide Example) -->
        <template v-else-if="kind === 'icons'">
          <div class="cluster">
            <span class="card p-3 inline-flex items-center gap-2 text-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="text-primary">
                <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
              </svg>
              <code>fayso-spark</code> (Custom SVG)
            </span>
            <span class="card p-3 inline-flex items-center gap-2 text-sm">
              <Sparkles :size="18" /> Lucide Sparkles
            </span>
            <span class="card p-3 inline-flex items-center gap-2 text-sm">
              <Eye :size="18" /> Lucide Eye
            </span>
          </div>
        </template>
      </div>

      <!-- Compact Inline Controls Bar -->
      <div
        v-if="['button', 'input', 'switch', 'slider', 'select', 'drawer', 'tooltip', 'alert', 'date-picker', 'time-picker', 'datetime-picker'].includes(kind)"
        class="ui-preview-controls border-t px-5 py-3 flex flex-wrap items-center gap-4 text-xs"
      >
        <div v-if="kind === 'button'" class="flex flex-wrap items-center gap-1.5">
          <span class="text-muted font-medium mr-1">Variant:</span>
          <button
            v-for="v in (['primary', 'outline', 'ghost', 'danger'] as const)"
            :key="v"
            type="button"
            class="btn btn-sm"
            :class="variant === v ? 'btn-primary' : 'btn-outline'"
            @click="variant = v"
          >
            {{ v }}
          </button>
        </div>

        <div v-if="kind === 'button'" class="flex flex-wrap items-center gap-1.5">
          <span class="text-muted font-medium mr-1">Size:</span>
          <button
            v-for="s in (['sm', 'md', 'lg'] as const)"
            :key="s"
            type="button"
            class="btn btn-sm"
            :class="size === s ? 'btn-primary' : 'btn-outline'"
            @click="size = s"
          >
            {{ s }}
          </button>
        </div>

        <div v-if="kind === 'drawer'" class="flex flex-wrap items-center gap-1.5">
          <span class="text-muted font-medium mr-1">Side:</span>
          <button
            v-for="s in (['left', 'right', 'top', 'bottom'] as const)"
            :key="s"
            type="button"
            class="btn btn-sm"
            :class="drawerSide === s ? 'btn-primary' : 'btn-outline'"
            @click="drawerSide = s"
          >
            {{ s }}
          </button>
        </div>

        <div v-if="kind === 'tooltip'" class="flex flex-wrap items-center gap-3">
          <div class="flex items-center gap-1.5">
            <span class="text-muted font-medium">Position:</span>
            <button
              v-for="pos in (['top', 'bottom', 'left', 'right'] as const)"
              :key="pos"
              type="button"
              class="btn btn-sm"
              :class="tooltipPosition === pos ? 'btn-primary' : 'btn-outline'"
              @click="tooltipPosition = pos"
            >
              {{ pos }}
            </button>
          </div>
          <Switch v-model="tooltipArrow" label="Pointer arrow" />
        </div>

        <div v-if="kind === 'alert'" class="flex flex-wrap items-center gap-1.5">
          <span class="text-muted font-medium mr-1">Variant:</span>
          <button
            v-for="v in (['info', 'success', 'warning', 'danger'] as const)"
            :key="v"
            type="button"
            class="btn btn-sm"
            :class="alertVariant === v ? 'btn-primary' : 'btn-outline'"
            @click="alertVariant = v"
          >
            {{ v }}
          </button>
        </div>

        <div v-if="['date-picker', 'time-picker', 'datetime-picker'].includes(kind)" class="flex flex-wrap items-center gap-3">
          <label class="inline-flex items-center gap-2">
            <span class="text-muted font-medium">Region:</span>
            <select v-model="activeLocale" class="select py-1 px-2 text-xs">
              <option v-for="loc in localeOptions" :key="loc.value" :value="loc.value">{{ loc.label }}</option>
            </select>
          </label>
          <div v-if="kind !== 'date-picker'" class="flex items-center gap-1.5">
            <span class="text-muted font-medium">Clock:</span>
            <button type="button" class="btn btn-sm" :class="hourCycle === '12' ? 'btn-primary' : 'btn-outline'" @click="hourCycle = '12'">12h</button>
            <button type="button" class="btn btn-sm" :class="hourCycle === '24' ? 'btn-primary' : 'btn-outline'" @click="hourCycle = '24'">24h</button>
          </div>
        </div>

        <div v-if="['button', 'input', 'switch', 'slider', 'select'].includes(kind)" class="flex items-center gap-3">
          <Switch v-model="disabled" label="Disabled" />
          <Switch v-if="kind === 'button'" v-model="loading" label="Loading" />
        </div>
      </div>
    </div>

    <!-- CODE VIEW -->
    <div v-else class="ui-preview-code-wrap">
      <div class="code-tabs-header flex items-center overflow-x-auto border-b">
        <button
          v-for="fw in frameworkTabs"
          :key="fw.id"
          type="button"
          class="code-tab inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium"
          :class="{ active: activeFramework === fw.id }"
          @click="activeFramework = fw.id"
        >
          <span class="code-tab-icon" v-html="getFileIcon(fw.iconKey)" />
          {{ fw.label }}
        </button>
      </div>
      <div class="ui-preview-code" v-html="highlightedHtml" />
    </div>
  </section>
</template>

<style scoped>
.ui-preview {
  border: 1px solid var(--ns-border);
  border-radius: var(--ns-radius-lg, 12px);
  background: var(--ns-surface);
  margin-block: 1.5rem;
  overflow: visible;
}
.ui-preview-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding: 0.875rem 1.25rem;
  background: var(--ns-surface-alt);
  border-bottom: 1px solid var(--ns-border);
  border-start-start-radius: var(--ns-radius-lg, 12px);
  border-start-end-radius: var(--ns-radius-lg, 12px);
}
.ui-preview-header > .flex {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.ui-preview-tabs {
  display: inline-flex;
  align-items: center;
  background: var(--ns-surface);
  border: 1px solid var(--ns-border);
  border-radius: var(--ns-radius-md, 8px);
  overflow: hidden;
}
.ui-preview-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.4rem 0.75rem;
  font-size: 0.75rem;
  color: var(--ns-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  background: transparent;
  border: none;
  font-family: inherit;
  white-space: nowrap;
}
.ui-preview-tab + .ui-preview-tab {
  border-left: 1px solid var(--ns-border);
}
.ui-preview-tab:hover {
  color: var(--ns-text);
}
.ui-preview-tab.active {
  color: var(--ns-primary);
  background: var(--ns-surface-alt);
  font-weight: 600;
}
.ui-preview-stage {
  background: var(--ns-bg);
  border-end-start-radius: var(--ns-radius-lg, 12px);
  border-end-end-radius: var(--ns-radius-lg, 12px);
}
.ui-preview-code-wrap {
  overflow: hidden;
  border-end-start-radius: var(--ns-radius-lg, 12px);
  border-end-end-radius: var(--ns-radius-lg, 12px);
}
.ui-preview-stage > div:first-child {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  min-height: 12rem;
  padding: 1.75rem 1.5rem;
}
.ui-preview-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.25rem;
  padding: 0.875rem 1.25rem;
  background: var(--ns-surface-alt);
  border-top: 1px solid var(--ns-border);
  border-end-start-radius: var(--ns-radius-lg, 12px);
  border-end-end-radius: var(--ns-radius-lg, 12px);
}
.ui-preview-controls > div,
.ui-preview-controls .flex {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}
.ns-dt-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}
.ns-dt-search {
  flex: 1 1 14rem;
}
.ns-alert-showcase {
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.875rem;
}
.ns-alert-icon {
  flex-shrink: 0;
  margin-block-start: 0.125rem;
}
.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.4rem 0.65rem;
  font-size: 0.75rem;
  border-radius: var(--ns-radius-sm, 6px);
  color: var(--ns-muted);
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--ns-border);
  font-family: inherit;
  white-space: nowrap;
}
.copy-btn:hover {
  color: var(--ns-text);
  background: var(--ns-surface);
}
.code-tabs-header {
  display: flex;
  align-items: center;
  overflow-x: auto;
  background: var(--ns-surface-alt);
  border-bottom: 1px solid var(--ns-border);
}
.code-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ns-muted);
  cursor: pointer;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  font-family: inherit;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.15s ease;
}
.code-tab:hover {
  color: var(--ns-text);
}
.code-tab.active {
  color: var(--ns-text);
  border-bottom-color: var(--ns-primary);
  background: var(--ns-surface);
}
.code-tab-icon {
  display: inline-flex;
  align-items: center;
  line-height: 0;
}
.ui-preview-code :deep(pre) {
  margin: 0;
  padding: 1rem 1.25rem;
  font-size: 0.8125rem;
  line-height: 1.75;
  overflow-x: auto;
  border: none;
  border-radius: 0;
  background: var(--ns-surface) !important;
}
.ui-preview-code :deep(code) {
  font-family: var(--ns-font-mono);
  background: transparent !important;
}
.ui-preview-code :deep(.shiki) {
  background: transparent !important;
}

/* Showcase-only accordion chevron & sort button helpers (component styles live in @fayso/nostyle-css) */
.ns-accordion-chevron {
  color: var(--ns-muted);
  flex-shrink: 0;
  transition: rotate 0.2s ease;
}
.ns-accordion-item[open] > .ns-accordion-trigger .ns-accordion-chevron {
  rotate: 90deg;
  color: var(--ns-primary);
}
.ns-sort-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: transparent;
  border: none;
  padding: 0;
  font: inherit;
  color: inherit;
  text-transform: inherit;
  letter-spacing: inherit;
  cursor: pointer;
}
.ns-sort-btn:hover {
  color: var(--ns-text);
}
.ns-table-row { cursor: pointer; }
.ns-table-expand td {
  background: color-mix(in srgb, var(--ns-surface-alt) 60%, transparent);
  padding: 0.65rem 1rem;
}
.ns-pop-fade-enter-active,
.ns-pop-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.ns-pop-fade-enter-from,
.ns-pop-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

<!-- Vue Transition hooks for Teleported Drawer -->
<style>
.ns-drawer-panel { transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
.ns-slide-right-enter-active, .ns-slide-right-leave-active,
.ns-slide-left-enter-active, .ns-slide-left-leave-active,
.ns-slide-top-enter-active, .ns-slide-top-leave-active,
.ns-slide-bottom-enter-active, .ns-slide-bottom-leave-active {
  transition: opacity 0.25s ease;
}
.ns-slide-right-enter-from, .ns-slide-right-leave-to { opacity: 0; }
.ns-slide-right-enter-from .ns-drawer-right, .ns-slide-right-leave-to .ns-drawer-right { transform: translateX(100%); }
.ns-slide-left-enter-from, .ns-slide-left-leave-to { opacity: 0; }
.ns-slide-left-enter-from .ns-drawer-left, .ns-slide-left-leave-to .ns-drawer-left { transform: translateX(-100%); }
.ns-slide-top-enter-from, .ns-slide-top-leave-to { opacity: 0; }
.ns-slide-top-enter-from .ns-drawer-top, .ns-slide-top-leave-to .ns-drawer-top { transform: translateY(-100%); }
.ns-slide-bottom-enter-from, .ns-slide-bottom-leave-to { opacity: 0; }
.ns-slide-bottom-enter-from .ns-drawer-bottom, .ns-slide-bottom-leave-to .ns-drawer-bottom { transform: translateY(100%); }
</style>
