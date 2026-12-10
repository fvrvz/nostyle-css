import { describe, expect, it, vi } from "vitest";
import { mount, unmount } from "svelte";
import { Check } from "lucide";
import Progress from "../src/components/Progress.svelte";
import { createSwitchController } from "@nostyle/core/machines/controls";
import {
  dialogAction,
  renderSvelteIcon,
  toSvelteStore
} from "../src/index.js";

describe("@nostyle/svelte", () => {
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

  it("renders Progress with a native progress element", () => {
    const target = document.createElement("div");
    document.body.appendChild(target);
    const component = mount(Progress, {
      target,
      props: { value: 40, max: 80, label: "Upload" }
    });
    const progress = target.querySelector("progress");

    expect(progress?.getAttribute("aria-label")).toBe("Upload");
    expect(progress?.getAttribute("max")).toBe("80");
    expect(progress?.getAttribute("value")).toBe("40");
    unmount(component);
    target.remove();
  });
});
