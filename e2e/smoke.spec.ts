import { expect, test } from "@playwright/test";

test.describe("Smoke", () => {
  test("homepage loads with hero and main landmark", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Agents build",
    );
    await expect(page.locator("#main-content")).toBeVisible();
  });

  test("placeholder marketing route returns 200", async ({ page }) => {
    const res = await page.goto("/plans");
    expect(res?.ok()).toBeTruthy();
    await expect(
      page.getByRole("heading", { level: 1, name: /Plans and pricing/i }),
    ).toBeVisible();
  });

  test("search shell route exists", async ({ page }) => {
    await page.goto("/search");
    await expect(page.getByRole("heading", { name: /Search/i })).toBeVisible();
  });

  test("skip link targets main content", async ({ page }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skip).toBeAttached();
    await skip.focus();
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute("href", "#main-content");
  });
});
