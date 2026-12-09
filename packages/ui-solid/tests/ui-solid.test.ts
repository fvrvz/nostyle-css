import { describe, expect, it, vi } from "vitest";
import { createRoot, flush } from "solid-js";
import { Check } from "lucide";
import { createSwitchController } from "@fayso/ui-core/machines/controls";
import {
  NsButton,
  renderSolidIconSvg,
  useCoreSignal
} from "../src/index.js";

describe("@fayso/ui-solid", () => {
  it("subscribes ui-core store to SolidJS signal", () => {
    const sw = createSwitchController({ defaultChecked: false });
    const { sig, dispose } = createRoot((d) => ({
      sig: useCoreSignal(sw),
      dispose: d
    }));
    expect(sig().checked).toBe(false);
    sw.toggle();
    flush();
    expect(sig().checked).toBe(true);
    dispose();
  });

  it("renders NsButton with type='button' and aria-disabled", () => {
    const onClick = vi.fn();
    createRoot((dispose) => {
      const btn = NsButton({
        ariaDisabled: true,
        onClick,
        label: "Save"
      });
      expect(btn.getAttribute("type")).toBe("button");
      expect(btn.getAttribute("aria-disabled")).toBe("true");
      btn.click();
      expect(onClick).not.toHaveBeenCalled();
      dispose();
    });
  });

  it("renders accessible Lucide SVG string", () => {
    const svg = renderSolidIconSvg(Check, { ariaLabel: "Verified" });
    expect(svg).toContain('aria-label="Verified"');
  });
});
