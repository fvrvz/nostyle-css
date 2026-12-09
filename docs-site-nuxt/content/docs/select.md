---
title: Select & Dropdown
description: Accessible combobox select and action menus powered by @nostyle/core.
---

# Select & DropdownMenu

Accessible single-select combobox with keyboard navigation, `aria-activedescendant`, and label association.

::component-showcase{kind="select" title="NsSelect" description="Live Preview, Code across frameworks, and Playground."}
::

## Props & Options

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` / `value` | `string` | `""` | Selected option value |
| `label` | `string` | — | Accessible `<label>` text |
| `options` | `Array<{ value: string; label: string; disabled?: boolean }>` | `[]` | Selectable items |
| `disabled` | `boolean` | `false` | Disables the select trigger |
