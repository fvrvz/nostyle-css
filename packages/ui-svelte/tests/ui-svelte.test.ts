import { describe, expect, it, vi } from "vitest";
import { Check } from "lucide";
import { createSwitchController } from "@fayso/ui-core/machines/controls";
import {
  dialogAction,
  renderSvelteIcon,
  toSvelteStore
} from "../src/index.js";

describe("@fayso/ui-svelte", () => {
  it("adapts ui-core store to Svelte readable store contract", () => {
    const sw = createSwitchController({ defaultChecked: false });
    const svelteStore = toSvelteStore(sw);
    const seen: boolean[] = [];
    const unsub = svelteStore.subscribe((s) => seen.push(s.checked));
    sw.toggle();
    unsub();
    expect(seen).toEqual([false, true]);
  });

  it("handles dialogAction open/close lifecycle", () => {
    const dialog = document.createElement("dialog");
    const onOpenChange = vi.fn();
    const action = dialogAction(dialog, { open: true, onOpenChange });
    expect(dialog.hasAttribute("open")).toBe(true);
    action.update({ open: false, onOpenChange });
    action.destroy();
  });

  it("renders accessible Lucide SVG string", () => {
    const svg = renderSvelteIcon(Check, { size: 20, ariaLabel: "Done" });
    expect(svg).toContain('aria-label="Done"');
    expect(svg).toContain('role="img"');
  });
});
