---
title: DatePicker
description: Locale-aware date picker built on native calendar semantics and @nostyle/core/data.
---

# DatePicker

Accessible date input and calendar state machine with `min`/`max` bounds and strict TypeScript bindings.

::component-showcase{kind="date-picker" title="NsDatePicker" description="Interactive date selection with framework code snippets."}
::

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` / `value` | `string` | `""` | ISO `YYYY-MM-DD` date string |
| `label` | `string` | — | Field label |
| `min` / `max` | `string` | — | Optional ISO date bounds |
