import { describe, expect, it, vi } from "vitest";
import {
  createDialogController,
  createDrawerController,
  createDropdownMenuController,
  createPopoverController
} from "../src/index.js";

describe("@fayso/ui-core overlays", () => {
  it("manages Dialog and Popover controllers", async () => {
    const dialog = createDialogController({ closedBy: "any" });
    expect(dialog.getDialogProps()["data-state"]).toBe("closed");
    dialog.open();
    expect(dialog.getDialogProps()["data-state"]).toBe("open");
    await dialog.close();
    expect(dialog.getDialogProps()["data-state"]).toBe("closed");

    const popover = createPopoverController({ mode: "manual" });
    popover.toggle();
    expect(popover.getPopoverProps()["data-state"]).toBe("open");
    expect(popover.getTriggerProps()["aria-expanded"]).toBe(true);
  });

  it("manages Drawer and DropdownMenu controllers", () => {
    const drawer = createDrawerController({ side: "left" });
    drawer.open();
    expect(drawer.getDrawerProps()["data-state"]).toBe("open");
    expect(drawer.getDrawerProps()["data-side"]).toBe("left");

    const onMenu = vi.fn();
    const menu = createDropdownMenuController({
      items: [
        { id: "edit", label: "Edit", onSelect: onMenu },
        { id: "del", label: "Delete", disabled: true }
      ]
    });
    menu.handleKeyDown("ArrowDown");
    menu.handleKeyDown("Enter");
    expect(onMenu).toHaveBeenCalledTimes(1);
    expect(menu.getState().open).toBe(false);
  });
});
