import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const out = "public/brand/linkedin";
const slim = process.argv.includes("--slim");
const width = slim ? 1512 : 1584;
const height = slim ? 256 : 396;
await mkdir(out, { recursive: true });
const font = await readFile(".next/static/media/82450a180bcad83c-s.p.0p-wng2nn8o-p.woff2");
const logo = await sharp("public/brand/source/StackedWordmark-03.png").trim().resize({ width: 1080 }).png().toBuffer();
// Offset centers and varied radii extend the brand guide's layered circle language.
// Beet and deep teal lead at 90%; supporting circles range from 70% to 80%.
const circles = [
  { x: 150, y: -85, r: 175, fill: "#A8C7B0", alpha: .7, dx: 25, dy: -20 },
  { x: -60, y: 65, r: 300, fill: "#315E73", alpha: .8, dx: 55, dy: -120 },
  { x: 200, y: 300, r: 245, fill: "#1F5D3A", alpha: .7, dx: 95, dy: -65 },
  { x: -180, y: 420, r: 470, fill: "#0E4B4A", alpha: .9, dx: 35, dy: -170 },
];
function composition(scale, progress, x, y) {
  return circles.map(c => `<circle cx="${(c.x + c.dx * progress) * scale + x}" cy="${(c.y + c.dy * progress) * scale + y}" r="${c.r * scale}" fill="${c.fill}" fill-opacity="${c.alpha}"/>`).join("");
}
const options = [
  {
    id: "01", title: "Circles, classic", background: "#F7F2E6", ink: "#58013B", logo,
    shapes: composition(1.1, 0, 0, 0),
  },
  {
    id: "02", title: "Circles, close crop", background: "#F7F2E6", ink: "#58013B", logo,
    shapes: composition(1.45, .25, -40, 20),
  },
  {
    id: "03", title: "Circles, lifted", background: "#F7F2E6", ink: "#58013B", logo,
    shapes: composition(1.2, 1, 20, -30),
  },
];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
for (const option of options) {
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${option.title}</title>
    <style>@font-face{font-family:Manrope;src:url(data:font/woff2;base64,${font.toString("base64")}) format("woff2");font-weight:200 800}
    *{box-sizing:border-box}body{margin:0;width:${width}px;height:${height}px;overflow:hidden;background:${option.background}}
    svg{position:absolute;inset:0;width:${width}px;height:${height}px}.identity{position:absolute;right:${slim ? 145 : 150}px;top:${slim ? 42 : 100}px;width:${slim ? 450 : 540}px}
    .identity img{display:block;width:100%;height:auto}.tagline{font:700 ${slim ? 18 : 22}px Manrope,sans-serif;letter-spacing:3px;color:${option.ink};text-align:right;margin:${slim ? 14 : 25}px 0 0;white-space:nowrap}</style>
    <svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><g transform="scale(${slim ? .9 : 1})">${option.shapes}</g><circle cx="${width + 105}" cy="-125" r="250" fill="#58013B" fill-opacity=".9"/></svg>
    <div class="identity"><img src="data:image/png;base64,${option.logo.toString("base64")}" alt="Wessel Studios"><p class="tagline">IMAGINE. BUILD. GROW.</p></div></html>`;
  await page.setContent(html);
  const fills = await page.locator("svg circle").evaluateAll(elements => elements.map(el => el.getAttribute("fill")).sort());
  const expected = ["#58013B", "#0E4B4A", "#1F5D3A", "#A8C7B0", "#315E73"].sort();
  if (JSON.stringify(fills) !== JSON.stringify(expected)) throw Error("Expected exactly one circle per accent color");
  await page.evaluate(() => document.fonts.ready);
  if (slim && option.id === "02") {
    await page.locator(".tagline").evaluate(el => {
      el.style.color = "#0E4B4A";
      el.style.fontSize = "30px";
      el.style.lineHeight = "1.2";
      el.style.position = "absolute";
      el.style.right = "0";
      el.style.top = "148px";
      el.style.margin = "0";
      const width = el.getBoundingClientRect().width;
      el.style.transformOrigin = "right center";
      el.style.transform = `scale(${450 / width})`;
    });
  }
  await page.locator("img").evaluate(img => img.decode());
  const bounds = await page.locator(".identity").boundingBox();
  if (bounds.x < width / 2 || bounds.y + bounds.height > height - 30) throw Error("Text outside safe area");
  await page.screenshot({ path: `${out}/wessel-studios-linkedin-${slim ? "" : "profile-"}cover-${option.id}.png` });
}
await browser.close();
console.log(`Created ${options.length} LinkedIn covers at ${width}x${height}.`);
