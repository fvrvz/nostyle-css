---
title: UIKit Overview
description: Tree-shakeable, strict TypeScript UIKit powered by @fayso/ui-core and @fayso/nostyle-css across React, Vue, Svelte, Solid, Angular, and Astro.
---

# NoStyle UIKit

NoStyle UIKit pairs **@fayso/nostyle-css** (`6.54 KB gzip`, `@layer` cascade-isolated CSS) with **@fayso/ui-core** — a framework-agnostic headless state machine, accessibility, and icon registry layer — plus thin, tree-shakeable adapters for every major frontend framework.

## Package Matrix

| Package | Target | Tree-Shakeable |
| --- | --- | --- |
| `@fayso/nostyle-css` | Core CSS tokens, utilities, and component styles | Yes (PurgeCSS + `@layer`) |
| `@fayso/ui-core` | Headless state machines, a11y helpers, Lucide/custom icon registry | Yes (`sideEffects: false`, subpath exports) |
| `@fayso/ui-react` | React 18/19+ accessible components | Yes (per-component subpath exports) |
| `@fayso/ui-vue` | Vue 3.4+ components & `useCoreStore` | Yes (`sideEffects: false`) |
| `@fayso/ui-svelte` | Svelte 4/5 actions (`dialogAction`) & `toSvelteStore` | Yes (`sideEffects: false`) |
| `@fayso/ui-solid` | SolidJS fine-grained signals (`useCoreSignal`) & components | Yes (`sideEffects: false`) |
| `@fayso/ui-angular` | Angular `NsIconService`, `NsToastService`, `attachNsDialog` | Yes (`sideEffects: false`) |

## Install

```bash
# Core CSS + headless engine
pnpm add @fayso/nostyle-css @fayso/ui-core

# Pick your framework adapter
pnpm add @fayso/ui-react
pnpm add @fayso/ui-vue
pnpm add @fayso/ui-svelte
pnpm add @fayso/ui-solid
pnpm add @fayso/ui-angular
```

## Lucide & Custom Icon Registry

All adapters support **Lucide** icons out of the box as well as custom SVG strings or framework component overrides via `createIconRegistry()` or inline props:

```ts
import { Check, Sparkles } from "lucide";
import { registerIcons } from "@fayso/ui-core/icons";

registerIcons({
  check: Check,
  brand: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>',
});
```

## Dynamic `color-mix()` Theming

Override `--ns-primary` on `:root` and NoStyle CSS v2.1 automatically derives `--ns-primary-hover`, `--ns-primary-soft`, `--ns-primary-border`, and `--ns-ring` via native `color-mix(in srgb, ...)`.
