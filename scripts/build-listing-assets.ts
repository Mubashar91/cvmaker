// Run npm run listing:assets against a running production build (npm run build, then npm start).
// Keep the Product Hunt and Uneed artwork outside the site's public directory.
import { mkdir, writeFile } from "node:fs/promises";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { chromium, type Browser, type Page } from "@playwright/test";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = "marketing/listing";
const viewport = { width: 1270, height: 760 };
const timeout = 15_000;

function logo() {
  // Draw the app icon from build-seo-assets.ts in its original 180-unit coordinate system.
  const GREEN = "#10352b", GOLD = "#f3b53f";
  const icon = createCanvas(240, 240), ctx = icon.getContext("2d");
  ctx.scale(240 / 180, 240 / 180);
  ctx.fillStyle = GREEN; ctx.fillRect(0, 0, 180, 180);
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(53, 34); ctx.lineTo(104, 34);
  ctx.lineTo(129, 60); ctx.lineTo(129, 146); ctx.lineTo(53, 146); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = GREEN; ctx.lineWidth = 6;
  for (const [y, end] of [[83, 110], [102, 110], [121, 96]]) {
    ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(end, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(104, 34); ctx.lineTo(104, 60); ctx.lineTo(129, 60); ctx.stroke();
  return icon.toBuffer("image/png");
}

async function savePng(name: string, png: Buffer, size = viewport) {
  const { width, height } = await loadImage(png);
  if (width !== size.width || height !== size.height) throw new Error(`${name} has unexpected dimensions: ${width} × ${height}`);
  await writeFile(`${outDir}/${name}`, png);
  console.log(`${outDir}/${name}  ${width} × ${height}  ${png.length} bytes`);
}

async function capture(browser: Browser, path: string, prepare: (page: Page) => Promise<void>) {
  const page = await browser.newPage({ baseURL: base, viewport, deviceScaleFactor: 1, reducedMotion: "reduce" });
  page.setDefaultTimeout(timeout);
  await page.route(url => url.pathname.startsWith("/api/") || /googlesyndication|doubleclick|googletagmanager/i.test(url.hostname),
    route => route.abort());
  const response = await page.goto(path);
  if (!response?.ok()) throw new Error(`Could not load ${path} (HTTP ${response?.status()})`);
  await prepare(page);

  // Offscreen template thumbnails are lazy-loaded and may never be requested.
  await page.waitForFunction(async () => {
    await document.fonts.ready;
    const visible = Array.from(document.images).filter(image => {
      const rect = image.getBoundingClientRect();
      return rect.width && rect.height && rect.bottom > 0 && rect.right > 0 && rect.top < innerHeight && rect.left < innerWidth;
    });
    if (visible.some(image => !image.complete)) return false;
    await Promise.all(visible.map(image => image.decode()));
    return true;
  });
  return page.screenshot({ type: "png", animations: "disabled" });
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const icon = logo();
  if (icon.length >= 2_000_000) throw new Error("The listing logo must be under 2 MB.");
  const browser = await chromium.launch({ timeout });
  try {
    const [home, editor, templates] = await Promise.all([
      capture(browser, "/", async page => {
        await page.locator(".sheet-fan.is-dealt").waitFor();
      }),
      capture(browser, "/cv-examples/nurse/", async page => {
        await page.getByRole("button", { name: "Edit this example", exact: true }).first().click();
        await page.waitForURL("/editor/");
        await page.locator('.pdf-pages[aria-busy="false"] img[alt="CV preview, page 1"]').waitFor();
        await page.mouse.move(0, 0);
      }),
      capture(browser, "/templates/", async page => {
        await page.waitForFunction(() => document.fonts.ready);
        await page.locator(".templates-catalog").evaluate(section => {
          window.scrollBy({ top: section.getBoundingClientRect().top - 80, behavior: "instant" });
        });
      }),
    ]);
    await savePng("logo-240.png", icon, { width: 240, height: 240 });
    await savePng("gallery-1-home.png", home);
    await savePng("gallery-2-editor.png", editor);
    await savePng("gallery-3-templates.png", templates);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
