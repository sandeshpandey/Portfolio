import { expect, test } from "@playwright/test";
import { navLinks, personal, projects } from "../src/data/resume";

test.describe("navigation and links", () => {
  test("primary nav scrolls to each section", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop primary nav only");
    await page.goto("/");

    for (const link of navLinks) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: link.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${link.href}$`));
      await expect(page.locator(`${link.href} h2`)).toBeInViewport();
    }
  });

  test("mobile menu opens, navigates, and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");
    await page.goto("/");

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    await page.getByRole("dialog").getByRole("link", { name: "Experience" }).click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toHaveCount(0);
    await expect(page.locator("#experience h2")).toBeInViewport();
  });

  test("mobile menu closes on Escape and restores focus", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");
    await page.goto("/");

    const openButton = page.getByRole("button", { name: "Open menu" });
    await openButton.click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toHaveCount(0);
    await expect(openButton).toBeFocused();
  });

  test("external, contact, and CV links are correct", async ({ page }) => {
    await page.goto("/");

    const githubLinks = page.locator(`a[href="${personal.github}"]`);
    await expect(githubLinks.first()).toHaveAttribute("target", "_blank");
    await expect(githubLinks.first()).toHaveAttribute("rel", "noopener noreferrer");

    const linkedinLinks = page.locator(`a[href="${personal.linkedin}"]`);
    await expect(linkedinLinks.first()).toHaveAttribute("target", "_blank");
    await expect(linkedinLinks.first()).toHaveAttribute("rel", "noopener noreferrer");

    const bamboo = projects.find((project) => project.url);
    expect(bamboo?.url).toBeTruthy();
    const featured = page.locator(`a[href="${bamboo!.url}"]`).first();
    await expect(featured).toHaveAttribute("target", "_blank");
    await expect(featured).toHaveAttribute("rel", "noopener noreferrer");

    await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute(
      "href",
      personal.resumePdf
    );

    await expect(
      page.locator(`a[href="mailto:${personal.email}"]`).first()
    ).toBeVisible();
    await expect(page.locator(`a[href="${personal.phoneHref}"]`)).toBeVisible();
  });
});
