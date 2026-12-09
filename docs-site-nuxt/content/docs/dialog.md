---
title: Dialog & Drawer
description: Native top-layer <dialog> modals and slide-over Drawers with focus restoration.
---

# Dialog & Drawer

Built on the native HTML `<dialog>` element (`showModal()`) for automatic top-layer stacking, `Escape` key dismissal, and backdrop handling.

::component-showcase{kind="dialog" title="NsDialog" description="Native top-layer modal dialog."}
::

## Slide-over Drawer

::component-showcase{kind="drawer" title="NsDrawer" description="Switch between left and right sides in the Playground tab."}
::

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Controls open/closed state |
| `title` | `string` | — | Accessible dialog heading |
| `side` *(Drawer)* | `"left" \| "right"` | `"right"` | Slide-in edge |
