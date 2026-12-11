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
- **CSS-only styling** — the CSS package adds no JavaScript runtime
- **Layer-isolated styles** — `@layer`, CSS custom properties, `light-dark()`, and `color-mix()`
- **Modular CSS** — import base styles, utilities, components, or the full bundle
- **Production-checked size** — the CSS budget is verified in CI
- **Multi-framework UIKit** — a shared headless core with adapters for **React**, **Vue**, **Svelte**, **SolidJS**, **Angular**, and **Lit**
- **Shared primitives** — accessible state machines, theme and icon services, and lifecycle-aware debounce/throttle helpers

## Packages

| Package | Version | Downloads | Description |
| --- | --- | --- | --- |
| [`@fayso/nostyle-css`](https://www.npmjs.com/package/@fayso/nostyle-css) | [![npm](https://img.shields.io/npm/v/@fayso/nostyle-css)](https://www.npmjs.com/package/@fayso/nostyle-css) | [![downloads](https://img.shields.io/npm/dm/@fayso/nostyle-css)](https://www.npmjs.com/package/@fayso/nostyle-css) | Core `@layer` CSS tokens (`light-dark()`, `color-mix()`), fluid utilities, and component styles |
| [`@nostyle/core`](https://www.npmjs.com/package/@nostyle/core) | [![npm](https://img.shields.io/npm/v/@nostyle/core)](https://www.npmjs.com/package/@nostyle/core) | [![downloads](https://img.shields.io/npm/dm/@nostyle/core)](https://www.npmjs.com/package/@nostyle/core) | Headless dialog, popover, drawer, menu, form-control, date/time, table, pagination, toast, command, theme, icon, accessibility, and timing primitives |
| [`@nostyle/react`](https://www.npmjs.com/package/@nostyle/react) | [![npm](https://img.shields.io/npm/v/@nostyle/react)](https://www.npmjs.com/package/@nostyle/react) | [![downloads](https://img.shields.io/npm/dm/@nostyle/react)](https://www.npmjs.com/package/@nostyle/react) | React 18+ components, theme provider, headless services, and timing hooks |
| [`@nostyle/vue`](https://www.npmjs.com/package/@nostyle/vue) | [![npm](https://img.shields.io/npm/v/@nostyle/vue)](https://www.npmjs.com/package/@nostyle/vue) | [![downloads](https://img.shields.io/npm/dm/@nostyle/vue)](https://www.npmjs.com/package/@nostyle/vue) | Vue 3 components, theme/store composables, services, and timing helpers |
| [`@nostyle/svelte`](https://www.npmjs.com/package/@nostyle/svelte) | [![npm](https://img.shields.io/npm/v/@nostyle/svelte)](https://www.npmjs.com/package/@nostyle/svelte) | [![downloads](https://img.shields.io/npm/dm/@nostyle/svelte)](https://www.npmjs.com/package/@nostyle/svelte) | Svelte components, actions, reactive stores, services, and timing helpers |
| [`@nostyle/solid`](https://www.npmjs.com/package/@nostyle/solid) | [![npm](https://img.shields.io/npm/v/@nostyle/solid)](https://www.npmjs.com/package/@nostyle/solid) | [![downloads](https://img.shields.io/npm/dm/@nostyle/solid)](https://www.npmjs.com/package/@nostyle/solid) | Solid components, fine-grained signals, services, and timing helpers |
| [`@nostyle/angular`](https://www.npmjs.com/package/@nostyle/angular) | [![npm](https://img.shields.io/npm/v/@nostyle/angular)](https://www.npmjs.com/package/@nostyle/angular) | [![downloads](https://img.shields.io/npm/dm/@nostyle/angular)](https://www.npmjs.com/package/@nostyle/angular) | Angular 22+ components, services, directives/helpers, and timing utilities |
| [`@nostyle/elements`](https://www.npmjs.com/package/@nostyle/elements) | [![npm](https://img.shields.io/npm/v/@nostyle/elements)](https://www.npmjs.com/package/@nostyle/elements) | [![downloads](https://img.shields.io/npm/dm/@nostyle/elements)](https://www.npmjs.com/package/@nostyle/elements) | Lit 3 custom elements, form-associated controls, theme/icon services, and timing controllers |

The CSS framework remains published as `@fayso/nostyle-css`; UIKit packages use the `@nostyle/*` scope.

## Quick Start

### Install

```bash
pnpm add @fayso/nostyle-css
# For the React UIKit:
pnpm add @nostyle/react lucide-react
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

### React UIKit

```tsx
import "@fayso/nostyle-css";
import { Button } from "@nostyle/react/button";

export function App() {
  return <Button variant="primary">Get started</Button>;
}
```

## UIKit Timing

The headless core exports `debounce` and `throttle` from `@nostyle/core/timing`. Both default to 250 ms; debounced callbacks also support `cancel()` and `flush()`.

```ts
import { debounce, throttle } from "@nostyle/core/timing";

const search = debounce((query: string) => fetchResults(query), 300);
search("no");
search.cancel(); // Cancel the pending call, or use search.flush() to invoke it now.
```

Framework packages also expose lifecycle-aware value, callback, store, signal, and controller helpers. See each package README for its framework-specific API.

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

## CSS Entry Points

| Import | Contents |
| --- | --- |
| `@fayso/nostyle-css` | Full CSS bundle |
| `@fayso/nostyle-css/css/full` | Full CSS bundle |
| `@fayso/nostyle-css/base` | Reset and theme tokens |
| `@fayso/nostyle-css/utilities` | Utility classes |
| `@fayso/nostyle-css/components` | Component styles |
| `@fayso/nostyle-css/css/treeshake` | Purged CSS bundle |

See the [CSS documentation](https://nostylecss.byfaraaz.com/docs) for the complete utility and component reference.

## Project Structure

```
nostyle-css/
├── nostyle/               # CSS package
├── packages/
│   ├── ui-core/           # Headless machines, services, and timing
│   ├── ui-react/          # React adapter
│   ├── ui-vue/            # Vue adapter
│   ├── ui-svelte/         # Svelte adapter
│   ├── ui-solid/          # Solid adapter
│   ├── ui-angular/        # Angular adapter
│   └── ui-elements/       # Lit custom elements
├── docs-site-nuxt/        # Documentation site
├── e2e/                   # Playwright and axe checks
└── .github/workflows/     # CI, Pages deployment, and package publishing
```

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) 24
- [pnpm](https://pnpm.io/) >= 10

### Setup

```bash
git clone https://github.com/fvrvz/nostyle-css.git
cd nostyle-css
pnpm install
```

### Scripts

```bash
pnpm run build         # Build all workspace packages
pnpm run build:css     # Build only the CSS package
pnpm run build:docs    # Build the documentation site
pnpm run typecheck     # Typecheck all packages
pnpm run test          # Run unit tests
pnpm run check:size    # Verify the CSS size budget
pnpm run test:e2e      # Run Playwright tests
pnpm run generate      # Generate static docs for deployment
pnpm run dev           # Start the documentation site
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

## Package Releases

Release tags use the CSS package version (for example, `v2.1.3`) and must point to a commit on `master`. The workflow verifies and builds the workspace, then publishes `@fayso/nostyle-css` and the `@nostyle/*` UIKit packages.

Configure npm Trusted Publishing for each package to use the `fvrvz/nostyle-css` repository and `publish-package.yml` workflow, with direct publishing allowed. The workflow publishes through OIDC with provenance and does not fall back to npm tokens.

Use npm CLI 11.15.0 or later to configure trust for every package:

```sh
for package in \
  @fayso/nostyle-css \
  @nostyle/core \
  @nostyle/react \
  @nostyle/vue \
  @nostyle/svelte \
  @nostyle/solid \
  @nostyle/angular \
  @nostyle/elements
do
  npx --yes npm@latest trust github "$package" \
    --repository fvrvz/nostyle-css \
    --file publish-package.yml \
    --allow-publish
done
```

Each new configuration must complete a successful OIDC publish within two days or it expires; a dry run does not count. Configure trust shortly before a release that publishes new package versions.

If a release run fails after publishing only some packages, dispatch this workflow from `master` with the existing tag as `release_tag` (for example, `v2.1.3`). The workflow skips package versions already present on npm and publishes the remaining versions.

## Author

**Faraaz Khan** — [@fvrvz](https://github.com/fvrvz)

- LinkedIn: [FaraazKhhan](https://linkedin.com/in/FaraazKhhan)
- Ko-fi: [FaySo](https://ko-fi.com/FaySo)

> Powered by **FaySo** 🚀

## License

[MIT](LICENSE) © Faraaz Khan
