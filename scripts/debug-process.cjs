const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3030", { waitUntil: "networkidle" });
  await page.waitForSelector("h1");
  await page.waitForTimeout(3500);

  await page.evaluate(() => {
    const t = document.getElementById("process");
    if (t) window.scrollTo(0, t.offsetTop + 100);
  });
  await page.waitForTimeout(2500);
  console.log("AT START:");
  console.log("  scrollY:", await page.evaluate(() => window.scrollY));
  console.log("  stickyTop:", await page.evaluate(() => {
    const s = document.querySelector("#process .sticky");
    return s ? s.getBoundingClientRect().top : null;
  }));

  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2));
  await page.waitForTimeout(3000);
  console.log("\nAT MID:");
  console.log("  scrollY:", await page.evaluate(() => window.scrollY));
  console.log("  stickyTop:", await page.evaluate(() => {
    const s = document.querySelector("#process .sticky");
    return s ? s.getBoundingClientRect().top : null;
  }));
  console.log("  stickyPosition:", await page.evaluate(() => {
    const s = document.querySelector("#process .sticky");
    return s ? getComputedStyle(s).position : null;
  }));
  console.log("  sectionOverflow:", await page.evaluate(() => {
    return getComputedStyle(document.querySelector("#process")).overflow;
  }));
  console.log("  mainOverflow:", await page.evaluate(() => {
    return getComputedStyle(document.querySelector("main")).overflow;
  }));
  console.log("  bodyOverflow:", await page.evaluate(() => {
    return getComputedStyle(document.body).overflow;
  }));
  console.log("  bodyOverflowY:", await page.evaluate(() => {
    return getComputedStyle(document.body).overflowY;
  }));

  await browser.close();
})();