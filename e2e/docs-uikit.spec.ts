import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("NoStyle CSS & UIKit Docs E2E + Accessibility", () => {
  test("landing page interactive UIKit playground & axe-core WCAG AA", async ({
    page
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Clean CSS");

    // Tabs interaction
    await page.getByRole("tab", { name: "color-mix() Tokens" }).click();
    await expect(
      page.getByText("Changing --ns-primary dynamically updates hover")
    ).toBeVisible();

    // Dynamic color-mix() preset switching
    await page.getByRole("button", { name: "Emerald" }).click();
    const primaryVal = await page.evaluate(() =>
      document.documentElement.style.getPropertyValue("--ns-primary").trim()
    );
    expect(primaryVal).toBe("#047857");

    // Switch & Select interaction
    const sw = page.getByRole("switch");
    await sw.click();
    await expect(sw).toHaveAttribute("aria-checked", "false");

    await page.getByRole("combobox").click();
    await page.getByRole("option", { name: /Vue 3/i }).click();
    await expect(page.getByRole("combobox")).toContainText("Vue 3");

    // Pagination interaction
    await page.getByRole("button", { name: "Page 3" }).click();
    await expect(page.getByRole("button", { name: "Page 3" })).toHaveAttribute(
      "aria-current",
      "page"
    );

    // Native <dialog> open & close
    await page.getByRole("button", { name: /Open Native/i }).click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: "Close", exact: true }).click();
    await expect(dialog).toBeHidden();

    // axe-core WCAG 2.0/2.1 AA audit
    const results = await new AxeBuilder({ page })
      .exclude(".shiki")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      )
    ).toEqual([]);
  });

  test("mobile viewport has no horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test("UIKit docs SPA navigation & axe-core WCAG AA", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore UIKit Docs" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "NoStyle UIKit"
    );

    const results = await new AxeBuilder({ page })
      .exclude(".shiki")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      )
    ).toEqual([]);
  });
});
