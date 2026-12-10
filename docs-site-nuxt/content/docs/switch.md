---
title: Switch
description: Accessible toggle switch using role="switch" and ElementInternals form participation.
---

# Switch

A binary toggle control with `role="switch"`, `aria-checked`, keyboard (`Space`/`Enter`) support, and 44px touch-friendly hit area.

::component-showcase{kind="switch" title="Switch" description="Toggle checked and disabled states directly in Preview."}
::

::props-table
---
title: Switch Props
rows:
  - name: modelValue / checked
    type: boolean
    default: "false"
    description: Current toggle state
  - name: label
    type: string
    description: Visible & accessible label
  - name: disabled
    type: boolean
    default: "false"
    description: Disables interaction
---
::
