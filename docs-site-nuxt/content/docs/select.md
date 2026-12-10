---
title: Select & Dropdown
description: Accessible Select combobox and DropdownMenu components across React, Vue, Svelte, Solid, Angular, and Web Components.
---

# Select & DropdownMenu

Accessible single-select combobox with keyboard navigation, `aria-activedescendant`, and explicit label association.

::component-showcase{kind="select" title="Select" description="Live Preview and multi-framework Code snippets."}
::

::props-table
---
title: Select Props
rows:
  - name: modelValue / value
    type: string
    default: '""'
    description: Selected option value
  - name: label
    type: string
    description: Accessible label text
  - name: options
    type: "Array<{ value: string; label: string; disabled?: boolean }>"
    default: "[]"
    required: true
    description: Selectable items
  - name: disabled
    type: boolean
    default: "false"
    description: Disables the select trigger
---
::
