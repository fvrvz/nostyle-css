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
  import "@nostyle/elements";
</script>

<form>
  <ns-switch name="alerts" checked>Enable notifications</ns-switch>
  <ns-button variant="primary" type="submit">Save Preferences</ns-button>
</form>
```

## Included Custom Elements

- `<ns-button>` — variant (`primary`, `outline`, `ghost`, `danger`), size, disabled, loading
- `<ns-switch>` — form-associated (`ElementInternals`), keyboard & ARIA `role="switch"`
- `<ns-dialog>` — native top-layer `<dialog>` wrapper
- `<ns-tabs>` — accessible tablist & panel switcher
- `<ns-icon>` — `IconRegistry` + Lucide SVG renderer

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
