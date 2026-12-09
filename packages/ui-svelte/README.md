# @nostyle/svelte

> Tree-shakeable **Svelte 4/5** actions (`dialogAction`), reactive stores (`toSvelteStore`, `createThemeStore`), and helpers powered by `@nostyle/core`.

[![npm](https://img.shields.io/npm/v/@nostyle/svelte)](https://www.npmjs.com/package/@nostyle/svelte)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/svelte @fayso/nostyle-css
# or
npm install @nostyle/svelte @fayso/nostyle-css
```

## Quick Start

```svelte
<script lang="ts">
  import "@fayso/nostyle-css";
  import { createDialog } from "@nostyle/core/overlays";
  import { createThemeStore, dialogAction, toSvelteStore } from "@nostyle/svelte";

  const dialog = createDialog();
  const state = toSvelteStore(dialog);
  const theme = createThemeStore();
</script>

<button class="btn btn-primary" on:click={() => dialog.open()}>Open Dialog</button>
<dialog class="dialog" use:dialogAction={dialog}>
  <p>Modal open: {$state.open}</p>
</dialog>
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
