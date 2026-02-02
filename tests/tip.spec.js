const { test, expect } = require("@playwright/test");

test("Tip of the day flow", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  const tipButton = page.getByRole("button", { name: "Tip of the day" });
  await expect(tipButton).toBeVisible();

  // Open the tip dialog
  await tipButton.click();
  const dialog = page.getByRole("dialog", { name: "Tip of the day" });
  await expect(dialog).toBeVisible();

  // Capture current tip text
  const tipTextBefore = await dialog.locator(".tip-text").innerText();
  expect(tipTextBefore.length).toBeGreaterThan(0);

  // Click New tip (should not crash)
  await page.getByRole("button", { name: "New tip" }).click();
  const tipTextAfter = await dialog.locator(".tip-text").innerText();
  expect(tipTextAfter.length).toBeGreaterThan(0);

  // Toggle "Don't show again" and close
  await dialog.locator('input[type="checkbox"]').check();
  await page.getByRole("button", { name: "Close" }).click();

  // Reload and verify the Tip button is gone
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Tip of the day" }),
  ).toHaveCount(0);
});
