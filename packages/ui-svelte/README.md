# @nostyle/svelte

> Tree-shakeable **Svelte 5+** components, actions (`dialogAction`), reactive stores, and helpers powered by `@nostyle/core`.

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
  import { dialogAction } from "@nostyle/svelte";

  let open = false;
  function onOpenChange(next: boolean) {
    open = next;
  }
</script>

<button class="btn btn-primary" onclick={() => (open = true)}>Open Dialog</button>
<dialog class="dialog" use:dialogAction={{ open, onOpenChange }}>
  <p>Modal open: {open}</p>
</dialog>
```

## Components

Import components from `@nostyle/svelte`. The package exports `Icon`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `RadioGroup`, `Select`, `Slider`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Tabs`, `Accordion`, `Alert`, `Toast`, `DatePicker`, `TimePicker`, `DateTimePicker`, `Pagination`, `Card`, `Badge`, `Skeleton`, `Spinner`, `Progress`, `Avatar`, `Breadcrumb`, `Kbd`, `CommandPalette`, `Table`, `DataTable`, and `DropdownMenu`.

## Timing Helpers

`@nostyle/svelte` exports `createDebouncedStore`, `createThrottledStore`, `createDebouncedFn`, and `createThrottledFn`. Store helpers return a readable `value`, a scheduled `set`, and `cancel`; pending callbacks are cleaned up when their component is destroyed.

```svelte
<script lang="ts">
  import { createDebouncedStore } from "@nostyle/svelte";

  const { value: debouncedQuery, set: setQuery } = createDebouncedStore("", 300);
</script>

<input oninput={(event) => setQuery(event.currentTarget.value)} />
<p>Search: {$debouncedQuery}</p>
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
