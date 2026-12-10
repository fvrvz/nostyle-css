---
title: DataTable & Pagination
description: Fluid full-width DataTable with search icon, column filters, sorting, custom cell & expandable accordion row slots, and compact 3-step Pagination.
---

# DataTable & Pagination

Responsive full-width tabular display with horizontal mobile scrolling, column sorting, search & column filters, custom cell renderers, expandable accordion rows, and compact `< 1 2 3 ... >` pagination.

::component-showcase{kind="data-table" title="DataTable & Pagination" description="Search, filter by runtime, sort columns, and click any row to expand."}
::

::props-table
---
title: DataTable & Pagination Props
rows:
  - name: columns
    type: "Array<{ key: string; label: string; sortable?: boolean }>"
    required: true
    description: Column definitions
  - name: rows
    type: "Array<Record<string, unknown>>"
    required: true
    description: Row data records
  - name: maxVisiblePages
    type: number
    default: "3"
    description: Maximum numeric page buttons before collapsing with ellipsis
---
::
