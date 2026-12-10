# @nostyle/react

> Tree-shakeable, strict TypeScript **React 18/19+** UIKit powered by `@nostyle/core`, `@fayso/nostyle-css`, and **Lucide** icons.

[![npm](https://img.shields.io/npm/v/@nostyle/react)](https://www.npmjs.com/package/@nostyle/react)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/react @fayso/nostyle-css lucide-react
# or
npm install @nostyle/react @fayso/nostyle-css lucide-react
```

## Quick Start

```tsx
import "@fayso/nostyle-css";
import { ThemeProvider } from "@nostyle/react/theme";
import { Button } from "@nostyle/react/button";

export function App() {
  return (
    <ThemeProvider defaultMode="system">
      <Button variant="primary">Get started</Button>
    </ThemeProvider>
  );
}
```

## Timing Hooks

`@nostyle/react` exports `useDebouncedValue`, `useThrottledValue`, `useDebouncedCallback`, and `useThrottledCallback`. Callback hooks cancel pending work when the component unmounts.

```tsx
import { useDebouncedValue } from "@nostyle/react";

function Search({ query }: { query: string }) {
  const debouncedQuery = useDebouncedValue(query, 300);
  return <p>Searching for: {debouncedQuery}</p>;
}
```

## Tree-Shakeable Subpath Exports

| Subpath | Main exports |
| --- | --- |
| `@nostyle/react` | Full barrel export, including timing hooks |
| `@nostyle/react/theme` | `ThemeProvider`, `useTheme` |
| `@nostyle/react/icon` | `Icon` |
| `@nostyle/react/button` | `Button` |
| `@nostyle/react/input` | `Input`, `Textarea` |
| `@nostyle/react/controls` | `Switch`, `Checkbox`, `RadioGroup` |
| `@nostyle/react/select` | `Select` |
| `@nostyle/react/dialog` | `Dialog` |
| `@nostyle/react/popover` | `Popover` |
| `@nostyle/react/tabs` | `Tabs` |
| `@nostyle/react/accordion` | `Accordion` |
| `@nostyle/react/toast` | `ToastProvider`, `useToast` |
| `@nostyle/react/command` | Command palette |
| `@nostyle/react/table` | Table |
| `@nostyle/react/pagination` | Pagination |
| `@nostyle/react/feedback` | Feedback components |
| `@nostyle/react/drawer` | Drawer |
| `@nostyle/react/dropdown-menu` | Dropdown menu |
| `@nostyle/react/datepicker` | `DatePicker` |
| `@nostyle/react/datatable` | `DataTable` |

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
