// Comprehensive UI test:
//   1. Visit each scene, check for overflow / clipping
//   2. Test Playground interactions (preset, hex, slider, theme, drag)
//   3. Capture screenshots
//   4. Verify no console errors
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const outDir = "/tmp/portfolio-shots";
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });

  console.log("Loading page...");
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForSelector("h1", { timeout: 15000 });
  await page.waitForTimeout(3500); // allow loader to finish

  const SCENES = [
    { id: "top", name: "hero" },
    { id: "process", name: "process-start" },
    { id: "works", name: "works" },
    { id: "playground", name: "playground" },
    { id: "recognition", name: "recognition" },
    { id: "contact", name: "contact" },
  ];

  console.log("\nScrolling to each scene + checking for overflow...");
  for (const scene of SCENES) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) window.scrollTo(0, el.offsetTop);
    }, scene.id);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(outDir, `scene-${scene.name}.png`) });

    const overflow = await page.evaluate(() => {
      const issues = [];
      document.querySelectorAll("*").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        if (rect.bottom > window.innerHeight + 2) {
          const text = (el.textContent || "").trim().slice(0, 30);
          if (text.length > 3 && getComputedStyle(el).overflow !== "hidden" && getComputedStyle(el).overflowY !== "hidden") {
            issues.push({
              tag: el.tagName.toLowerCase(),
              cls: el.className.toString().slice(0, 60),
              text,
              bottom: Math.round(rect.bottom),
            });
          }
        }
      });
      return issues.slice(0, 5);
    });
    console.log(`  ${scene.name}: ${overflow.length} overflow issues`);
    overflow.forEach((o) => console.log(`    - ${o.tag}.${o.cls.slice(0, 30)} "${o.text}" @${o.bottom}`));
  }

  // Process scene scroll test
  console.log("\nTesting Process scene horizontal scroll...");
  await page.evaluate(() => {
    const el = document.getElementById("process");
    if (el) window.scrollTo(0, el.offsetTop + 100);
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(outDir, "process-start.png") });

  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2.5));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(outDir, "process-mid.png") });

  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2.5));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(outDir, "process-end.png") });

  // Playground interactions
  console.log("\nTesting Playground interactions...");
  await page.evaluate(() => {
    const el = document.getElementById("playground");
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await page.waitForTimeout(1500);

  // 1. Click Sage preset
  await page.locator('button[data-cursor-label="sage"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "pg-preset-sage.png") });

  // 2. Click Mist preset
  await page.locator('button[data-cursor-label="mist"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "pg-preset-mist.png") });

  // 3. Type hex
  const hexInput = page.locator('input[type="text"]').nth(0);
  await hexInput.click({ clickCount: 3 });
  await hexInput.fill("#FF0066");
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "pg-hex.png") });

  // 4. Drag hue rotation
  const hueSlider = page.locator('input[type="range"]').nth(0);
  await hueSlider.evaluate((el) => {
    el.value = "120";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "pg-hue.png") });

  // 5. Adjust radius slider
  const radiusSlider = page.locator('input[type="range"]').nth(3);
  await radiusSlider.evaluate((el) => {
    el.value = "32";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "pg-radius.png") });

  // 6. Switch to Light theme
  await page.locator('button[data-cursor-label="light"]').click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(outDir, "pg-light.png") });

  // 7. Switch button style to outline
  await page.locator('button[data-cursor-label="outline"]').click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "pg-outline.png") });

  // 8. Drag an orb
  const orb = page.locator('button[aria-label="Drag orb 1"]');
  const box = await orb.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 200, box.y + 100, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, "pg-orb-dragged.png") });
  }

  // 9. Surprise me
  await page.locator('button[data-cursor-label="surprise"]').click();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(outDir, "pg-surprise.png") });

  // 10. Reset and back to dark
  await page.locator('button[data-cursor-label="reset"]').click();
  await page.waitForTimeout(400);
  await page.locator('button[data-cursor-label="dark"]').click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(outDir, "pg-final.png") });

  await browser.close();

  if (errors.length) {
    console.log("\nERRORS:");
    errors.forEach((e) => console.log("  -", e));
    process.exit(1);
  }
  console.log("\nAll checks passed. Screenshots saved to", outDir);
})().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});