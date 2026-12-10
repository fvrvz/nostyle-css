import { describe, expect, it, vi } from "vitest";
import "@angular/compiler";
import { Injector } from "@angular/core";
import { Check } from "lucide";
import {
  attachNsDialog,
  createNsSelect,
  createNsTabs,
  IconService,
  provideIconService,
  provideThemeService,
  provideToastService,
  ThemeService,
  ToastService
} from "../src/index.js";

describe("@nostyle/angular", () => {
  it("registers icons and renders accessible SVG via IconService", () => {
    const injector = Injector.create({
      providers: provideIconService({ check: Check })
    });
    const icons = injector.get(IconService);
    const svg = icons.toSvg("check", { size: 16, ariaLabel: "Saved" });
    expect(svg).toContain('aria-label="Saved"');
    expect(svg).toContain('role="img"');
    injector.destroy();
  });

  it("resolves services from functional Angular providers", () => {
    const injector = Injector.create({
      providers: [
        ...provideThemeService({
          defaultMode: "dark",
          storageKey: "nostyle-angular-di-test"
        }),
        ...provideIconService({ check: Check }),
        ...provideToastService(4500)
      ]
    });

    expect(injector.get(ThemeService).service.getState().mode).toBe("dark");
    expect(injector.get(IconService).registry.get("check")).toBeDefined();
    expect(injector.get(ToastService)).toBeInstanceOf(ToastService);

    injector.destroy();
  });

  it("manages dialog, tabs, select, and toast services", () => {
    const dialog = document.createElement("dialog");
    const onOpenChange = vi.fn();
    const handle = attachNsDialog(dialog, { onOpenChange });
    handle.open();
    expect(dialog.hasAttribute("open")).toBe(true);
    handle.destroy();

    const tabs = createNsTabs([{ value: "a" }, { value: "b" }]);
    tabs.select("b");
    expect(tabs.getState().value).toBe("b");

    const select = createNsSelect([{ value: "ng", label: "Angular" }]);
    select.select("ng");
    expect(select.getState().value).toBe("ng");

    const injector = Injector.create({
      providers: provideToastService(0)
    });
    const toasts = injector.get(ToastService);
    toasts.store.push({ title: "Updated" });
    expect(toasts.store.getState().toasts).toHaveLength(1);
    injector.destroy();
  });
});
