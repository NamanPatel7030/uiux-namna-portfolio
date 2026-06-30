const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  await page.locator('button[aria-label="Toggle theme"]').click({ force: true });
  await page.waitForTimeout(1500);
  const result = await page.evaluate(() => {
    const rules = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.cssText && rule.cssText.includes("theme-light")) {
            rules.push(rule.cssText.slice(0, 500));
          }
        }
      } catch (e) {}
    }
    return rules;
  });
  console.log("Rules with theme-light:");
  result.forEach((r, i) => console.log(`  [${i}]`, r));
  await browser.close();
})();
