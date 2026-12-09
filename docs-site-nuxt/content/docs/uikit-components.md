---
title: UIKit Components
description: Accessible, Modern Web Guidance compliant components across Dialog, Popover, Tabs, Accordion, Select, Controls, Toast, Command, Table, and Pagination.
---

# UIKit Components

Every component in NoStyle UIKit follows **Modern Web Guidance** platform standards: native `<dialog>` top-layer modals, native `[popover]` + `popover="hint"` tooltips, `<details>`/`<summary>` accordions, explicit `for`/`id` labels, `aria-describedby` error wiring, and `44px` coarse-pointer touch targets.

## React Example (`@fayso/ui-react`)

```tsx
import { useState } from "react";
import { Button, Dialog, Input, Select, Switch, Tabs } from "@fayso/ui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("pro");

  return (
    <div className="stack">
      <Input label="Workspace name" hint="Used in URLs" required />
      <Select
        label="Plan"
        value={plan}
        onValueChange={setPlan}
        options={[
          { value: "free", label: "Free" },
          { value: "pro", label: "Pro" }
        ]}
      />
      <Switch label="Enable notifications" defaultChecked />
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Confirm Action">
        <p>Uses native &lt;dialog&gt; showModal() and top-layer transitions.</p>
      </Dialog>
    </div>
  );
}
```

## Subpath Imports for Zero Unused Code

```ts
import { Button } from "@fayso/ui-react/button";
import { Dialog } from "@fayso/ui-react/dialog";
import { Select } from "@fayso/ui-react/select";
import { createTabsController } from "@fayso/ui-core/machines/tabs";
```

## Built-in Accessibility Guarantees

- **Native `<dialog>`**: Uses `showModal()`, `closedby="any"` + pointer light-dismiss fallback, and `@starting-style` + `closeTopLayerDialog()` exit transitions without redundant `role="dialog"` or `aria-modal`.
- **Tabs**: Single-row horizontal scroll tablist with roving `tabindex`, `aria-selected`, and `border-block-end` active indicator visible in Forced Colors Mode.
- **Accordion**: Choose zero-JS `NativeAccordion` (`<details>`/`<summary>` with `interpolate-size: allow-keywords`) or heading-navigable `Accordion`.
- **Forms**: Explicit `<label for="...">`, `aria-describedby` for hints/errors, and `type="button"` default on non-submit buttons.
