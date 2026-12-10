---
title: Dialog & Drawer
description: Accessible modal Dialogs, 4-side animated Drawers, custom header/footer slots, and programmatic DialogService / ConfirmService / DrawerService.
---

# Dialog & Drawer

Both **Dialog** and **Drawer** support custom `#header` and `#footer` slots for multi-button actions, plus programmatic `DialogService`, `ConfirmService`, and `DrawerService`.

## Dialog

::component-showcase{kind="dialog" title="Dialog" description="Click Open Dialog to inspect modal focus & footer actions."}
::

## 4-Side Animated Drawer

::component-showcase{kind="drawer" title="Drawer" description="Switch between left, right, top, and bottom edges."}
::

::props-table
---
title: Dialog & Drawer Props
rows:
  - name: open
    type: boolean
    default: "false"
    required: true
    description: Controls open/closed state (v-model:open in Vue)
  - name: side
    type: '"left" | "right" | "top" | "bottom"'
    default: '"right"'
    description: Viewport edge from which the Drawer slides in
  - name: header / footer
    type: "Slot / ReactNode / Snippet"
    description: Custom header and multi-button footer content
---
::
