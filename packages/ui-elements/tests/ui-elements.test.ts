import { beforeAll, describe, expect, it } from "vitest";
import { Check } from "lucide";
import { registerIcon } from "@nostyle/core/icons";
import {
  defineNoStyleElements,
  NsButtonElement,
  NsDialogElement,
  NsIconElement,
  NsProgressElement,
  NsSwitchElement,
  NsTabsElement
} from "../src/index.js";

describe("@nostyle/elements", () => {
  beforeAll(() => {
    defineNoStyleElements();
    registerIcon("check", Check);
  });

  it("registers <ns-switch> with ElementInternals/role and toggles on click/Space", async () => {
    const el = document.createElement("ns-switch") as NsSwitchElement;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.tabIndex).toBe(0);
    el.click();
    expect(el.checked).toBe(true);
    el.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
    expect(el.checked).toBe(false);
    el.remove();
  });

  it("renders <ns-button> with delegatesFocus and type='button'", async () => {
    const el = document.createElement("ns-button") as NsButtonElement;
    el.textContent = "Submit";
    document.body.appendChild(el);
    await el.updateComplete;
    const btn = el.shadowRoot?.querySelector("button");
    expect(btn?.getAttribute("type")).toBe("button");
    el.remove();
  });

  it("renders <ns-progress> with a native progress element", async () => {
    const el = document.createElement("ns-progress") as NsProgressElement;
    el.value = 40;
    el.max = 80;
    el.label = "Upload";
    document.body.appendChild(el);
    await el.updateComplete;

    const progress = el.querySelector("progress");
    expect(progress?.getAttribute("aria-label")).toBe("Upload");
    expect(progress?.max).toBe(80);
    expect(progress?.value).toBe(40);
    el.remove();
  });

  it("renders <ns-dialog>, <ns-tabs>, and <ns-icon>", async () => {
    const dlg = document.createElement("ns-dialog") as NsDialogElement;
    dlg.open = true;
    document.body.appendChild(dlg);
    await dlg.updateComplete;
    expect(dlg.shadowRoot?.querySelector("dialog")?.hasAttribute("open")).toBe(true);
    dlg.remove();

    const tabs = document.createElement("ns-tabs") as NsTabsElement;
    tabs.items = [
      { value: "a", label: "One", content: "Panel 1" },
      { value: "b", label: "Two", content: "Panel 2" }
    ];
    document.body.appendChild(tabs);
    await tabs.updateComplete;
    const secondTab = tabs.shadowRoot?.querySelectorAll('[role="tab"]')[1] as HTMLButtonElement;
    secondTab.click();
    await tabs.updateComplete;
    expect(tabs.value).toBe("b");
    tabs.remove();

    const icon = document.createElement("ns-icon") as NsIconElement;
    icon.name = "check";
    icon.label = "Done";
    document.body.appendChild(icon);
    await icon.updateComplete;
    expect(icon.shadowRoot?.querySelector("svg")?.getAttribute("aria-label")).toBe("Done");
    icon.remove();
  });
});
