---
title: Date, Time & DateTime
description: Region-aware DatePicker, TimePicker, and DateTimePicker powered by Intl.DateTimeFormat with locale & format overrides.
---

# Date, Time & DateTime Pickers

All three pickers automatically format dates and 12h/24h clocks based on the user's browser region (`Intl.DateTimeFormat`), and expose `locale`, `format`, and `hourCycle` override props.

## DatePicker

::component-showcase{kind="date-picker" title="DatePicker" description="Switch regions below to test automatic locale formatting."}
::

## TimePicker

::component-showcase{kind="time-picker" title="TimePicker" description="Auto-detects 12h/24h clock by region or overrides via hourCycle."}
::

## DateTimePicker

::component-showcase{kind="datetime-picker" title="DateTimePicker" description="Unified date + time selection with region-aware output."}
::

::props-table
---
title: Date / Time / DateTime Props
rows:
  - name: locale
    type: string
    default: "Browser locale"
    description: BCP 47 locale tag (e.g. en-US, en-GB, en-IN, ja-JP)
  - name: format
    type: "Intl.DateTimeFormatOptions | ((iso, locale) => string)"
    default: "{ dateStyle: 'medium' }"
    description: Override default region date formatting
  - name: hourCycle
    type: '"12" | "24"'
    default: "Auto-detected"
    description: Override 12-hour or 24-hour clock display
  - name: minIso / maxIso
    type: string
    description: Optional ISO YYYY-MM-DD bounds
---
::
