---
title: Slider
description: Accessible range slider with step snapping, live value readout, and keyboard navigation.
---

# Slider

Accessible range control with step snapping, keyboard support (`Arrow` / `PageUp` / `PageDown` / `Home` / `End`), and `Slider` / `<ns-slider>` bindings.

::component-showcase{kind="slider" title="Slider" description="Drag the slider or use arrow keys."}
::

::props-table
---
title: Slider Props
rows:
  - name: modelValue / value
    type: number
    default: "50"
    description: Current numeric value
  - name: min
    type: number
    default: "0"
    description: Minimum allowed value
  - name: max
    type: number
    default: "100"
    description: Maximum allowed value
  - name: step
    type: number
    default: "1"
    description: Step increment interval
  - name: disabled
    type: boolean
    default: "false"
    description: Disables pointer and keyboard interaction
---
::
