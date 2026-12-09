---
title: DataTable & Pagination
description: Responsive data tables and accessible pagination controls powered by @nostyle/core/data.
---

# DataTable & Pagination

Structured tabular data display paired with accessible `aria-current="page"` pagination controls.

::component-showcase{kind="data-table" title="NsDataTable & NsPagination" description="Interactive table + pagination."}
::

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `Array<{ key: string; label: string }>` | `[]` | Column definitions |
| `rows` | `Array<Record<string, unknown>>` | `[]` | Row records |
| `page` *(Pagination)* | `number` | `1` | Current 1-indexed page |
| `totalPages` *(Pagination)* | `number` | `1` | Total number of pages |
