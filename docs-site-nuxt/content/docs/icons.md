---
title: Icons & IconRegistry
description: Use Lucide icons by default or register custom SVG icons globally with @nostyle/core/icons.
---

# Icons & IconRegistry

NoStyle UIKit uses **Lucide** icons by default and exposes `IconRegistry` from `@nostyle/core/icons` so you can override built-in icons or register brand SVGs across React, Vue, Svelte, Solid, Angular, and Lit.

::component-showcase{kind="icons" title="Icons & IconRegistry" description="Switch between Preview, Code, and Playground."}
::

## Registering Custom Icons

```ts
import { IconRegistry } from "@nostyle/core/icons";

IconRegistry.register("brand-mark", '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg>');
```

## API Reference

| Export | Type | Description |
| --- | --- | --- |
| `IconRegistry.register(name, svg)` | `(name: string, svg: string) => void` | Registers or overrides a named SVG icon |
| `IconRegistry.get(name)` | `(name: string) => string \| undefined` | Retrieves a registered SVG string |
| `IconRegistry.has(name)` | `(name: string) => boolean` | Checks if an icon is registered |
