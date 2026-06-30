const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForSelector("h1");
  await page.waitForTimeout(4000);
  await page.screenshot({ path: "/tmp/portfolio-shots/hero-v2.png" });
  console.log("done");
  await browser.close();
})();
