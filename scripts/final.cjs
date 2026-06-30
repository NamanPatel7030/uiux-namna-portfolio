// Final full-page screenshot in dark mode
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForSelector("h1");
  await page.waitForTimeout(4000);
  await page.screenshot({ path: "/tmp/portfolio-shots/final-dark-full.png", fullPage: true });

  // Click theme toggle for light full
  await page.locator('button[aria-label="Toggle theme"]').click();
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  await page.screenshot({ path: "/tmp/portfolio-shots/final-light-full.png", fullPage: true });
  await browser.close();
  console.log("done");
})();
