---
title: Alert & Toast
description: Inline Alert banners and floating Toast notification stacks with custom slots and programmatic services.
---

# Alert & Toast

Use **Alert** for persistent inline status banners and **Toast** for non-blocking floating notifications. Both support custom header/action slots and programmatic services (`AlertService` / `ToastService`).

## Inline Alert

::component-showcase{kind="alert" title="Alert" description="Supports header, default body, and actions slots."}
::

## Floating Toast Stack

::component-showcase{kind="toast" title="Toast" description="Triggers real floating notifications in the bottom-right region."}
::

::props-table
---
title: Alert & Toast Props
rows:
  - name: variant
    type: '"info" | "success" | "warning" | "danger"'
    default: '"info"'
    description: Visual semantic tone and status icon
  - name: title
    type: string
    description: Heading text (overridable via header slot)
  - name: duration
    type: number
    default: "4500"
    description: Auto-dismiss timeout in milliseconds (Toast)
---
::
