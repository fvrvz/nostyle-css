<div align="center">

# NoStyle CSS & UIKit

**A lightweight, `@layer`-isolated CSS framework + strict TypeScript, tree-shakeable multi-framework UIKit.**

Use it like Tailwind — ship it lean. Built on modern web standards (`@layer`, `light-dark()`, `color-mix()`, `@container`, native `<dialog>`, `[popover]`, `ElementInternals`).

[![CI](https://github.com/fvrvz/nostyle-css/actions/workflows/ci.yml/badge.svg)](https://github.com/fvrvz/nostyle-css/actions/workflows/ci.yml)
[![Deploy](https://github.com/fvrvz/nostyle-css/actions/workflows/deploy-pages.yml/badge.svg)](https://nostylecss.byfaraaz.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[Documentation](https://nostylecss.byfaraaz.com) · [Report Bug](https://github.com/fvrvz/nostyle-css/issues) · [Request Feature](https://github.com/fvrvz/nostyle-css/issues)

</div>

---

## Features

- **Utility-first** — Tailwind-like class API (`.flex`, `.gap-4`, `.text-lg`, `.rounded-lg`, …)
- **Zero JavaScript** — pure CSS, works everywhere
- **Tree-shakeable** — PurgeCSS integration strips unused classes in production
- **Modular imports** — import only base, utilities, or components
- **CSS variables** — easy theming with `--ns-*` tokens (light + dark mode)
- **Tiny footprint** — full CSS ~7.1 KB gzip, treeshaken ~5 KB gzip
- **PostCSS pipeline** — autoprefixer + cssnano included
- **Multi-framework UIKit** — headless `@nostyle/core` + tree-shakeable adapters for **React**, **Vue 3**, **Svelte**, **SolidJS**, **Angular**, and **Lit Web Components**
- **ThemeService & IconRegistry** — runtime light/dark/system mode (`<meta name="color-scheme">`), `color-mix()` presets, and Lucide + custom SVG icon overrides

## Packages

| Package | Version | Downloads | Description |
| --- | --- | --- | --- |
| [`@fayso/nostyle-css`](https://www.npmjs.com/package/@fayso/nostyle-css) | [![npm](https://img.shields.io/npm/v/@fayso/nostyle-css)](https://www.npmjs.com/package/@fayso/nostyle-css) | [![downloads](https://img.shields.io/npm/dm/@fayso/nostyle-css)](https://www.npmjs.com/package/@fayso/nostyle-css) | Core `@layer` CSS tokens (`light-dark()`, `color-mix()`), fluid utilities, and component styles |
| [`@nostyle/core`](https://www.npmjs.com/package/@nostyle/core) | [![npm](https://img.shields.io/npm/v/@nostyle/core)](https://www.npmjs.com/package/@nostyle/core) | [![downloads](https://img.shields.io/npm/dm/@nostyle/core)](https://www.npmjs.com/package/@nostyle/core) | Framework-agnostic headless state machines (`Dialog`, `Popover`, `Drawer`, `DropdownMenu`, `Select`, `Tabs`, `Accordion`, `DatePicker`, `DataTable`, `Toast`, `Command`), `ThemeService`, `IconRegistry`, and a11y helpers |
| [`@nostyle/react`](https://www.npmjs.com/package/@nostyle/react) | [![npm](https://img.shields.io/npm/v/@nostyle/react)](https://www.npmjs.com/package/@nostyle/react) | [![downloads](https://img.shields.io/npm/dm/@nostyle/react)](https://www.npmjs.com/package/@nostyle/react) | Tree-shakeable React 18/19+ UIKit with subpath exports and `<ThemeProvider>` / `useTheme()` |
| [`@nostyle/vue`](https://www.npmjs.com/package/@nostyle/vue) | [![npm](https://img.shields.io/npm/v/@nostyle/vue)](https://www.npmjs.com/package/@nostyle/vue) | [![downloads](https://img.shields.io/npm/dm/@nostyle/vue)](https://www.npmjs.com/package/@nostyle/vue) | Tree-shakeable Vue 3.4+ UIKit & `useCoreStore` |
| [`@nostyle/svelte`](https://www.npmjs.com/package/@nostyle/svelte) | [![npm](https://img.shields.io/npm/v/@nostyle/svelte)](https://www.npmjs.com/package/@nostyle/svelte) | [![downloads](https://img.shields.io/npm/dm/@nostyle/svelte)](https://www.npmjs.com/package/@nostyle/svelte) | Svelte 4/5 actions (`dialogAction`) & `toSvelteStore` |
| [`@nostyle/solid`](https://www.npmjs.com/package/@nostyle/solid) | [![npm](https://img.shields.io/npm/v/@nostyle/solid)](https://www.npmjs.com/package/@nostyle/solid) | [![downloads](https://img.shields.io/npm/dm/@nostyle/solid)](https://www.npmjs.com/package/@nostyle/solid) | SolidJS fine-grained signals (`useCoreSignal`) & components |
| [`@nostyle/angular`](https://www.npmjs.com/package/@nostyle/angular) | [![npm](https://img.shields.io/npm/v/@nostyle/angular)](https://www.npmjs.com/package/@nostyle/angular) | [![downloads](https://img.shields.io/npm/dm/@nostyle/angular)](https://www.npmjs.com/package/@nostyle/angular) | Angular `NsIconService`, `NsToastService`, `attachNsDialog`, `createNsTabs` |
| [`@nostyle/elements`](https://www.npmjs.com/package/@nostyle/elements) | [![npm](https://img.shields.io/npm/v/@nostyle/elements)](https://www.npmjs.com/package/@nostyle/elements) | [![downloads](https://img.shields.io/npm/dm/@nostyle/elements)](https://www.npmjs.com/package/@nostyle/elements) | Lit 3 Web Components (`<ns-switch>`, `<ns-button>`, `<ns-dialog>`, `<ns-tabs>`, `<ns-icon>`) using `ElementInternals` |

## Quick Start

### Install

```bash
npm install @fayso/nostyle-css
# or
pnpm add @fayso/nostyle-css
```

### Import

```ts
// Full framework (recommended)
import "@fayso/nostyle-css";

// Or selective imports
import "@fayso/nostyle-css/base"; // reset + CSS variables
import "@fayso/nostyle-css/utilities"; // utility classes
import "@fayso/nostyle-css/components"; // btn, card, badge, input, etc.
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://nostylecss.byfaraaz.com/static/css/nostyle.css"
/>
```

## Usage

```html
<div class="container flex flex-col gap-4 p-6">
  <h1 class="text-2xl font-bold tracking-tight">Hello NoStyle</h1>
  <p class="text-muted text-sm">Lightweight and clean.</p>
  <button class="btn btn-primary">Get Started</button>
</div>
```

## What's Included

| Category       | Classes                                                               |
| -------------- | --------------------------------------------------------------------- |
| **Layout**     | `container`, `flex`, `grid`, `gap-*`, `items-*`, `justify-*`          |
| **Spacing**    | `p-*`, `px-*`, `py-*`, `m-*`, `mt-*`, `mb-*`, `mx-auto`               |
| **Typography** | `text-xs` → `text-4xl`, `font-bold`, `tracking-*`, `uppercase`        |
| **Colors**     | `text-body`, `text-muted`, `text-primary`, `bg-surface`, `bg-primary` |
| **Borders**    | `border`, `rounded`, `rounded-lg`, `shadow`, `shadow-sm`              |
| **Components** | `btn`, `btn-primary`, `card`, `badge`, `input`, `panel`, `prose`      |
| **Responsive** | `md:grid-cols-1`, `md:hidden`                                         |

## Project Structure

```
nostyle-css/
├── nostyle/               # CSS framework package
│   ├── src/               # Source CSS (base, utilities, components)
│   ├── dist/              # Built output
│   └── postcss.config.cjs # PostCSS + PurgeCSS pipeline
├── docs-site-nuxt/        # Documentation site (Nuxt 4 + @nuxt/content)
├── .github/workflows/     # CI/CD (build, deploy, publish)
└── Dockerfile             # Multi-stage Docker build (dev/build/production)
```

## Development

### Prerequisites

- [pnpm](https://pnpm.io/) >= 10

### Setup

```bash
git clone https://github.com/fvrvz/nostyle-css.git
cd nostyle-css
pnpm install
```

### Scripts

```bash
pnpm run build        # Build NoStyle CSS + Nuxt docs
pnpm run dev          # Start Nuxt docs dev server
pnpm run build:css    # Build only the CSS framework
pnpm run preview      # Preview production docs build
pnpm run generate     # Static generate docs for deployment
```

### Docker

```bash
docker build --target build -t nostyle-build .
docker build --target production -t nostyle-prod .
docker run --rm -p 8080:80 nostyle-prod
```

## Tree-shaking

NoStyle uses PostCSS + PurgeCSS to strip unused classes:

```bash
cd nostyle
NOSTYLE_PURGE=1 postcss src/index.css -o dist/nostyle.treeshake.css
```

Or use the built-in script:

```bash
pnpm run build:css
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

## Author

**Faraaz Khan** — [@fvrvz](https://github.com/fvrvz)

- LinkedIn: [FaraazKhhan](https://linkedin.com/in/FaraazKhhan)
- Ko-fi: [FaySo](https://ko-fi.com/FaySo)

> Powered by **FaySo** 🚀

## License

[MIT](LICENSE) © Faraaz Khan
