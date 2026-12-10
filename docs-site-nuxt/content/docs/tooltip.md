---
title: Tooltip
description: Accessible hover and keyboard-focus tooltips with 4 positions and optional pointer arrow.
---

# Tooltip

Supplemental hint overlay triggered on pointer hover or keyboard focus without shifting layout or stealing focus.

::component-showcase{kind="tooltip" title="Tooltip" description="Switch positions and toggle the pointer arrow below."}
::

::props-table
---
title: Tooltip Props
rows:
  - name: content
    type: "string | ReactNode"
    required: true
    description: Tooltip text or content
  - name: position
    type: '"top" | "bottom" | "left" | "right"'
    default: '"top"'
    description: Preferred placement relative to trigger
  - name: arrow
    type: boolean
    default: "true"
    description: Show directional pointer triangle
---
::
