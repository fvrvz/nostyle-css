import { describe, expect, it, vi, beforeEach } from "vitest";
import { Check, ChevronDown } from "lucide";
import {
  createAccordionController,
  createCheckboxController,
  createCommandController,
  createDataTableController,
  createDatePickerController,
  createDialogController,
  createDrawerController,
  createDropdownMenuController,
  createIconRegistry,
  createPopoverController,
  createRadioGroupController,
  createSelectController,
  createSwitchController,
  createTabsController,
  createToastStore,
  getNextRovingIndex,
  getPaginationRange,
  iconNodeToSvg,
  resetIdCounter
} from "../src/index.js";

describe("@fayso/ui-core", () => {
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

  it("manages Toast store queue and CommandPalette filtering", () => {
    const toasts = createToastStore(0);
    const id = toasts.push({ title: "Saved", variant: "success" });
    expect(toasts.getState().toasts).toHaveLength(1);
    toasts.dismiss(id);
    expect(toasts.getState().toasts).toHaveLength(0);

    const onRun = vi.fn();
    const cmd = createCommandController([
      { id: "new", label: "New File", keywords: ["create"], onSelect: onRun },
      { id: "del", label: "Delete", disabled: true }
    ]);
    cmd.setQuery("create");
    expect(cmd.getFilteredItems()).toHaveLength(1);
    cmd.handleKeyDown("Enter");
    expect(onRun).toHaveBeenCalledTimes(1);
  });

  it("computes bounded Pagination ranges", () => {
    expect(getPaginationRange({ page: 5, totalPages: 10, siblingCount: 1 })).toEqual([
      1,
      "ellipsis",
      4,
      5,
      6,
      "ellipsis",
      10
    ]);
    expect(getPaginationRange({ page: 1, totalPages: 4 })).toEqual([1, 2, 3, 4]);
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

  it("manages Drawer, DropdownMenu, DatePicker, and DataTable controllers", () => {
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

    const dp = createDatePickerController({
      defaultValue: "2026-12-09",
      minIso: "2026-12-05"
    });
    expect(dp.getMonthCells().length % 7).toBe(0);
    dp.selectDate("2026-12-01");
    expect(dp.getState().selectedIso).toBe("2026-12-09");
    dp.selectDate("2026-12-10");
    expect(dp.getState().selectedIso).toBe("2026-12-10");

    const dt = createDataTableController({
      rows: [
        { id: "1", name: "Beta", score: 10 },
        { id: "2", name: "Alpha", score: 20 }
      ],
      pageSize: 1,
      getSearchText: (r) => r.name,
      getSortValue: (r, k) => (k === "name" ? r.name : r.score)
    });
    dt.toggleSort("name");
    expect(dt.getProcessedRows().pageRows[0]?.name).toBe("Alpha");
    dt.setQuery("bet");
    expect(dt.getProcessedRows().totalRows).toBe(1);
  });
});
