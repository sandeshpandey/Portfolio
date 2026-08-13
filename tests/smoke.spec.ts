import { expect, test } from "@playwright/test";

test.describe("smoke", () => {
  test("home loads without page errors or overflow", async ({ page }) => {
    const errors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const text = msg.text();
      if (text.includes("vercel") || text.includes("Failed to load resource")) return;
      errors.push(text);
    });
    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Sandesh Pandey" })).toBeVisible();

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
    });

    expect(overflow, "page should not overflow horizontally").toBe(false);
    expect(errors, errors.join("\n")).toEqual([]);
  });

  test("404 page loads and returns home", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL("/");
  });
});
