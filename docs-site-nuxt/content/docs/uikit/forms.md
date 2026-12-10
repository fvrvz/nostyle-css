---
title: Input & Textarea
description: Accessible Input and Textarea components with label association, hints, errors, and disabled states.
---

# Input & Textarea

Labeled `Input` and `Textarea` components with automatic `for`/`id` association, `aria-describedby` hints/errors, and `disabled` state.

::component-showcase{kind="input" title="Input" description="Live preview and multi-framework code snippets."}
::

::props-table{title="Input & Textarea Props" :rows='[{"name":"label","type":"string","required":true,"description":"Visible label bound to the control id"},{"name":"modelValue / value","type":"string","default":"\"\"","description":"Controlled or bound input value"},{"name":"hint","type":"string","description":"Helper text linked via aria-describedby"},{"name":"error","type":"string","description":"Validation message setting aria-invalid=true"},{"name":"disabled","type":"boolean","default":"false","description":"Disables editing and dims the control"}]'}
::
