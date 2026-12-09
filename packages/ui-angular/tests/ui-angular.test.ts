import { describe, expect, it, vi } from "vitest";
import { Check } from "lucide";
import {
  attachNsDialog,
  createNsSelect,
  createNsTabs,
  NsIconService,
  NsToastService
} from "../src/index.js";

describe("@fayso/ui-angular", () => {
  it("registers icons and renders accessible SVG via NsIconService", () => {
    const icons = new NsIconService({ check: Check });
    const svg = icons.toSvg("check", { size: 16, ariaLabel: "Saved" });
    expect(svg).toContain('aria-label="Saved"');
    expect(svg).toContain('role="img"');
  });

  it("manages dialog, tabs, select, and toast services", () => {
    const dialog = document.createElement("dialog");
    const onOpenChange = vi.fn();
    const handle = attachNsDialog(dialog, { onOpenChange });
    handle.open();
    expect(dialog.hasAttribute("open")).toBe(true);
    handle.destroy();

    const tabs = createNsTabs([{ value: "a" }, { value: "b" }]);
    tabs.select("b");
    expect(tabs.getState().value).toBe("b");

    const select = createNsSelect([{ value: "ng", label: "Angular" }]);
    select.select("ng");
    expect(select.getState().value).toBe("ng");

    const toasts = new NsToastService(0);
    toasts.store.push({ title: "Updated" });
    expect(toasts.store.getState().toasts).toHaveLength(1);
  });
});
