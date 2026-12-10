export type ShowcaseKind =
  | "button"
  | "input"
  | "switch"
  | "slider"
  | "select"
  | "dialog"
  | "drawer"
  | "popover"
  | "tooltip"
  | "tabs"
  | "accordion"
  | "data-table"
  | "date-picker"
  | "time-picker"
  | "datetime-picker"
  | "command"
  | "alert"
  | "toast"
  | "theme"
  | "icons";

export type FrameworkKey =
  | "vue"
  | "react"
  | "svelte"
  | "solid"
  | "angular"
  | "html";

export interface SnippetParams {
  kind: ShowcaseKind;
  framework: FrameworkKey;
  variant: string;
  size: string;
  disabled: boolean;
  loading: boolean;
  label: string;
  placeholder: string;
  hint: string;
  switchChecked: boolean;
  sliderValue: number;
  selectedValue: string;
  drawerSide: string;
  tooltipPosition: string;
  tooltipArrow: boolean;
  locale: string;
  hourCycle: string;
  accentHex: string;
}

export function buildShowcaseSnippet(p: SnippetParams): string {
  const { kind, framework: fw } = p;
  const disAttr = p.disabled ? " disabled" : "";
  const closeScript = "</" + "script>";

  if (fw === "html") {
    const cdn = `<!-- CDN Import -->\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fayso/nostyle-css/dist/nostyle.css" />\n<script type="module">\n  import { defineNoStyleElements } from "https://esm.sh/@nostyle/elements";\n  defineNoStyleElements();\n${closeScript}\n\n`;
    const tagMap: Record<ShowcaseKind, string> = {
      button: `<ns-button variant="${p.variant}" size="${p.size}"${disAttr}>${p.label}</ns-button>`,
      input: `<ns-input label="${p.label}" placeholder="${p.placeholder}"${disAttr}></ns-input>`,
      switch: `<ns-switch${p.switchChecked ? " checked" : ""}${disAttr}>${p.label}</ns-switch>`,
      slider: `<ns-slider value="${p.sliderValue}" min="0" max="100" step="5"${disAttr}></ns-slider>`,
      select: `<ns-select label="${p.label}" value="${p.selectedValue}"${disAttr}></ns-select>`,
      dialog: `<ns-button variant="primary" onclick="dlg.open = true">Open Dialog</ns-button>\n<ns-dialog id="dlg" heading="Deploy Confirmation">\n  <span slot="header">Custom Header</span>\n  <p>Ready to publish changes.</p>\n  <div slot="footer">\n    <ns-button variant="outline">Cancel</ns-button>\n    <ns-button variant="primary">Confirm</ns-button>\n  </div>\n</ns-dialog>`,
      drawer: `<ns-drawer open side="${p.drawerSide}" heading="Workspace Inspector">\n  <span slot="header">Inspector</span>\n  <p>Slide-over content.</p>\n  <div slot="footer"><ns-button variant="primary">Save</ns-button></div>\n</ns-drawer>`,
      popover: `<ns-popover>\n  <ns-button slot="trigger" variant="outline">Inspect</ns-button>\n  <p>Floating anchored content.</p>\n</ns-popover>`,
      tooltip: `<ns-tooltip position="${p.tooltipPosition}" arrow="${p.tooltipArrow}" content="Keyboard accessible hint">\n  <ns-button variant="outline">Hover or Focus</ns-button>\n</ns-tooltip>`,
      tabs: `<ns-tabs></ns-tabs>`,
      accordion: `<ns-accordion></ns-accordion>`,
      "data-table": `<ns-datatable></ns-datatable>`,
      "date-picker": `<ns-datepicker locale="${p.locale}"></ns-datepicker>`,
      "time-picker": `<ns-timepicker locale="${p.locale}" hour-cycle="${p.hourCycle}"></ns-timepicker>`,
      "datetime-picker": `<ns-datetimepicker locale="${p.locale}" hour-cycle="${p.hourCycle}"></ns-datetimepicker>`,
      command: `<ns-command></ns-command>`,
      alert: `<ns-alert variant="info" heading="Deployment Ready">\n  <span slot="actions"><ns-button size="sm">View Logs</ns-button></span>\n  All edge regions synced.\n</ns-alert>`,
      toast: `<ns-toast-region></ns-toast-region>`,
      theme: `<ns-button onclick="document.documentElement.dataset.theme = 'dark'">Toggle Theme</ns-button>`,
      icons: `<ns-icon name="brand-spark" size="20"></ns-icon>`,
    };
    return cdn + tagMap[kind];
  }

  if (kind === "button") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { Button } from "@nostyle/vue";\n${closeScript}\n\n<template>\n  <Button variant="${p.variant}" size="${p.size}"${disAttr}${p.loading ? " loading" : ""}>${p.label}</Button>\n</template>`;
    if (fw === "react") return `import { Button } from "@nostyle/react";\n\nexport function Demo() {\n  return <Button variant="${p.variant}" size="${p.size}"${disAttr}${p.loading ? " loading" : ""}>${p.label}</Button>;\n}`;
    if (fw === "svelte") return `<script lang="ts">\n  import { Button } from "@nostyle/svelte";\n${closeScript}\n\n<Button variant="${p.variant}" size="${p.size}"${disAttr}>${p.label}</Button>`;
    if (fw === "solid") return `import { Button } from "@nostyle/solid";\n\nexport function Demo() {\n  return <Button variant="${p.variant}" size="${p.size}"${disAttr}>${p.label}</Button>;\n}`;
    return `import { ChangeDetectionStrategy, Component } from "@angular/core";\nimport { Button } from "@nostyle/angular";\n\n@Component({\n  standalone: true,\n  imports: [Button],\n  changeDetection: ChangeDetectionStrategy.OnPush,\n  template: \`<ns-button variant="${p.variant}" size="${p.size}">${p.label}</ns-button>\`,\n})\nexport class DemoComponent {}`;
  }

  if (kind === "select") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { Select } from "@nostyle/vue";\nconst value = ref("${p.selectedValue}");\n${closeScript}\n\n<template>\n  <Select v-model="value" label="${p.label}" :options="options"${disAttr} />\n</template>`;
    if (fw === "react") return `import { Select } from "@nostyle/react";\n\nexport function Demo() {\n  return <Select value="${p.selectedValue}" label="${p.label}" options={options}${disAttr} />;\n}`;
    if (fw === "svelte") return `<script lang="ts">\n  import { Select } from "@nostyle/svelte";\n  let value = $state("${p.selectedValue}");\n${closeScript}\n\n<Select bind:value label="${p.label}" {options}${disAttr} />`;
    if (fw === "solid") return `import { createSignal } from "solid-js";\nimport { Select } from "@nostyle/solid";\n\nexport function Demo() {\n  const [value, setValue] = createSignal("${p.selectedValue}");\n  return <Select value={value()} onChange={setValue} label="${p.label}" options={options}${disAttr} />;\n}`;
    return `import { ChangeDetectionStrategy, Component, model } from "@angular/core";\nimport { Select } from "@nostyle/angular";\n\n@Component({\n  standalone: true,\n  imports: [Select],\n  changeDetection: ChangeDetectionStrategy.OnPush,\n  template: \`<ns-select [(value)]="value" label="${p.label}" [options]="options" />\`,\n})\nexport class SelectDemoComponent {\n  value = model("${p.selectedValue}");\n}`;
  }

  if (kind === "slider") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { Slider } from "@nostyle/vue";\nconst volume = ref(${p.sliderValue});\n${closeScript}\n\n<template>\n  <Slider v-model="volume" label="Volume" :min="0" :max="100" :step="5"${disAttr} />\n</template>`;
    if (fw === "react") return `import { Slider } from "@nostyle/react";\n\nexport function Demo() {\n  return <Slider label="Volume" defaultValue={${p.sliderValue}} min={0} max={100} step={5}${disAttr} />;\n}`;
    if (fw === "svelte") return `<script lang="ts">\n  import { Slider } from "@nostyle/svelte";\n  let volume = $state(${p.sliderValue});\n${closeScript}\n\n<Slider bind:value={volume} label="Volume" min={0} max={100} step={5}${disAttr} />`;
    if (fw === "solid") return `import { Slider } from "@nostyle/solid";\n\nexport function Demo() {\n  return <Slider label="Volume" value={${p.sliderValue}} min={0} max={100} step={5} />;\n}`;
    return `@Component({\n  standalone: true,\n  changeDetection: ChangeDetectionStrategy.OnPush,\n  template: \`<ns-slider [(value)]="volume" label="Volume" [min]="0" [max]="100" />\`,\n})\nexport class SliderDemoComponent {\n  volume = model(${p.sliderValue});\n}`;
  }

  if (kind === "drawer") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { Button, Drawer, useDrawerService } from "@nostyle/vue";\nconst open = ref(false);\nconst drawer = useDrawerService();\n${closeScript}\n\n<template>\n  <Button @click="open = true">Open Drawer</Button>\n  <Drawer v-model:open="open" side="${p.drawerSide}">\n    <template #header><h3>Custom Header</h3></template>\n    <p>Slide-over body content.</p>\n    <template #footer>\n      <Button variant="outline" @click="open = false">Cancel</Button>\n      <Button variant="primary" @click="open = false">Save</Button>\n    </template>\n  </Drawer>\n</template>`;
    if (fw === "react") return `import { Button, Drawer, useDrawerService } from "@nostyle/react";\n\nexport function Demo() {\n  const drawer = useDrawerService();\n  return (\n    <Drawer open={open} onOpenChange={setOpen} side="${p.drawerSide}"\n      header={<h3>Custom Header</h3>}\n      footer={<><Button variant="outline">Cancel</Button><Button>Save</Button></>}\n    >\n      <p>Slide-over body content.</p>\n    </Drawer>\n  );\n}`;
    if (fw === "svelte") return `<Drawer bind:open side="${p.drawerSide}">\n  {#snippet header()}<h3>Custom Header</h3>{/snippet}\n  <p>Slide-over body content.</p>\n  {#snippet footer()}<Button>Save</Button>{/snippet}\n</Drawer>`;
    if (fw === "solid") return `<Drawer open={open()} side="${p.drawerSide}" header={<h3>Custom Header</h3>} footer={<Button>Save</Button>}>\n  <p>Slide-over body content.</p>\n</Drawer>`;
    return `const drawer = inject(DrawerService);\ndrawer.open({ side: "${p.drawerSide}", title: "Workspace Inspector" });`;
  }

  if (kind === "dialog") {
    if (fw === "vue") return `<Dialog v-model:open="open">\n  <template #header><h3>Confirm Deploy</h3></template>\n  <p>Are you sure you want to deploy?</p>\n  <template #footer>\n    <Button variant="outline" @click="open = false">Cancel</Button>\n    <Button variant="primary" @click="open = false">Confirm</Button>\n  </template>\n</Dialog>\n\n// Or programmatically via ConfirmService:\nconst confirm = useConfirmService();\nconst ok = await confirm.ask({ title: "Delete item?", message: "Cannot be undone." });`;
    if (fw === "react") return `import { Dialog, useConfirmService } from "@nostyle/react";\n\nconst confirm = useConfirmService();\nconst ok = await confirm.ask({ title: "Confirm Deploy", message: "Publish to edge?" });`;
    return `import { ConfirmService, DialogService } from "@nostyle/angular";\n\nconst ok = await this.confirm.ask({ title: "Confirm Deploy", message: "Publish to edge?" });`;
  }

  if (kind === "tooltip") {
    if (fw === "vue") return `<Tooltip content="Keyboard accessible hint" position="${p.tooltipPosition}" :arrow="${p.tooltipArrow}">\n  <Button variant="outline">Hover or Focus</Button>\n</Tooltip>`;
    if (fw === "react") return `<Tooltip content="Keyboard accessible hint" position="${p.tooltipPosition}" arrow={${p.tooltipArrow}}>\n  <Button variant="outline">Hover or Focus</Button>\n</Tooltip>`;
    return `<Tooltip content="Keyboard accessible hint" position="${p.tooltipPosition}" arrow={${p.tooltipArrow}}>\n  <Button variant="outline">Hover or Focus</Button>\n</Tooltip>`;
  }

  if (kind === "date-picker" || kind === "time-picker" || kind === "datetime-picker") {
    const comp = kind === "date-picker" ? "DatePicker" : kind === "time-picker" ? "TimePicker" : "DateTimePicker";
    return `import { ${comp} } from "@nostyle/${fw}";\n\n// Region-aware by default via Intl.DateTimeFormat, with locale & format overrides:\n<${comp} locale="${p.locale}"${kind !== "date-picker" ? ` hourCycle="${p.hourCycle}"` : ""} />`;
  }

  if (kind === "accordion") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { Accordion } from "@nostyle/vue";\nconst items = [{ value: "1", title: "Tree-shakeable exports", content: "Import only what you ship.", open: true }];\n${closeScript}\n\n<template>\n  <Accordion :items="items" />\n</template>`;
    return `import { Accordion } from "@nostyle/${fw}";\n\n// Accessible disclosure items:\n<Accordion items={[{ value: "1", title: "Tree-shakeable exports", content: "Import only what you ship.", open: true }]} />`;
  }

  if (kind === "data-table") {
    return `import { DataTable, Pagination } from "@nostyle/${fw}";\n\n<DataTable\n  :columns="[{ key: 'pkg', label: 'Package', sortable: true }, { key: 'size', label: 'Gzip' }]"\n  :rows="rows"\n/>\n<Pagination v-model:page="page" :total-pages="12" />`;
  }

  if (kind === "alert" || kind === "toast") {
    const svc = kind === "alert" ? "useAlertService" : "useToastService";
    const comp = kind === "alert" ? "Alert" : "Toast";
    return `import { ${comp}, ${svc} } from "@nostyle/${fw}";\n\n// Programmatic service:\nconst svc = ${svc}();\nsvc.${kind === "alert" ? "show" : "push"}({ variant: "success", title: "Saved", description: "Theme synced." });`;
  }

  if (kind === "icons") {
    return `import { createIconRegistry, registerIconPack } from "@nostyle/core/icons";\nimport { Icon } from "@nostyle/${fw}";\n\n// 1. Inject any external icon pack (Heroicons, Tabler SVG strings, or custom components):\nconst registry = createIconRegistry();\nregisterIconPack(\n  {\n    "brand-spark": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>',\n    "tabler-bolt": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"/></svg>',\n  },\n  { registry, prefix: "custom" }\n);\n\n// 2. Render by registered name (or pass any Lucide icon directly):\n<Icon name="custom:brand-spark" :registry="registry" :size="20" />`;
  }

  if (kind === "theme") {
    return `import { useTheme, THEME_PRESETS } from "@nostyle/${fw}";\n\n// Reactive ThemeService across light/dark/system, presets & runtime CSS tokens:\nconst { state, setMode, toggleMode, applyPreset, setPrimaryColor, setTokens, resetTokens } = useTheme({\n  storageKey: "nostyle-theme",\n  defaultMode: "system",\n});\n\n// Switch mode or apply a built-in preset:\nsetMode("dark");\napplyPreset("emerald");\nsetPrimaryColor("#7c3aed");\nsetTokens({ "--ns-radius-md": "12px" });`;
  }

  if (kind === "switch") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { Switch } from "@nostyle/vue";\nconst enabled = ref(${p.switchChecked});\n${closeScript}\n\n<template>\n  <Switch v-model="enabled" label="${p.label}"${disAttr} />\n</template>`;
    if (fw === "react") return `import { Switch } from "@nostyle/react";\n\nexport function Demo() {\n  return <Switch defaultChecked={${p.switchChecked}} label="${p.label}"${disAttr} />;\n}`;
    if (fw === "svelte") return `<script lang="ts">\n  import { Switch } from "@nostyle/svelte";\n  let enabled = $state(${p.switchChecked});\n${closeScript}\n\n<Switch bind:checked={enabled} label="${p.label}"${disAttr} />`;
    if (fw === "solid") return `import { Switch } from "@nostyle/solid";\n\nexport function Demo() {\n  return <Switch defaultChecked={${p.switchChecked}} label="${p.label}" />;\n}`;
    return `import { Switch } from "@nostyle/angular";\n// <ns-switch [(checked)]="enabled" label="${p.label}" />`;
  }

  if (kind === "input") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { Input } from "@nostyle/vue";\nconst value = ref("${p.placeholder}");\n${closeScript}\n\n<template>\n  <Input v-model="value" label="${p.label}" hint="${p.hint}"${disAttr} />\n</template>`;
    if (fw === "react") return `import { Input } from "@nostyle/react";\n\nexport function Demo() {\n  return <Input label="${p.label}" hint="${p.hint}" defaultValue="${p.placeholder}"${disAttr} />;\n}`;
    if (fw === "svelte") return `<script lang="ts">\n  import { Input } from "@nostyle/svelte";\n  let value = $state("${p.placeholder}");\n${closeScript}\n\n<Input bind:value label="${p.label}" hint="${p.hint}" />`;
    if (fw === "solid") return `import { Input } from "@nostyle/solid";\n\nexport function Demo() {\n  return <Input label="${p.label}" hint="${p.hint}" value="${p.placeholder}" />;\n}`;
    return `import { Input } from "@nostyle/angular";\n// <ns-input [(value)]="value" label="${p.label}" />`;
  }

  if (kind === "popover") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { Popover } from "@nostyle/vue";\n${closeScript}\n\n<template>\n  <Popover trigger-label="Inspect">\n    <p>Floating anchored content.</p>\n  </Popover>\n</template>`;
    return `import { Popover } from "@nostyle/${fw}";`;
  }

  if (kind === "tabs") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { Tabs } from "@nostyle/vue";\nconst active = ref("overview");\n${closeScript}\n\n<template>\n  <Tabs v-model="active" aria-label="Sections" :items="items" />\n</template>`;
    return `import { Tabs } from "@nostyle/${fw}";`;
  }

  if (kind === "command") {
    if (fw === "vue") return `<script setup lang="ts">\nimport { CommandPalette } from "@nostyle/vue";\n${closeScript}\n\n<template>\n  <CommandPalette :items="commands" placeholder="Type a command..." />\n</template>`;
    return `import { CommandPalette } from "@nostyle/${fw}";`;
  }

  return `import { Button } from "@nostyle/${fw}";`;
}
