const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  await page.locator('button[aria-label="Toggle theme"]').click({ force: true });
  await page.waitForTimeout(1500);
  // Find the CSS rule that defines --ink in :root
  const result = await page.evaluate(() => {
    const rules = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.cssText && rule.cssText.includes("--ink") && rule.cssText.includes("#")) {
            rules.push(rule.cssText.slice(0, 200));
          }
        }
      } catch (e) {}
    }
    return rules;
  });
  console.log("Rules with --ink hex:");
  result.forEach((r) => console.log(" ", r));
  await browser.close();
})();
