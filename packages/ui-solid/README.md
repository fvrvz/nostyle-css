# @nostyle/solid

> Fine-grained **SolidJS** signals (`useCoreSignal`, `useTheme`) and UIKit components powered by `@nostyle/core` and `@fayso/nostyle-css`.

[![npm](https://img.shields.io/npm/v/@nostyle/solid)](https://www.npmjs.com/package/@nostyle/solid)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/solid @fayso/nostyle-css
# or
npm install @nostyle/solid @fayso/nostyle-css
```

## Quick Start

```tsx
import "@fayso/nostyle-css";
import { Button, Switch, useTheme } from "@nostyle/solid";

export function App() {
  const { toggleMode } = useTheme();

  return (
    <div>
      <Button variant="primary" onClick={() => toggleMode()}>
        Toggle Theme
      </Button>
      <Switch label="Enable alerts" />
    </div>
  );
}
```

## Components

The package root exports `Icon`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `RadioGroup`, `Select`, `Slider`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Tabs`, `Accordion`, `Alert`, `Toast`, `DatePicker`, `TimePicker`, `DateTimePicker`, `Pagination`, `Card`, `Badge`, `Skeleton`, `Spinner`, `Progress`, `Avatar`, `Breadcrumb`, `Kbd`, `CommandPalette`, `Table`, `DataTable`, and `DropdownMenu`.

## Timing Helpers

`@nostyle/solid` exports `useDebouncedSignal`, `useThrottledSignal`, `useDebouncedFn`, and `useThrottledFn`. Reactive values are returned as Solid accessors, and pending work is cleaned up with the current owner.

```tsx
import { createSignal } from "solid-js";
import { useDebouncedSignal } from "@nostyle/solid";

function Search() {
  const [query, setQuery] = createSignal("");
  const debouncedQuery = useDebouncedSignal(query, 300);
  return (
    <>
      <input value={query()} onInput={(event) => setQuery(event.currentTarget.value)} />
      <p>Search: {debouncedQuery()}</p>
    </>
  );
}
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
