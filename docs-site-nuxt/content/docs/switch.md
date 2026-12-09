---
title: Switch
description: Accessible toggle switch using role="switch" and ElementInternals form support.
---

# Switch

A binary toggle control with `role="switch"`, `aria-checked`, keyboard (`Space`/`Enter`) support, and 44px touch-friendly hit area.

::component-showcase{kind="switch" title="NsSwitch" description="Toggle checked/disabled states in the Playground tab."}
::

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` / `checked` | `boolean` | `false` | Current toggle state |
| `label` | `string` | — | Visible & accessible label |
| `disabled` | `boolean` | `false` | Disables interaction |
