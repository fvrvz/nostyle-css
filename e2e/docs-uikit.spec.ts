import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("NoStyle CSS & UIKit Docs E2E + Accessibility", () => {
  test("landing page renders UIKit playground and passes axe-core WCAG AA", async ({
    page
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Clean CSS");

    // Interactive UIKit controls on landing page
    await page.getByRole("tab", { name: "color-mix() Tokens" }).click();
    await expect(
      page.getByText("Changing --ns-primary dynamically updates hover")
    ).toBeVisible();

    // Native <dialog> open & close
    await page.getByRole("button", { name: /Open Native/i }).click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: "Close", exact: true }).click();
    await expect(dialog).toBeHidden();

    // Run axe-core WCAG 2.0/2.1 AA audit
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      )
    ).toEqual([]);
  });

  test("UIKit overview docs page loads cleanly", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore UIKit Docs" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "NoStyle UIKit"
    );
  });
});
