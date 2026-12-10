import { describe, expect, it, vi } from "vitest";
import {
  createCommandController,
  createDataTableController,
  createDatePickerController,
  createToastStore,
  getPaginationRange
} from "../src/index.js";

describe("@nostyle/core data, toast, command & datepicker", () => {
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

  it("normalizes a zero DataTable page size so rows remain visible", () => {
    const table = createDataTableController({
      rows: [{ name: "Ada" }],
      pageSize: 0,
      getSearchText: (row) => row.name
    });
    expect(table.getState().pageSize).toBe(1);
    expect(table.getProcessedRows().pageRows).toEqual([{ name: "Ada" }]);
  });

  it("manages DatePicker bounds and DataTable sort/filter", () => {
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
