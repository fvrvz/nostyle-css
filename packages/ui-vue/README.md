# @nostyle/vue

> Tree-shakeable **Vue 3.4+** UIKit components, `useTheme` composable, and `useCoreStore` powered by `@nostyle/core` and `@fayso/nostyle-css`.

[![npm](https://img.shields.io/npm/v/@nostyle/vue)](https://www.npmjs.com/package/@nostyle/vue)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/vue @fayso/nostyle-css lucide-vue-next
# or
npm install @nostyle/vue @fayso/nostyle-css lucide-vue-next
```

## Quick Start

```vue
<script setup lang="ts">
import "@fayso/nostyle-css";
import { ref } from "vue";
import { Button, Dialog, Input, Switch, useTheme } from "@nostyle/vue";

const open = ref(false);
const name = ref("");
const enabled = ref(true);
const { setMode } = useTheme();
</script>

<template>
  <Input v-model="name" label="Project Name" />
  <Switch v-model="enabled" label="Enable notifications" />
  <Button variant="primary" @click="open = true">Open Dialog</Button>
  <Button @click="setMode('dark')">Use dark theme</Button>
  <Dialog v-model:open="open" title="Confirm">
    <p>Ready to deploy {{ name }}.</p>
  </Dialog>
</template>
```

## Components

The package root exports `Icon`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `RadioGroup`, `Select`, `Slider`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Tabs`, `Accordion`, `Alert`, `Toast`, `DatePicker`, `TimePicker`, `DateTimePicker`, `Pagination`, `Card`, `Badge`, `Skeleton`, `Spinner`, `Progress`, `Avatar`, `Breadcrumb`, `Kbd`, `CommandPalette`, `Table`, `DataTable`, and `DropdownMenu`.

## Timing Composables

`@nostyle/vue` exports `useDebouncedRef`, `useThrottledRef`, `useDebouncedFn`, and `useThrottledFn`. Ref watchers cancel pending updates when a new value arrives or the owning scope is disposed. Function helpers cancel pending work when the current Vue scope is disposed. These helpers support Vue 3.4+.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { useDebouncedRef } from "@nostyle/vue";

const query = ref("");
const debouncedQuery = useDebouncedRef(query, 300);
</script>

<template>
  <input v-model="query" />
  <p>Searching for: {{ debouncedQuery }}</p>
</template>
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
