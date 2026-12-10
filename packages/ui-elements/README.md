# @nostyle/elements

> Framework-agnostic **Lit 3 Web Components** (`<ns-button>`, `<ns-switch>`, `<ns-dialog>`, `<ns-tabs>`, `<ns-icon>`) with `ElementInternals` form participation, `light-dark()` tokens, and `ThemeService`.

[![npm](https://img.shields.io/npm/v/@nostyle/elements)](https://www.npmjs.com/package/@nostyle/elements)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/elements @fayso/nostyle-css
# or
npm install @nostyle/elements @fayso/nostyle-css
```

## Quick Start (HTML, Astro, Vanilla JS, or any framework)

```html
<script type="module">
  import "@fayso/nostyle-css";
  import { defineNoStyleElements } from "@nostyle/elements";

  defineNoStyleElements();
</script>

<form>
  <ns-switch name="alerts" checked>Enable notifications</ns-switch>
  <ns-button variant="primary" type="submit">Save Preferences</ns-button>
</form>
```

## Included Custom Elements

`defineNoStyleElements()` registers all custom elements once. Available tags:

`ns-accordion`, `ns-alert`, `ns-avatar`, `ns-badge`, `ns-breadcrumb`, `ns-button`, `ns-card`, `ns-checkbox`, `ns-commandpalette`, `ns-datatable`, `ns-datepicker`, `ns-datetimepicker`, `ns-dialog`, `ns-drawer`, `ns-dropdownmenu`, `ns-icon`, `ns-input`, `ns-kbd`, `ns-pagination`, `ns-popover`, `ns-progress`, `ns-radiogroup`, `ns-select`, `ns-skeleton`, `ns-slider`, `ns-spinner`, `ns-switch`, `ns-table`, `ns-textarea`, `ns-timepicker`, `ns-toast`, `ns-tooltip`, and `ns-tabs`.

The switch and other supported controls participate in forms through `ElementInternals`. See the [component documentation](https://nostylecss.byfaraaz.com/docs/uikit-components) for properties and events.

## Timing Controllers

`@nostyle/elements` exports `DebounceController` and `ThrottleController` for Lit hosts. Both cancel pending work when the host disconnects.

```ts
import { DebounceController } from "@nostyle/elements";

const search = new DebounceController(this, (query: string) => fetchResults(query), 300);
search.run("no");
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
