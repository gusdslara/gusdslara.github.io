// Uso: com o site servido (ex.: devctl up .), rode de uma pasta que tenha o playwright instalado:
//   B=http://127.0.0.1:4173 OUT=$PWD/scripts/image-display-sizes.json bun scripts/measure-image-sizes.mjs
// Depois: python3 scripts/responsive-images.py
// Mede o maior tamanho exibido (px CSS, sem transform) de cada <img> local da home, em vários viewports.
import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
const B = process.env.B || 'http://127.0.0.1:4180';
const browser = await chromium.launch();
const max = {};
const collect = async (page) => {
  const items = await page.evaluate(() => [...document.querySelectorAll('img')]
    .filter(i => !i.closest('[role="dialog"]'))
    .map(i => ({ src: new URL(i.getAttribute('src'), location.href).pathname, w: i.offsetWidth, h: i.offsetHeight })));
  for (const it of items) {
    if (!it.src.startsWith('/assets/')) continue;
    const m = (max[it.src] ??= { w: 0, h: 0 });
    m.w = Math.max(m.w, it.w); m.h = Math.max(m.h, it.h);
  }
};
for (const [w, h, mobile] of [[360, 780, true], [390, 844, true], [768, 1024, false], [1024, 768, false], [1280, 800, false], [1440, 900, false], [1920, 1080, false]]) {
  const ctx = await browser.newContext({ locale: 'pt-BR', viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  await page.goto(B + '/pt/', { waitUntil: 'networkidle' });
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H + 1500; y += 500) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(80); }
  await page.waitForTimeout(800);
  await collect(page);
  const tabs = await page.$$('#showcases .no-scrollbar > button');
  for (const t of tabs) { try { await t.scrollIntoViewIfNeeded(); await t.click({ timeout: 2000 }); await page.waitForTimeout(600); await collect(page); } catch {} }
  console.log(w, 'imgs:', Object.keys(max).length, 'tabs:', tabs.length);
  await ctx.close();
}
writeFileSync(process.env.OUT || 'image-display-sizes.json', JSON.stringify(max, null, 1));
await browser.close();
