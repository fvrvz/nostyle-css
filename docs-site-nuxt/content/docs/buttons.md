---
title: Buttons
description: Predefined button styles for primary actions and status states.
previews:
  - title: Primary & Secondary
    code: |
      <div class="flex gap-3">
        <button class="btn btn-primary">Primary</button>
        <button class="btn btn-secondary">Secondary</button>
      </div>
  - title: Status Variants
    code: |
      <div class="flex gap-3">
        <button class="btn btn-success">Success</button>
        <button class="btn btn-warning">Warning</button>
        <button class="btn btn-danger">Danger</button>
      </div>
---

# Buttons

::component-showcase{kind="button" title="Button" description="Toggle variant, size, disabled, and loading states directly in Preview."}
::

NoStyle ships button variants with consistent sizing and subtle hover animation.

Apply `.btn` as the base, then add a modifier like `.btn-primary`, `.btn-secondary`, `.btn-success`, `.btn-warning`, or `.btn-danger`.

```html
<button class="btn btn-primary">Save Changes</button>
<button class="btn btn-secondary">Cancel</button>
```
