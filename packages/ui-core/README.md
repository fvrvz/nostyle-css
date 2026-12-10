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
| `@nostyle/core/theme` | `createThemeService`, `THEME_PRESETS`, theme types |
| `@nostyle/core/icons` | `createIconRegistry`, `registerIcon`, `registerIcons`, `registerIconPack`, `iconNodeToSvg` |
| `@nostyle/core/a11y` | `createId`, `focusFirst`, `trapFocus`, `rovingIndex` |
| `@nostyle/core/timing` | `debounce`, `throttle`, `DebouncedFn`, `ThrottledFn` |
| `@nostyle/core/services` | Dialog, drawer, confirm, alert, and toast services |
| `@nostyle/core/machines/dialog` | Dialog state machine |
| `@nostyle/core/machines/popover` | Popover state machine |
| `@nostyle/core/machines/tabs` | Tabs state machine |
| `@nostyle/core/machines/accordion` | Accordion state machine |
| `@nostyle/core/machines/select` | Select state machine |
| `@nostyle/core/machines/controls` | Switch and other form-control state machines |
| `@nostyle/core/machines/toast` | Toast state machine |
| `@nostyle/core/machines/command` | Command palette state machine |
| `@nostyle/core/machines/pagination` | Pagination state machine |
| `@nostyle/core/machines/drawer` | Drawer state machine |
| `@nostyle/core/machines/menu` | Menu state machine |
| `@nostyle/core/machines/datepicker` | Date picker state machine |
| `@nostyle/core/machines/timepicker` | Time picker state machine |
| `@nostyle/core/machines/datetimepicker` | Date-time picker state machine |
| `@nostyle/core/machines/datatable` | Data table state machine |
| `@nostyle/core/machines/slider` | Slider state machine |
| `@nostyle/core/machines/tooltip` | Tooltip state machine |

## Timing

`debounce` delays a callback until calls stop for the configured interval. `throttle` limits calls to at most one per interval and runs the latest queued call at the end of the interval. Both default to 250 ms.

```ts
import { debounce, throttle } from "@nostyle/core/timing";

const search = debounce((query: string) => fetchResults(query), 300);
search("no");
search.cancel();
search.flush(); // Invoke the latest pending call immediately.

const onScroll = throttle(() => updatePosition(), 100);
```

## ThemeService

```ts
import { createThemeService } from "@nostyle/core/theme";

const theme = createThemeService({
  storageKey: "ns-theme",
  defaultMode: "system",
});

theme.setMode("dark");       // "light" | "dark" | "system"
theme.setPrimaryColor("#7c3aed"); // updates --ns-primary
theme.subscribe((state) => console.log(state.resolvedMode, state.primary));
```

## IconRegistry

```ts
import { createIconRegistry } from "@nostyle/core/icons";

const icons = createIconRegistry();
icons.register("brand-spark", '<svg viewBox="0 0 24 24">...</svg>');
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
