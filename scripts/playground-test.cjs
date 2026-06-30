// Test the playground interactivity with Playwright
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push("console: " + msg.text());
  });
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForSelector("h1");
  await page.waitForTimeout(3500);

  await page.evaluate(() => {
    const t = document.getElementById("playground");
    if (t) window.scrollTo(0, t.offsetTop);
  });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: "/tmp/portfolio-shots/pg-01-initial.png" });
  console.log("pg initial captured");

  // verify the playground fits in viewport
  const layout = await page.evaluate(() => {
    const sec = document.getElementById("playground");
    const rect = sec.getBoundingClientRect();
    return {
      sectionTop: rect.top,
      sectionBottom: rect.bottom,
      vh: window.innerHeight,
      fitsInViewport: rect.bottom <= window.innerHeight + 1,
      height: rect.height,
    };
  });
  console.log("layout:", layout);

  // try clicking a preset
  await page.locator("text=Sunset").first().click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "/tmp/portfolio-shots/pg-02-sunset.png" });
  console.log("preset clicked");

  // change a hex
  const hexInputs = await page.locator('input[type="text"]').all();
  if (hexInputs.length > 0) {
    await hexInputs[0].fill("#00ff88");
    await page.waitForTimeout(400);
    await page.screenshot({ path: "/tmp/portfolio-shots/pg-03-hex.png" });
    console.log("hex changed");
  }

  // drag a slider
  const sliders = await page.locator('input[type="range"]').all();
  if (sliders.length > 1) {
    await sliders[1].focus();
    for (let i = 0; i < 30; i++) await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(300);
    await page.screenshot({ path: "/tmp/portfolio-shots/pg-04-slider.png" });
    console.log("slider changed");
  }

  // try light theme
  await page.locator('button:has-text("Light")').click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: "/tmp/portfolio-shots/pg-05-light.png" });
  console.log("light theme");

  await browser.close();
  if (errors.length) {
    console.log("ERRORS:", errors);
    process.exit(1);
  }
  console.log("done");
})();
