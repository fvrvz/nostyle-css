import { describe, expect, it } from "vitest";
import {
  createAlertService,
  createConfirmService,
  createDatePickerController,
  createDateTimePickerController,
  createDialogService,
  createDrawerController,
  createDrawerService,
  createSliderController,
  createTimePickerController,
  createTooltipController,
} from "../src/index.js";

describe("@nostyle/core services, pickers, slider, tooltip & 4-side drawer", () => {
  it("supports 4-side Drawer (left, right, top, bottom)", () => {
    const drawer = createDrawerController({ side: "bottom" });
    expect(drawer.getState().side).toBe("bottom");
    drawer.setSide("top");
    drawer.open();
    expect(drawer.getDrawerProps()["data-side"]).toBe("top");
    expect(drawer.getDrawerProps()["data-state"]).toBe("open");
  });

  it("formats DatePicker by region locale and supports custom format override", () => {
    const dp = createDatePickerController({
      defaultValue: "2026-12-10",
      locale: "en-GB",
    });
    expect(dp.formatDisplay()).toContain("2026");
    const custom = createDatePickerController({
      defaultValue: "2026-12-10",
      format: (iso) => `ISO:${iso}`,
    });
    expect(custom.formatDisplay()).toBe("ISO:2026-12-10");
  });

  it("manages TimePicker and DateTimePicker 12h/24h cycles", () => {
    const tp = createTimePickerController({
      defaultHour: 14,
      defaultMinute: 30,
      hourCycle: "24",
    });
    expect(tp.toIsoTime()).toBe("14:30");
    tp.togglePeriod();
    expect(tp.toIsoTime()).toBe("02:30");

    const dtp = createDateTimePickerController({
      defaultValue: "2026-12-10",
      defaultHour: 9,
      defaultMinute: 15,
      locale: "en-US",
    });
    expect(dtp.toIsoDateTime()).toBe("2026-12-10T09:15");
    expect(dtp.formatDisplay()).toContain("9:15");
  });

  it("snaps Slider values and handles keyboard keys", () => {
    const slider = createSliderController({ min: 0, max: 100, step: 5, defaultValue: 22 });
    expect(slider.getState().value).toBe(20);
    slider.handleKeyDown("ArrowRight");
    expect(slider.getState().value).toBe(25);
    slider.handleKeyDown("End");
    expect(slider.getPercentage()).toBe(100);
  });

  it("keeps Slider values within a non-step-aligned maximum", () => {
    const slider = createSliderController({ min: 0, max: 10, step: 6 });
    slider.setValue(10);
    expect(slider.getState().value).toBe(10);
    expect(slider.getPercentage()).toBe(100);
  });

  it("manages Tooltip position & arrow props", () => {
    const tip = createTooltipController({ position: "bottom", arrow: true });
    tip.open();
    expect(tip.getTooltipProps()["data-position"]).toBe("bottom");
    expect(tip.getTooltipProps()["data-arrow"]).toBe("true");
    expect(tip.getTooltipProps()["data-open"]).toBe("true");
  });

  it("manages DialogService, DrawerService, ConfirmService, and AlertService", async () => {
    const dialogs = createDialogService();
    const id = dialogs.open({ title: "Settings" });
    expect(dialogs.getState()).toHaveLength(1);
    dialogs.close(id);
    expect(dialogs.getState()).toHaveLength(0);

    const drawers = createDrawerService();
    drawers.open({ title: "Filters", side: "left" });
    expect(drawers.getState()[0]?.side).toBe("left");

    const alerts = createAlertService();
    const aId = alerts.show({ variant: "warning", title: "Quota" });
    expect(alerts.getState()).toHaveLength(1);
    alerts.dismiss(aId);
    expect(alerts.getState()).toHaveLength(0);

    const confirms = createConfirmService();
    const pending = confirms.ask({ title: "Delete?", message: "Cannot undo." });
    const cId = confirms.getState()[0]!.id;
    confirms.resolve(cId, true);
    await expect(pending).resolves.toBe(true);
  });
});
