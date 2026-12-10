<script setup lang="ts">
import { ref, watch } from "vue";
import {
  Alert,
  Button,
  Dialog,
  Input,
  Pagination,
  Select,
  Switch,
  Tabs
} from "@nostyle/vue";

const workspaceName = ref("acme-cloud");
const notifications = ref(true);
const framework = ref("react");
const activeTab = ref("general");
const dialogOpen = ref(false);
const page = ref(2);
const accentHex = ref("#2563eb");

const accentPresets = [
  { name: "Ocean", hex: "#1d4ed8" },
  { name: "Emerald", hex: "#047857" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Rose", hex: "#e11d48" }
];

const frameworkOptions = [
  { value: "react", label: "React (@nostyle/react)" },
  { value: "vue", label: "Vue 3 (@nostyle/vue)" },
  { value: "svelte", label: "Svelte (@nostyle/svelte)" },
  { value: "solid", label: "SolidJS (@nostyle/solid)" },
  { value: "angular", label: "Angular (@nostyle/angular)" }
];

const tabItems = [
  {
    value: "general",
    label: "General",
    content: "Configure your workspace slug, default deployment target, and environment settings."
  },
  {
    value: "notifications",
    label: "Notifications",
    content: "Manage Slack, webhook, and email alerts for production deployments and build events."
  },
  {
    value: "access",
    label: "Access",
    content: "Control team member permissions, SSO enforcement, and API token expiration policies."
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
          Powered live by <code>@nostyle/vue</code> and <code>@nostyle/core</code>
        </p>
      </div>
      <div class="cluster" role="group" aria-label="Accent color presets">
        <Button
          v-for="preset in accentPresets"
          :key="preset.hex"
          size="sm"
          :variant="accentHex === preset.hex ? 'primary' : 'outline'"
          @click="accentHex = preset.hex"
        >
          {{ preset.name }}
        </Button>
      </div>
    </div>

    <Tabs
      v-model="activeTab"
      ariaLabel="UIKit showcase tabs"
      :items="tabItems"
    />

    <div class="grid-auto gap-6">
      <div class="stack">
        <Input
          v-model="workspaceName"
          label="Workspace Slug"
          hint="Lowercase letters, numbers, and hyphens only."
          required
        />
        <Select
          v-model="framework"
          label="Target Framework"
          :options="frameworkOptions"
        />
        <Switch v-model="notifications" label="Enable real-time notifications" />
      </div>

      <div class="stack justify-between">
        <Alert
          variant="info"
          :title="`Selected: ${framework} · ${workspaceName || 'untitled'}`"
        >
          <span class="text-sm text-muted">
            Notifications: {{ notifications ? "Enabled" : "Muted" }}
          </span>
        </Alert>

        <div class="cluster">
          <Button variant="primary" @click="dialogOpen = true">
            Deploy Release
          </Button>
          <NuxtLink to="/docs/uikit/overview" class="btn btn-outline">
            Explore UIKit Docs
          </NuxtLink>
        </div>

        <Pagination v-model:page="page" :total-pages="8" />
      </div>
    </div>

    <Dialog v-model:open="dialogOpen" title="Deploy Production Release">
      <p class="text-sm text-muted mb-4">
        Publish the current workspace configuration for
        <strong>{{ workspaceName || "acme-cloud" }}</strong> to all active regions?
        You can roll back to a previous release at any time.
      </p>
      <div class="cluster justify-end">
        <Button variant="outline" @click="dialogOpen = false">Cancel</Button>
        <Button variant="primary" @click="dialogOpen = false">Confirm Deploy</Button>
      </div>
    </Dialog>
  </div>
</template>
