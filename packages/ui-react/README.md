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
import { ThemeProvider, useTheme } from "@nostyle/react/theme";
import { NsButton } from "@nostyle/react/controls";
import { NsDialog } from "@nostyle/react/dialog";

export function App() {
  return (
    <ThemeProvider defaultMode="system" defaultAccent="#2563eb">
      <Dashboard />
    </ThemeProvider>
  );
}
```

## Tree-Shakeable Subpath Exports

- `@nostyle/react/theme` — `ThemeProvider`, `useTheme`
- `@nostyle/react/icon` — `NsIcon`
- `@nostyle/react/controls` — `NsButton`, `NsInput`, `NsSwitch`
- `@nostyle/react/select` — `NsSelect`
- `@nostyle/react/tabs` — `NsTabs`
- `@nostyle/react/accordion` — `NsAccordion`
- `@nostyle/react/dialog` — `NsDialog`
- `@nostyle/react/drawer` — `NsDrawer`
- `@nostyle/react/popover` — `NsPopover`
- `@nostyle/react/dropdown-menu` — `NsDropdownMenu`
- `@nostyle/react/data-table` — `NsDataTable`
- `@nostyle/react/pagination` — `NsPagination`
- `@nostyle/react/date-picker` — `NsDatePicker`
- `@nostyle/react/command` — `NsCommand`
- `@nostyle/react/toast` — `NsToastProvider`, `useToast`

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
