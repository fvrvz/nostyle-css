import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("NoStyle CSS & UIKit Docs E2E + Accessibility", () => {
  test("landing page interactive UIKit playground & axe-core WCAG AA", async ({
    page
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "One Design System"
    );

    await page.emulateMedia({ reducedMotion: "no-preference" });
    const marquee = page.getByRole("region", { name: "Client logos" });
    const track = page.locator(".client-marquee__track");
    const profilease = marquee.locator(".client-brand").first();
    const profileaseLogo = profilease.getByRole("img", { name: "Profilease" });
    await expect(
      page.getByRole("heading", {
        name: "Trusted Across Production Apps & SaaS Workspaces"
      })
    ).toBeVisible();
    await marquee.click({ position: { x: 1, y: 1 } });
    await expect(marquee).toBeFocused();
    await expect(page.locator(".client-marquee-shell")).toHaveCSS(
      "outline-style",
      "none"
    );
    await page.keyboard.press("Tab");
    await expect(profilease).toBeFocused();
    await expect(profilease).toHaveCSS("outline-style", "solid");
    await page.getByRole("button", { name: /Switch to/ }).focus();
    await expect(track).toHaveCSS("animation-name", /client-brand-marquee/);
    await expect(profileaseLogo).toHaveCSS("filter", /grayscale\(1\)/);
    await marquee.hover();
    await expect(track).toHaveCSS("animation-play-state", "paused");
    await profilease.hover();
    await expect(profilease).toHaveCSS("color", "rgb(67, 56, 202)");
    await expect(profileaseLogo).toHaveCSS("filter", "grayscale(0)");
    await page.mouse.move(0, 0);
    await expect(track).toHaveCSS("animation-play-state", "running");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(track).toHaveCSS("animation-name", "none");
    await expect(
      page.locator(".client-marquee__group--clone")
    ).toBeHidden();
    await page.emulateMedia({ reducedMotion: "no-preference" });

    // Tabs interaction
    await page.getByRole("tab", { name: "Notifications" }).click();
    await expect(
      page.getByText(
        "Manage Slack, webhook, and email alerts for production deployments and build events."
      )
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
    await page.getByRole("button", { name: "Deploy Release" }).click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: "Close dialog" }).click();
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

  test("documentation bug report prepares a labeled GitHub issue draft", async ({
    page
  }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: "Explore UIKit Docs", exact: true })
      .first()
      .click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "NoStyle UIKit"
    );
    await page.getByRole("link", { name: "Report a bug" }).click();
    await expect(
      page.getByRole("heading", { name: "Report a documentation bug" })
    ).toBeVisible();
    await page.goto(
      "/report-bug?page=%2Fdocs%2Fuikit%2Foverview%3Ftoken%3Dprivate-value"
    );
    await page.getByLabel("Short summary").fill("UIKit guide has a broken example");
    await page
      .getByLabel("What happened?")
      .fill("The guide refers to an export that is not available in the package.");
    await page.getByRole("button", { name: "Prepare GitHub issue" }).click();

    const issueLink = page.getByRole("link", {
      name: "Review and submit on GitHub"
    });
    await expect(issueLink).toBeVisible();
    const issueUrl = new URL((await issueLink.getAttribute("href")) ?? "");
    expect(issueUrl.origin).toBe("https://github.com");
    expect(issueUrl.pathname).toBe("/fvrvz/nostyle-css/issues/new");
    expect(issueUrl.searchParams.get("title")).toBe(
      "UIKit guide has a broken example"
    );
    expect(issueUrl.searchParams.get("labels")).toBe("bug,documentation");
    expect(issueUrl.searchParams.get("body")).toContain(
      "https://nostylecss.byfaraaz.com/docs/uikit/overview"
    );
    expect(issueUrl.searchParams.get("body")).not.toContain("private-value");
    expect(issueUrl.searchParams.get("body")).toContain(
      "The guide refers to an export that is not available in the package."
    );

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter(
        (violation) =>
          violation.impact === "critical" || violation.impact === "serious"
      )
    ).toEqual([]);
  });

  test("UIKit docs SPA navigation & axe-core WCAG AA", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: "Notifications" }).click();
    await expect(
      page.getByRole("tab", { name: "Notifications" })
    ).toHaveAttribute("aria-selected", "true");
    await page
      .getByRole("link", { name: "Explore UIKit Docs", exact: true })
      .first()
      .click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "NoStyle UIKit"
    );
    await expect(page.locator(".docs-main")).toHaveCSS("opacity", "1");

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
