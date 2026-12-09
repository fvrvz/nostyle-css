import { describe, expect, it, vi } from "vitest";
import {
  createAccordionController,
  createCheckboxController,
  createRadioGroupController,
  createSelectController,
  createSwitchController,
  createTabsController
} from "../src/index.js";

describe("@fayso/ui-core controls & navigation", () => {
  it("manages Tabs state and keyboard navigation", () => {
    const onChange = vi.fn();
    const tabs = createTabsController({
      items: [
        { value: "overview" },
        { value: "api", disabled: true },
        { value: "examples" }
      ],
      onValueChange: onChange
    });

    expect(tabs.getTabProps("overview")["aria-selected"]).toBe(true);
    const next = tabs.handleKeyDown("ArrowRight", "overview");
    expect(next).toBe("examples");
    expect(onChange).toHaveBeenCalledWith("examples");
    expect(tabs.getPanelProps("overview").hidden).toBe(true);
    expect(tabs.getPanelProps("examples").hidden).toBe(false);
  });

  it("manages Accordion single & multiple modes", () => {
    const single = createAccordionController({ defaultValue: ["a"] });
    single.toggle("b");
    expect(single.isExpanded("a")).toBe(false);
    expect(single.isExpanded("b")).toBe(true);

    const multi = createAccordionController({ multiple: true, defaultValue: ["a"] });
    multi.toggle("b");
    expect(multi.isExpanded("a")).toBe(true);
    expect(multi.isExpanded("b")).toBe(true);
  });

  it("manages Select filtering, keyboard navigation, and selection", () => {
    const onSelect = vi.fn();
    const select = createSelectController({
      options: [
        { value: "react", label: "React" },
        { value: "vue", label: "Vue" },
        { value: "svelte", label: "Svelte", disabled: true }
      ],
      onValueChange: onSelect
    });

    select.handleKeyDown("ArrowDown");
    expect(select.getState().open).toBe(true);
    select.handleKeyDown("ArrowDown");
    select.handleKeyDown("Enter");
    expect(select.getState().value).toBe("vue");
    expect(select.getState().open).toBe(false);
    expect(onSelect).toHaveBeenCalledWith("vue");

    select.setSearchQuery("rea");
    expect(select.getFilteredOptions()).toHaveLength(1);
  });

  it("manages Switch, Checkbox, and RadioGroup controls", () => {
    const sw = createSwitchController({ defaultChecked: false });
    sw.toggle();
    expect(sw.getSwitchProps()["aria-checked"]).toBe(true);
    expect(sw.getSwitchProps()["data-state"]).toBe("checked");

    const cb = createCheckboxController({ disabled: true });
    cb.toggle();
    expect(cb.getCheckboxProps()["aria-checked"]).toBe(false);

    const rg = createRadioGroupController({ defaultValue: "a" });
    rg.select("b");
    expect(rg.getItemProps("b")["aria-checked"]).toBe(true);
    expect(rg.getItemProps("a")["aria-checked"]).toBe(false);
  });
});
