// Debug theme
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  // before click
  console.log("BEFORE:");
  console.log("  html classes:", await page.evaluate(() => document.documentElement.className));
  console.log("  body bg:", await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
  // click theme toggle
  await page.locator('button[aria-label="Toggle theme"]').click();
  await page.waitForTimeout(500);
  console.log("AFTER:");
  console.log("  html classes:", await page.evaluate(() => document.documentElement.className));
  console.log("  body bg:", await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
  console.log("  --ink value:", await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--ink")));
  await page.screenshot({ path: "/tmp/portfolio-shots/debug-light.png" });
  await browser.close();
})();