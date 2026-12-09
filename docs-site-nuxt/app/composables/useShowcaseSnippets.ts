export type ShowcaseKind =
  | "button"
  | "input"
  | "switch"
  | "select"
  | "dialog"
  | "drawer"
  | "popover"
  | "tabs"
  | "accordion"
  | "data-table"
  | "date-picker"
  | "command"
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
  selectedValue: string;
  drawerSide: string;
  accentHex: string;
}

export function buildShowcaseSnippet(p: SnippetParams): string {
  const { kind, framework: fw } = p;
  const disAttr = p.disabled ? " disabled" : "";
  const closeScript = "</" + "script>";

  if (kind === "button") {
    if (fw === "vue") {
      return `<script setup lang="ts">\nimport { NsButton } from "@nostyle/vue";\n${closeScript}\n\n<template>\n  <NsButton variant="${p.variant}" size="${p.size}"${disAttr}${p.loading ? " loading" : ""}>\n    ${p.label}\n  </NsButton>\n</template>`;
    }
    if (fw === "react") {
      return `import { NsButton } from "@nostyle/react/controls";\n\nexport function Demo() {\n  return (\n    <NsButton variant="${p.variant}" size="${p.size}"${disAttr}${p.loading ? " loading" : ""}>\n      ${p.label}\n    </NsButton>\n  );\n}`;
    }
    if (fw === "html") {
      return `<ns-button variant="${p.variant}" size="${p.size}"${disAttr}>${p.label}</ns-button>`;
    }
    return `import "@fayso/nostyle-css";\n// ${fw} adapter\n<button class="btn btn-${p.variant} btn-${p.size}"${disAttr}>${p.label}</button>`;
  }

  if (kind === "input") {
    if (fw === "vue") {
      return `<script setup lang="ts">\nimport { ref } from "vue";\nimport { NsInput } from "@nostyle/vue";\nconst value = ref("");\n${closeScript}\n\n<template>\n  <NsInput v-model="value" label="${p.label}" placeholder="${p.placeholder}" hint="${p.hint}"${disAttr} />\n</template>`;
    }
    if (fw === "react") {
      return `import { NsInput } from "@nostyle/react/controls";\n\nexport function Demo() {\n  return <NsInput label="${p.label}" placeholder="${p.placeholder}" hint="${p.hint}"${disAttr} />;\n}`;
    }
    return `<label class="label">${p.label}</label>\n<input class="input" placeholder="${p.placeholder}"${disAttr} />`;
  }

  if (kind === "switch") {
    if (fw === "vue") {
      return `<NsSwitch v-model="enabled" label="${p.label}"${disAttr} />`;
    }
    if (fw === "react") {
      return `import { NsSwitch } from "@nostyle/react/controls";\n\n<NsSwitch checked={${p.switchChecked}} label="${p.label}"${disAttr} />`;
    }
    if (fw === "html") {
      return `<ns-switch${p.switchChecked ? " checked" : ""}${disAttr}>${p.label}</ns-switch>`;
    }
    return `import { createSwitch } from "@nostyle/core/controls";\nconst sw = createSwitch({ checked: ${p.switchChecked} });`;
  }

  if (kind === "select") {
    if (fw === "vue") {
      return `<NsSelect v-model="selected" label="${p.label}" :options="options"${disAttr} />`;
    }
    if (fw === "react") {
      return `import { NsSelect } from "@nostyle/react/select";\n\n<NsSelect value="${p.selectedValue}" label="${p.label}" options={options}${disAttr} />`;
    }
    return `import { createSelect } from "@nostyle/core/controls";\nconst select = createSelect({ value: "${p.selectedValue}" });`;
  }

  if (kind === "dialog") {
    if (fw === "vue") {
      return `<NsButton variant="primary" @click="open = true">Open Dialog</NsButton>\n<NsDialog v-model:open="open" title="Deploy Confirmation">\n  <p>Uses native HTML &lt;dialog&gt; top-layer.</p>\n</NsDialog>`;
    }
    if (fw === "react") {
      return `import { NsDialog } from "@nostyle/react/dialog";\n\n<NsDialog open={open} onOpenChange={setOpen} title="Deploy Confirmation">\n  <p>Uses native HTML &lt;dialog&gt; top-layer.</p>\n</NsDialog>`;
    }
    return `import { createDialog } from "@nostyle/core/overlays";\nconst dialog = createDialog();`;
  }

  if (kind === "drawer") {
    if (fw === "vue") {
      return `<NsDrawer v-model:open="open" side="${p.drawerSide}" title="Inspector Drawer">\n  <p>Slide-over panel with focus trap.</p>\n</NsDrawer>`;
    }
    return `import { NsDrawer } from "@nostyle/react/drawer";\n\n<NsDrawer open={open} side="${p.drawerSide}" title="Inspector Drawer" />`;
  }

  if (kind === "tabs") {
    if (fw === "vue") {
      return `<NsTabs v-model="tab" ariaLabel="Sections" :items="items" />`;
    }
    return `import { NsTabs } from "@nostyle/react/tabs";\n\n<NsTabs value="overview" items={items} />`;
  }

  if (kind === "accordion") {
    if (fw === "vue") {
      return `<NsAccordion :items="items" />`;
    }
    return `import { NsAccordion } from "@nostyle/react/accordion";\n\n<NsAccordion items={items} />`;
  }

  if (kind === "data-table") {
    return `<NsDataTable :columns="columns" :rows="rows" />\n<NsPagination v-model:page="page" :totalPages="5" />`;
  }

  if (kind === "date-picker") {
    return `<NsDatePicker v-model="date" label="Release Date" />`;
  }

  if (kind === "theme") {
    return `import { createThemeService } from "@nostyle/core/theme";\n\nconst theme = createThemeService({ defaultMode: "system", defaultAccent: "${p.accentHex}" });\ntheme.setAccent("${p.accentHex}");`;
  }

  return `import "@fayso/nostyle-css";\nimport { createThemeService } from "@nostyle/core/theme";`;
}
