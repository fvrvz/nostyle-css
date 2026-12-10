<div align="center">

# NoStyle CSS

**A lightweight, `@layer`-isolated CSS framework with no JavaScript runtime.**

Use the utilities and component styles on their own, or combine this package with a NoStyle UIKit adapter.

[![CI](https://github.com/fvrvz/nostyle-css/actions/workflows/ci.yml/badge.svg)](https://github.com/fvrvz/nostyle-css/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[CSS Documentation](https://nostylecss.byfaraaz.com/docs) · [UIKit Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [GitHub](https://github.com/fvrvz/nostyle-css)

</div>

---

## Features

- **Cascade-layer isolation** — framework styles are organized with `@layer`
- **Utility-first** — layout, spacing, typography, color, and responsive utilities
- **Modular imports** — load base styles, utilities, component styles, or the full bundle
- **Theme tokens** — CSS custom properties with light/dark color support
- **Production-checked size** — CI enforces the CSS bundle budget
- **Optional tree-shaking** — a PurgeCSS build for projects that need a smaller stylesheet

## Install

```bash
pnpm add @fayso/nostyle-css
# or
npm install @fayso/nostyle-css
```

## Import

```ts
// Full bundle
import "@fayso/nostyle-css";

// Or select individual layers
import "@fayso/nostyle-css/base";
import "@fayso/nostyle-css/utilities";
import "@fayso/nostyle-css/components";
```

## CSS Entry Points

| Import | Contents |
| --- | --- |
| `@fayso/nostyle-css` | Full CSS bundle |
| `@fayso/nostyle-css/css/full` | Full CSS bundle |
| `@fayso/nostyle-css/css/treeshake` | Purged CSS bundle |
| `@fayso/nostyle-css/base` | Reset and theme tokens |
| `@fayso/nostyle-css/utilities` | Utility classes |
| `@fayso/nostyle-css/components` | Component styles |

The complete utility and component reference is in the [CSS documentation](https://nostylecss.byfaraaz.com/docs).

## Example

```html
<main class="container flex flex-col gap-4 p-6">
  <h1 class="text-2xl font-bold tracking-tight">Hello NoStyle</h1>
  <p class="text-muted text-sm">Layered styles, without a runtime.</p>
  <button class="btn btn-primary">Get started</button>
</main>
```

## CDN

```html
<link
  rel="stylesheet"
  href="https://nostylecss.byfaraaz.com/static/css/nostyle.css"
/>
```

## Tree-shaking

The workspace provides a PurgeCSS build:

```bash
pnpm run build:css
```

Run this command from the repository root. The full and purged builds are both checked by CI.

## Development

```bash
git clone https://github.com/fvrvz/nostyle-css.git
cd nostyle-css
pnpm install
pnpm exec nx run @fayso/nostyle-css:build
pnpm exec nx run @fayso/nostyle-css:check-size
```

The source CSS is in `nostyle/src/`; generated bundles in `nostyle/dist/` should not be edited directly.

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © Faraaz Khan
