const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  console.log("BEFORE:");
  console.log("  html.classList:", await page.evaluate(() => Array.from(document.documentElement.classList)));
  console.log("  body bg:", await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
  console.log("  --ink:", await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--ink")));
  await page.locator('button[aria-label="Toggle theme"]').click({ force: true });
  await page.waitForTimeout(1500);
  console.log("AFTER:");
  console.log("  html.classList:", await page.evaluate(() => Array.from(document.documentElement.classList)));
  console.log("  body bg:", await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
  console.log("  --ink:", await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--ink")));
  await browser.close();
})();
