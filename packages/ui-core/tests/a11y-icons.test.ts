import { beforeEach, describe, expect, it } from "vitest";
import { Check, ChevronDown } from "lucide";
import {
  createIconRegistry,
  getNextRovingIndex,
  iconNodeToSvg,
  resetIdCounter
} from "../src/index.js";

describe("@fayso/ui-core a11y & icons", () => {
  beforeEach(() => {
    resetIdCounter();
  });

  it("handles roving focus wrapping and disabled items", () => {
    const next = getNextRovingIndex("ArrowRight", {
      currentIndex: 0,
      itemCount: 3,
      isDisabled: (i) => i === 1
    });
    expect(next).toBe(2);

    const wrapped = getNextRovingIndex("ArrowRight", {
      currentIndex: 2,
      itemCount: 3,
      loop: true
    });
    expect(wrapped).toBe(0);
  });

  it("registers Lucide and custom SVG icons and serializes SVG", () => {
    const registry = createIconRegistry({
      check: Check,
      chevron: ChevronDown,
      brand: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>'
    });

    expect(registry.has("check")).toBe(true);
    expect(registry.get("check")?.kind).toBe("lucide");
    expect(registry.get("brand")?.kind).toBe("svg");

    const svg = iconNodeToSvg(Check, { size: 20, ariaLabel: "Done" });
    expect(svg).toContain('width="20"');
    expect(svg).toContain('aria-label="Done"');
    expect(svg).toContain("<path");
  });
});
