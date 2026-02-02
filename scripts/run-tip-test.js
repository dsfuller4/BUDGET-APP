const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const base = process.env.TIP_APP_URL || "http://localhost:5173/";
  try {
    await page.goto(base, { waitUntil: "domcontentloaded" });

    const tipButton = page.locator("button", { hasText: "Tip of the day" });
    if ((await tipButton.count()) === 0)
      throw new Error("Tip button not found");
    await tipButton.click();

    await page.waitForSelector("#tip-of-day", {
      state: "visible",
      timeout: 3000,
    });
    const tipTextBefore = await page.locator(".tip-text").innerText();
    if (!tipTextBefore || tipTextBefore.length === 0)
      throw new Error("Tip text empty");

    // Click New tip (ensure the button exists)
    const newTipBtn = page.locator("button", { hasText: "New tip" });
    if ((await newTipBtn.count()) === 0)
      throw new Error("New tip button not found");
    await newTipBtn.click();

    const tipTextAfter = await page.locator(".tip-text").innerText();
    if (!tipTextAfter || tipTextAfter.length === 0)
      throw new Error("Tip text empty after new tip");

    // Set "Don't show again" in localStorage and close
    await page.evaluate(() =>
      localStorage.setItem("budget_tip_dont_show", "1"),
    );
    await page.locator("button", { hasText: "Close" }).click();

    // Reload and ensure tip button is gone
    await page.reload({ waitUntil: "domcontentloaded" });
    const finalCount = await page
      .locator("button", { hasText: "Tip of the day" })
      .count();
    if (finalCount !== 0)
      throw new Error("Tip button still visible after setting dont show");

    console.log("Tip UI test: PASS");
    await browser.close();
    process.exit(0);
  } catch (err) {
    console.error("Tip UI test: FAIL");
    console.error(err);
    await browser.close();
    process.exit(1);
  }
})();
