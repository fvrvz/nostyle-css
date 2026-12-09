import { beforeEach, describe, expect, it } from "vitest";
import { createThemeService } from "../src/theme/index.js";

describe("@fayso/ui-core ThemeService", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.style.cssText = "";
  });

  it("manages light/dark/system mode, localStorage, and meta color-scheme", () => {
    const theme = createThemeService({ defaultMode: "light" });
    expect(theme.getState().resolvedMode).toBe("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    theme.toggleMode();
    expect(theme.getState().mode).toBe("dark");
    expect(localStorage.getItem("ns-theme")).toBe("dark");
    expect(
      document
        .querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
        ?.getAttribute("content")
    ).toBe("dark");

    theme.destroy();
  });

  it("applies primary color, presets, and resets CSS tokens", () => {
    const theme = createThemeService();
    theme.applyPreset("emerald");
    expect(
      document.documentElement.style.getPropertyValue("--ns-primary")
    ).toBe("#047857");

    theme.setPrimaryColor("#7c3aed");
    expect(theme.getState().primary).toBe("#7c3aed");

    theme.resetTokens();
    expect(theme.getState().primary).toBeNull();
    expect(
      document.documentElement.style.getPropertyValue("--ns-primary")
    ).toBe("");
    theme.destroy();
  });
});
