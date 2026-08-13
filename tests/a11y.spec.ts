import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("accessibility", () => {
  test("home has no serious or critical axe violations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("link", { name: "View work" })).toBeVisible();
    await page.waitForFunction(() => {
      const button = document.querySelector(".btn-primary");
      if (!button) return false;
      let node: Element | null = button;
      while (node && node !== document.body) {
        if (Number(getComputedStyle(node).opacity) < 0.99) return false;
        node = node.parentElement;
      }
      return true;
    });
    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical"
    );

    expect(
      blocking,
      blocking
        .map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)
        .join("\n")
    ).toEqual([]);
  });

  test("keyboard focus is visible on the first tab stops", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop keyboard path");
    await page.goto("/");
    await page.keyboard.press("Tab");

    const focused = page.locator(":focus-visible");
    await expect(focused).toBeVisible();
    await expect(focused).toHaveAccessibleName(/skip to content/i);

    await page.keyboard.press("Tab");
    await expect(page.locator(":focus-visible")).toBeVisible();
  });
});
