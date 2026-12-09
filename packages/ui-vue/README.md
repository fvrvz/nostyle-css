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
import { NsButton, NsDialog, NsInput, NsSwitch, useTheme } from "@nostyle/vue";

const open = ref(false);
const name = ref("");
const enabled = ref(true);
const { mode, setMode, setAccent } = useTheme();
</script>

<template>
  <NsInput v-model="name" label="Project Name" />
  <NsSwitch v-model="enabled" label="Enable notifications" />
  <NsButton variant="primary" @click="open = true">Open Dialog</NsButton>
  <NsDialog v-model:open="open" title="Confirm">
    <p>Ready to deploy {{ name }}.</p>
  </NsDialog>
</template>
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
