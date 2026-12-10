---
title: UIKit Overview
description: Tree-shakeable, strict TypeScript UIKit powered by @nostyle/core and @fayso/nostyle-css across React, Vue, Svelte, Solid, Angular, and Astro.
---

# NoStyle UIKit

NoStyle UIKit pairs **@fayso/nostyle-css** (`6.54 KB gzip`, `@layer` cascade-isolated CSS) with **@nostyle/core** — a framework-agnostic headless state machine, accessibility, and icon registry layer — plus thin, tree-shakeable adapters for every major frontend framework.

## Package Matrix

| Package | Target | Tree-Shakeable |
| --- | --- | --- |
| `@fayso/nostyle-css` | Core CSS tokens, utilities, and component styles | Yes (PurgeCSS + `@layer`) |
| `@nostyle/core` | Headless state machines, a11y helpers, Lucide/custom icon registry | Yes (`sideEffects: false`, subpath exports) |
| `@nostyle/react` | React 18/19+ accessible components | Yes (per-component subpath exports) |
| `@nostyle/vue` | Vue 3.4+ components & `useCoreStore` | Yes (`sideEffects: false`) |
| `@nostyle/svelte` | Svelte 4/5 actions (`dialogAction`) & `toSvelteStore` | Yes (`sideEffects: false`) |
| `@nostyle/solid` | SolidJS fine-grained signals (`useCoreSignal`) & components | Yes (`sideEffects: false`) |
| `@nostyle/angular` | Angular 22+ components, services, signals, and headless bindings | Yes (`sideEffects: false`) |

## Install

```bash
# Core CSS + headless engine
pnpm add @fayso/nostyle-css @nostyle/core

# Pick your framework adapter
pnpm add @nostyle/react
pnpm add @nostyle/vue
pnpm add @nostyle/svelte
pnpm add @nostyle/solid
pnpm add @nostyle/angular
```

## Lucide & Custom Icon Registry

All adapters support **Lucide** icons out of the box as well as custom SVG strings or framework component overrides via `createIconRegistry()` or inline props:

```ts
import { Check, Sparkles } from "lucide";
import { registerIcons } from "@nostyle/core/icons";

registerIcons({
  check: Check,
  brand: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>',
});
```

## Dynamic `color-mix()` Theming

Override `--ns-primary` on `:root` and NoStyle CSS v2.1 automatically derives `--ns-primary-hover`, `--ns-primary-soft`, `--ns-primary-border`, and `--ns-ring` via native `color-mix(in srgb, ...)`.
