<script setup lang="ts">
import { ref, watch } from "vue";
import {
  NsButton,
  NsDialog,
  NsInput,
  NsPagination,
  NsSelect,
  NsSwitch,
  NsTabs
} from "@fayso/ui-vue";

const workspaceName = ref("fayso-app");
const notifications = ref(true);
const framework = ref("react");
const activeTab = ref("preview");
const dialogOpen = ref(false);
const page = ref(2);
const accentHex = ref("#2563eb");

const accentPresets = [
  { name: "Ocean", hex: "#2563eb" },
  { name: "Emerald", hex: "#059669" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Rose", hex: "#e11d48" }
];

const frameworkOptions = [
  { value: "react", label: "React (@fayso/ui-react)" },
  { value: "vue", label: "Vue 3 (@fayso/ui-vue)" },
  { value: "svelte", label: "Svelte (@fayso/ui-svelte)" },
  { value: "solid", label: "SolidJS (@fayso/ui-solid)" },
  { value: "angular", label: "Angular (@fayso/ui-angular)" }
];

const tabItems = [
  {
    value: "preview",
    label: "Live UIKit",
    content: "All controls below are rendered with @fayso/ui-vue + @fayso/nostyle-css."
  },
  {
    value: "tokens",
    label: "color-mix() Tokens",
    content: "Changing --ns-primary dynamically updates hover, soft, border, and focus ring tokens."
  },
  {
    value: "a11y",
    label: "Web Standards",
    content: "Native <dialog> top-layer, roving tabindex, explicit for/id labels, and 44px touch targets."
  }
];

watch(accentHex, (hex) => {
  if (typeof document !== "undefined") {
    document.documentElement.style.setProperty("--ns-primary", hex);
  }
});
</script>

<template>
  <div class="card p-6 stack stack-lg cq">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 class="text-lg font-bold m-0">Interactive UIKit &amp; Theme Studio</h3>
        <p class="text-sm text-muted m-0">
          Powered live by <code>@fayso/ui-vue</code> and <code>@fayso/ui-core</code>
        </p>
      </div>
      <div class="cluster" role="group" aria-label="Accent color presets">
        <button
          v-for="preset in accentPresets"
          :key="preset.hex"
          type="button"
          class="btn btn-sm"
          :class="accentHex === preset.hex ? 'btn-primary' : 'btn-outline'"
          @click="accentHex = preset.hex"
        >
          {{ preset.name }}
        </button>
      </div>
    </div>

    <NsTabs
      v-model="activeTab"
      aria-label="UIKit showcase tabs"
      :items="tabItems"
    />

    <div class="grid-auto gap-6">
      <div class="stack">
        <NsInput
          v-model="workspaceName"
          label="Workspace Slug"
          hint="Live bound via @fayso/ui-vue"
          required
        />
        <NsSelect
          v-model="framework"
          label="Target Framework"
          :options="frameworkOptions"
        />
        <NsSwitch v-model="notifications" label="Enable real-time notifications" />
      </div>

      <div class="stack justify-between">
        <div class="alert" data-variant="info">
          <div class="stack stack-sm">
            <div class="font-semibold text-sm">
              Selected: {{ framework }} · {{ workspaceName || "untitled" }}
            </div>
            <div class="text-sm text-muted">
              Notifications: {{ notifications ? "Enabled" : "Muted" }}
            </div>
          </div>
        </div>

        <div class="cluster">
          <NsButton variant="primary" @click="dialogOpen = true">
            Open Native &lt;dialog&gt;
          </NsButton>
          <NuxtLink to="/docs/uikit-overview" class="btn btn-outline">
            Explore UIKit Docs
          </NuxtLink>
        </div>

        <NsPagination v-model:page="page" :total-pages="8" />
      </div>
    </div>

    <NsDialog v-model:open="dialogOpen" title="Native Top-Layer Dialog">
      <p class="text-sm text-muted mb-4">
        Opened with <code>showModal()</code>, <code>closedby="any"</code>, and
        <code>@starting-style</code> transitions from <code>@fayso/nostyle-css</code>.
      </p>
      <div class="cluster justify-end">
        <NsButton variant="secondary" @click="dialogOpen = false">Close</NsButton>
      </div>
    </NsDialog>
  </div>
</template>
