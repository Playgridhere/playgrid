import puppeteer from "puppeteer-core";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SS = process.argv[2];
const BASE = process.env.BASE || "http://localhost:3001";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--force-color-profile=srgb", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1512, height: 950, deviceScaleFactor: 2 });

// 1) Hero with motion ON
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await wait(2200);
const btns = await page.evaluate(() =>
  [...document.querySelectorAll("a,button")]
    .filter((b) => /Explore PlayGrid|Join the Community|^Explore$/.test(b.textContent.trim()))
    .map((b) => {
      const c = getComputedStyle(b);
      return { text: b.textContent.trim().slice(0, 24), bg: c.backgroundColor, color: c.color, opacity: c.opacity };
    })
);
console.log("BUTTONS:\n" + JSON.stringify(btns, null, 2));
await page.screenshot({ path: `${SS}/v-hero.png` });

// 2) Reduced-motion pass so every section renders at full opacity for capture
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await wait(1200);
for (const id of ["sports", "about", "coverage", "merch", "community", "features", "follow"]) {
  await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: "start" }), id);
  await wait(1100);
  await page.screenshot({ path: `${SS}/v-${id}.png` });
}
// footer
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await wait(1000);
await page.screenshot({ path: `${SS}/v-footer.png` });

await browser.close();
console.log("done");
