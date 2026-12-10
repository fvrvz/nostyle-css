import { describe, expect, it, vi } from "vitest";
import { createRoot } from "solid-js";
import { render } from "solid-js/web";
import { Check } from "lucide";
import { createSwitchController } from "@nostyle/core/machines/controls";
import {
  Button,
  Progress,
  renderSolidIconSvg,
  useCoreSignal
} from "../src/index.js";

describe("@nostyle/solid", () => {
  it("subscribes ui-core store to SolidJS signal", () => {
    const sw = createSwitchController({ defaultChecked: false });
    const { sig, dispose } = createRoot((d) => ({
      sig: useCoreSignal(sw),
      dispose: d
    }));
    expect(sig().checked).toBe(false);
    sw.toggle();
    expect(sig().checked).toBe(true);
    dispose();
  });

  it("renders Button with type='button' and aria-disabled", () => {
    const onClick = vi.fn();
    createRoot((dispose) => {
      const btn = Button({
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

  it("renders Progress with a native progress element", () => {
    const host = document.createElement("div");
    const dispose = render(() => Progress({ value: 40, max: 80, label: "Upload" }), host);
    const progress = host.querySelector("progress");

    expect(progress?.getAttribute("aria-label")).toBe("Upload");
    expect(progress?.getAttribute("max")).toBe("80");
    expect(progress?.getAttribute("value")).toBe("40");
    dispose();
  });
});
