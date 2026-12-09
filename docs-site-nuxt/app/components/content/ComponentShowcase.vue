<script setup lang="ts">
import {
  Check,
  Code2,
  Copy,
  Eye,
  SlidersHorizontal,
  Sparkles,
} from "@lucide/vue";
import {
  NsButton,
  NsDialog,
  NsInput,
  NsPagination,
  NsSelect,
  NsSwitch,
  NsTabs,
} from "@nostyle/vue";
import { detectLang, highlightCode } from "~/composables/useShiki";
import {
  buildShowcaseSnippet,
  type FrameworkKey,
  type ShowcaseKind,
} from "~/composables/useShowcaseSnippets";

type ViewMode = "preview" | "code" | "playground";

const props = withDefaults(
  defineProps<{
    kind: ShowcaseKind;
    title?: string;
    description?: string;
    defaultMode?: ViewMode;
  }>(),
  {
    title: "",
    description: "",
    defaultMode: "preview",
  },
);

const activeView = ref<ViewMode>(props.defaultMode);
const activeFramework = ref<FrameworkKey>("vue");
const copied = ref(false);
const highlightedHtml = ref("");

// Shared interactive playground state
const variant = ref<"primary" | "outline" | "ghost" | "danger">("primary");
const size = ref<"sm" | "md" | "lg">("md");
const disabled = ref(false);
const loading = ref(false);
const label = ref("Deploy Workspace");
const placeholder = ref("fayso-production");
const hint = ref("Bound live via @nostyle/core");
const errorText = ref("");
const switchChecked = ref(true);
const selectedValue = ref("react");
const dialogOpen = ref(false);
const drawerOpen = ref(false);
const drawerSide = ref<"left" | "right">("right");
const popoverOpen = ref(false);
const activeTab = ref("overview");
const page = ref(1);
const dateValue = ref("2026-12-09");
const commandQuery = ref("");
const toastMessage = ref<{ variant: string; text: string } | null>(null);
const accentHex = ref("#2563eb");

const accentPresets = [
  { name: "Ocean", hex: "#1d4ed8" },
  { name: "Emerald", hex: "#047857" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Rose", hex: "#e11d48" },
];

const selectOptions = [
  { value: "react", label: "React (@nostyle/react)" },
  { value: "vue", label: "Vue 3 (@nostyle/vue)" },
  { value: "svelte", label: "Svelte (@nostyle/svelte)" },
  { value: "solid", label: "SolidJS (@nostyle/solid)" },
  { value: "angular", label: "Angular (@nostyle/angular)" },
];

const tabItems = [
  { value: "overview", label: "Overview", content: "Framework-agnostic headless state machine from @nostyle/core." },
  { value: "tokens", label: "Tokens", content: "Uses CSS @layer and color-mix() for zero-specificity styling." },
  { value: "a11y", label: "Accessibility", content: "Roving tabindex, keyboard navigation, and WCAG 2.1 AA contrast." },
];

const accordionItems = [
  { value: "item-1", title: "Tree-shakeable subpath exports", content: "Import only the components you use from @nostyle/*." },
  { value: "item-2", title: "Strict TypeScript contracts", content: "Every component and state machine ships complete .d.ts definitions." },
  { value: "item-3", title: "Native Web Standards", content: "Built on <dialog>, [popover], <details>, and light-dark()." },
];

const tableColumns = [
  { key: "pkg", label: "Package" },
  { key: "runtime", label: "Framework" },
  { key: "status", label: "Status" },
];

const tableRows = [
  { pkg: "@fayso/nostyle-css", runtime: "CSS", status: "Published" },
  { pkg: "@nostyle/core", runtime: "Headless TS", status: "Published" },
  { pkg: "@nostyle/react", runtime: "React 18/19+", status: "Published" },
  { pkg: "@nostyle/vue", runtime: "Vue 3.4+", status: "Published" },
  { pkg: "@nostyle/elements", runtime: "Lit 3", status: "Published" },
];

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

function triggerToast(kind: "info" | "success" | "warning" | "danger") {
  const labels = {
    info: "Syncing workspace tokens...",
    success: "Theme tokens updated!",
    warning: "Approaching CSS budget threshold.",
    danger: "Action requires confirmation.",
  };
  toastMessage.value = { variant: kind, text: labels[kind] };
}

const frameworkTabs: { id: FrameworkKey; label: string; lang: string }[] = [
  { id: "vue", label: "Vue", lang: "vue" },
  { id: "react", label: "React", lang: "tsx" },
  { id: "svelte", label: "Svelte", lang: "svelte" },
  { id: "solid", label: "Solid", lang: "tsx" },
  { id: "angular", label: "Angular", lang: "ts" },
  { id: "html", label: "Lit / HTML", lang: "html" },
];

const generatedCode = computed(() =>
  buildShowcaseSnippet({
    kind: props.kind as ShowcaseKind,
    framework: activeFramework.value,
    variant: variant.value,
    size: size.value,
    disabled: disabled.value,
    loading: loading.value,
    label: label.value,
    placeholder: placeholder.value,
    hint: hint.value,
    switchChecked: switchChecked.value,
    selectedValue: selectedValue.value,
    drawerSide: drawerSide.value,
    accentHex: accentHex.value,
  }),
);

async function refreshHighlight() {
  const fwMeta = frameworkTabs.find((f) => f.id === activeFramework.value);
  highlightedHtml.value = await highlightCode(
    generatedCode.value,
    detectLang(fwMeta?.lang ?? "ts"),
  );
}

watch([generatedCode, activeFramework, activeView], () => {
  if (activeView.value === "code") {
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
  <section class="showcase rounded-lg border my-6 overflow-hidden">
    <!-- Header bar -->
    <div class="showcase-header flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b">
      <div class="min-w-0">
        <div v-if="title" class="font-semibold text-sm">{{ title }}</div>
        <div v-if="description" class="text-xs text-muted">{{ description }}</div>
      </div>

      <!-- Mode Switcher (Preview | Code | Playground) -->
      <div class="showcase-tablist" role="tablist" aria-label="Component view mode">
        <button
          type="button"
          role="tab"
          class="showcase-tab inline-flex items-center gap-1.5 text-xs font-medium"
          :aria-selected="activeView === 'preview'"
          @click="activeView = 'preview'"
        >
          <Eye :size="14" aria-hidden="true" />
          Preview
        </button>
        <button
          type="button"
          role="tab"
          class="showcase-tab inline-flex items-center gap-1.5 text-xs font-medium"
          :aria-selected="activeView === 'code'"
          @click="activeView = 'code'"
        >
          <Code2 :size="14" aria-hidden="true" />
          Code
        </button>
        <button
          type="button"
          role="tab"
          class="showcase-tab inline-flex items-center gap-1.5 text-xs font-medium"
          :aria-selected="activeView === 'playground'"
          @click="activeView = 'playground'"
        >
          <SlidersHorizontal :size="14" aria-hidden="true" />
          Playground
        </button>
      </div>
    </div>

    <!-- PREVIEW PANEL -->
    <div
      role="tabpanel"
      :hidden="activeView !== 'preview' && activeView !== 'playground'"
      class="showcase-preview-wrap"
    >
      <div class="showcase-preview p-6 flex flex-col items-center justify-center gap-4 min-h-36">
        <!-- Button -->
        <template v-if="kind === 'button'">
          <div class="cluster">
            <NsButton :variant="variant" :size="size" :disabled="disabled" :loading="loading">
              {{ label }}
            </NsButton>
            <NsButton variant="outline" :size="size" :disabled="disabled">
              Secondary
            </NsButton>
          </div>
        </template>

        <!-- Input -->
        <template v-else-if="kind === 'input'">
          <div class="w-full max-w-sm">
            <NsInput
              v-model="placeholder"
              :label="label"
              :hint="hint"
              :error="errorText || undefined"
              :disabled="disabled"
            />
          </div>
        </template>

        <!-- Switch -->
        <template v-else-if="kind === 'switch'">
          <NsSwitch v-model="switchChecked" :label="label" :disabled="disabled" />
        </template>

        <!-- Select -->
        <template v-else-if="kind === 'select'">
          <div class="w-full max-w-sm">
            <NsSelect
              v-model="selectedValue"
              :label="label"
              :options="selectOptions"
              :disabled="disabled"
            />
          </div>
        </template>

        <!-- Dialog -->
        <template v-else-if="kind === 'dialog'">
          <NsButton variant="primary" @click="dialogOpen = true">Open Native &lt;dialog&gt;</NsButton>
          <NsDialog v-model:open="dialogOpen" title="Deploy Confirmation">
            <p class="text-sm text-muted">
              Rendered in the browser top-layer using <code>@nostyle/core</code>.
            </p>
            <div class="flex justify-end gap-2 mt-4">
              <NsButton variant="outline" @click="dialogOpen = false">Cancel</NsButton>
              <NsButton variant="primary" @click="dialogOpen = false">Confirm</NsButton>
            </div>
          </NsDialog>
        </template>

        <!-- Drawer -->
        <template v-else-if="kind === 'drawer'">
          <NsButton variant="primary" @click="drawerOpen = true">Open {{ drawerSide }} Drawer</NsButton>
          <NsDialog v-model:open="drawerOpen" :title="`Workspace Inspector (${drawerSide})`">
            <p class="text-sm text-muted">Accessible slide-over panel with Escape &amp; backdrop dismiss.</p>
          </NsDialog>
        </template>

        <!-- Popover -->
        <template v-else-if="kind === 'popover'">
          <div class="relative inline-block">
            <NsButton variant="outline" @click="popoverOpen = !popoverOpen">
              {{ popoverOpen ? "Close Popover" : "Toggle Popover" }}
            </NsButton>
            <div v-if="popoverOpen" class="card p-4 shadow-lg mt-2 max-w-xs">
              <div class="font-semibold text-sm mb-1">Anchored Popover</div>
              <p class="text-xs text-muted m-0">Keyboard dismissible and token-styled.</p>
            </div>
          </div>
        </template>

        <!-- Tabs -->
        <template v-else-if="kind === 'tabs'">
          <div class="w-full max-w-lg">
            <NsTabs v-model="activeTab" ariaLabel="Component tabs demo" :items="tabItems" />
          </div>
        </template>

        <!-- Accordion -->
        <template v-else-if="kind === 'accordion'">
          <div class="w-full max-w-lg stack stack-sm">
            <details
              v-for="item in accordionItems"
              :key="item.value"
              class="card p-3"
              :open="item.value === 'item-1'"
            >
              <summary class="font-medium text-sm cursor-pointer">{{ item.title }}</summary>
              <p class="text-sm text-muted mt-2 mb-0">{{ item.content }}</p>
            </details>
          </div>
        </template>

        <!-- DataTable & Pagination -->
        <template v-else-if="kind === 'data-table'">
          <div class="w-full stack">
            <div class="overflow-x-auto rounded border">
              <table class="table w-full text-sm">
                <thead>
                  <tr>
                    <th v-for="col in tableColumns" :key="col.key">{{ col.label }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in tableRows" :key="row.pkg">
                    <td><code>{{ row.pkg }}</code></td>
                    <td>{{ row.runtime }}</td>
                    <td><span class="badge">{{ row.status }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <NsPagination v-model:page="page" :totalPages="5" />
          </div>
        </template>

        <!-- DatePicker -->
        <template v-else-if="kind === 'date-picker'">
          <div class="w-full max-w-sm stack stack-sm">
            <label for="showcase-date" class="text-sm font-medium">Release Date</label>
            <input id="showcase-date" v-model="dateValue" type="date" class="input" />
          </div>
        </template>

        <!-- Command -->
        <template v-else-if="kind === 'command'">
          <div class="w-full max-w-md card p-3 stack stack-sm">
            <NsInput v-model="commandQuery" label="Command Search" placeholder="Type a command..." />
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

        <!-- Toast -->
        <template v-else-if="kind === 'toast'">
          <div class="stack items-center">
            <div class="cluster">
              <NsButton variant="primary" size="sm" @click="triggerToast('info')">Info</NsButton>
              <NsButton variant="outline" size="sm" @click="triggerToast('success')">Success</NsButton>
              <NsButton variant="outline" size="sm" @click="triggerToast('warning')">Warning</NsButton>
              <NsButton variant="danger" size="sm" @click="triggerToast('danger')">Danger</NsButton>
            </div>
            <div v-if="toastMessage" class="alert" :data-variant="toastMessage.variant">
              {{ toastMessage.text }}
            </div>
          </div>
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

        <!-- Icons -->
        <template v-else-if="kind === 'icons'">
          <div class="cluster">
            <span class="card p-3 inline-flex items-center gap-2 text-sm">
              <Sparkles :size="18" /> Sparkles
            </span>
            <span class="card p-3 inline-flex items-center gap-2 text-sm">
              <Eye :size="18" /> Eye
            </span>
            <span class="card p-3 inline-flex items-center gap-2 text-sm">
              <Code2 :size="18" /> Code2
            </span>
          </div>
        </template>
      </div>

      <!-- LIVE PLAYGROUND CONTROLS (visible when activeView === 'playground') -->
      <div
        v-if="activeView === 'playground'"
        class="showcase-controls border-t px-4 py-4 grid-auto gap-4"
      >
        <div v-if="kind === 'button'" class="stack stack-sm">
          <label class="text-xs font-semibold text-muted">Variant</label>
          <div class="cluster">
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
        </div>

        <div v-if="kind === 'button'" class="stack stack-sm">
          <label class="text-xs font-semibold text-muted">Size</label>
          <div class="cluster">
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
        </div>

        <div v-if="kind === 'drawer'" class="stack stack-sm">
          <label class="text-xs font-semibold text-muted">Drawer Side</label>
          <div class="cluster">
            <button type="button" class="btn btn-sm" :class="drawerSide === 'left' ? 'btn-primary' : 'btn-outline'" @click="drawerSide = 'left'">Left</button>
            <button type="button" class="btn btn-sm" :class="drawerSide === 'right' ? 'btn-primary' : 'btn-outline'" @click="drawerSide = 'right'">Right</button>
          </div>
        </div>

        <div v-if="['button', 'input', 'switch', 'select'].includes(kind)" class="stack stack-sm">
          <NsInput v-model="label" label="Label" />
        </div>

        <div v-if="['button', 'input', 'switch', 'select'].includes(kind)" class="cluster items-center">
          <NsSwitch v-model="disabled" label="Disabled" />
          <NsSwitch v-if="kind === 'button'" v-model="loading" label="Loading" />
        </div>
      </div>
    </div>

    <!-- CODE PANEL -->
    <div role="tabpanel" :hidden="activeView !== 'code'" class="showcase-code">
      <div class="showcase-code-bar flex items-center justify-between border-b px-3">
        <div class="showcase-tablist" role="tablist" aria-label="Framework code snippet">
          <button
            v-for="fw in frameworkTabs"
            :key="fw.id"
            type="button"
            role="tab"
            class="showcase-tab text-xs font-medium"
            :aria-selected="activeFramework === fw.id"
            @click="activeFramework = fw.id"
          >
            {{ fw.label }}
          </button>
        </div>
        <button
          type="button"
          class="copy-btn inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded"
          @click="copyCode"
        >
          <Check v-if="copied" :size="13" aria-hidden="true" />
          <Copy v-else :size="13" aria-hidden="true" />
          {{ copied ? "Copied" : "Copy" }}
        </button>
      </div>
      <div class="showcase-code-body" v-html="highlightedHtml" />
    </div>
  </section>
</template>

<style scoped>
.showcase {
  border-color: var(--ns-border);
  background: var(--ns-surface);
}
.showcase-header,
.showcase-code-bar {
  background: var(--ns-surface-alt);
  border-color: var(--ns-border);
}
.showcase-preview {
  background: var(--ns-surface);
}
.showcase-controls {
  background: var(--ns-surface-alt);
  border-color: var(--ns-border);
}
.showcase-tablist {
  display: flex;
  overflow-x: auto;
  gap: 0.25rem;
}
.showcase-tab {
  position: relative;
  flex: none;
  background: transparent;
  border: none;
  padding: 0.5rem 0.75rem;
  color: var(--ns-muted);
  cursor: pointer;
  white-space: nowrap;
}
.showcase-tab:hover {
  color: var(--ns-text);
}
.showcase-tab[aria-selected="true"] {
  color: var(--ns-primary);
}
.showcase-tab[aria-selected="true"]::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  border-block-end: 2px solid var(--ns-primary);
}
.copy-btn {
  background: var(--ns-surface);
  border: 1px solid var(--ns-border);
  color: var(--ns-text);
  cursor: pointer;
}
.showcase-code-body :deep(pre.shiki) {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;
  font-size: 0.8125rem;
  line-height: 1.55;
  border-radius: 0;
}
</style>
