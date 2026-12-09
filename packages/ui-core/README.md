# @nostyle/core

> Framework-agnostic, zero-runtime-bloat headless state machines, `ThemeService`, `IconRegistry`, and WCAG accessibility helpers for **NoStyle UIKit**.

[![npm](https://img.shields.io/npm/v/@nostyle/core)](https://www.npmjs.com/package/@nostyle/core)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/core
# or
npm install @nostyle/core
```

## Tree-Shakeable Subpath Exports

Import only what you need — every module is side-effect-free and built with strict TypeScript:

| Subpath | Contents |
| --- | --- |
| `@nostyle/core` | Full barrel export |
| `@nostyle/core/theme` | `ThemeService`, `createThemeService`, accent presets |
| `@nostyle/core/icons` | `IconRegistry`, `registerIcons`, `resolveIcon` |
| `@nostyle/core/a11y` | `createId`, `focusFirst`, `trapFocus`, `rovingIndex` |
| `@nostyle/core/overlays` | `createDialog`, `createPopover`, `createDrawer`, `createDropdownMenu` |
| `@nostyle/core/controls` | `createSwitch`, `createSelect`, `createTabs`, `createAccordion` |
| `@nostyle/core/data` | `createDataTable`, `createPagination`, `createDatePicker`, `createCommand`, `createToastManager` |

## ThemeService

```ts
import { createThemeService } from "@nostyle/core/theme";

const theme = createThemeService({
  storageKey: "ns-theme",
  defaultMode: "system",
  defaultAccent: "#2563eb",
});

theme.setMode("dark");       // "light" | "dark" | "system"
theme.setAccent("#7c3aed");  // updates --ns-primary & color-mix() tokens
theme.subscribe((state) => console.log(state.resolvedMode, state.accent));
```

## IconRegistry

```ts
import { IconRegistry } from "@nostyle/core/icons";

IconRegistry.register("brand-spark", '<svg viewBox="0 0 24 24">...</svg>');
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
