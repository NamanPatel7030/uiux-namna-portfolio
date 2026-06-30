// Smoke test: open the portfolio in headless Chromium, wait for the
// loader to finish, scroll through scenes, and save screenshots.
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const outDir = "/tmp/portfolio-shots";
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });

  await page.goto("http://localhost:3030", { waitUntil: "networkidle", timeout: 30000 });

  // wait for loader to fade out (hero heading visible)
  await page.waitForSelector("h1", { timeout: 15000 });
  await page.waitForTimeout(3500); // give time for the role cycler to land

  await page.screenshot({ path: path.join(outDir, "01-hero.png"), fullPage: false });

  // scroll to playground
  await page.evaluate(() => {
    const el = document.getElementById("playground");
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, "02-playground-dark.png"), fullPage: false });

  // toggle theme via the nav button
  const themeBtn = await page.locator('button[aria-label="Toggle theme"]');
  if (await themeBtn.count()) {
    await themeBtn.click();
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, "03-playground-light.png"), fullPage: false });
  }

  // scroll to works
  await page.evaluate(() => {
    const el = document.getElementById("works");
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, "04-works-light.png"), fullPage: false });

  // scroll to contact
  await page.evaluate(() => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, "05-contact-light.png"), fullPage: false });

  // back to playground dark, full-page screenshot
  await page.evaluate(() => {
    const el = document.getElementById("playground");
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  });
  await page.waitForTimeout(400);
  // flip back to dark
  if (await themeBtn.count()) {
    await themeBtn.click();
    await page.waitForTimeout(800);
  }
  await page.screenshot({ path: path.join(outDir, "06-playground-dark-fullpage.png"), fullPage: true });

  await browser.close();
  console.log(`Screenshots saved to ${outDir}`);
  if (errors.length) {
    console.log("Errors:");
    for (const e of errors) console.log("  - " + e);
    process.exit(1);
  }
  console.log("No errors.");
})().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
