---
title: Icons & IconRegistry
description: Use Lucide icons by default or register custom SVG icons globally with @nostyle/core/icons.
---

# Icons & IconRegistry

NoStyle UIKit uses **Lucide** icons by default and exposes `IconRegistry` from `@nostyle/core/icons` so you can register custom brand SVGs or override built-in icons across all frameworks.

::component-showcase{kind="icons" title="IconRegistry & Lucide Icons" description="Custom registered SVG alongside Lucide icons."}
::

::props-table
---
title: IconRegistry API
rows:
  - name: IconRegistry.register(name, svg)
    type: "(name: string, svg: string | LucideIconNode) => void"
    required: true
    description: Registers or overrides a named icon globally
  - name: IconRegistry.get(name)
    type: "(name: string) => IconEntry | undefined"
    description: Retrieves a registered icon entry
  - name: IconRegistry.has(name)
    type: "(name: string) => boolean"
    description: Checks if an icon is registered
---
::
