// Takes the screenshots the portfolio shows, from the live sites, and writes them to public/shots/ as WebP.
// Run by .github/workflows/shots.yml; locally: npm i playwright sharp && npx playwright install chromium && node tools/shots.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdir, rm } from 'node:fs/promises';

const BASE = 'https://andriiafanasiev.github.io';
// key: [repo, desktop places, phone places]. A place is "0", "#id" or ".class" plus an optional offset in screens
const SITES = {
  pinka: ['pinka-coffee', ['0', '0+2.45', '#build', '.bags-0.12', '#menu'], ['0', '0+1.35', '#build']],
  winery: ['kamiana-loza-winery', ['0', '#wines+0.02', '#wines+3.6', '.seasons-0.07', '.story+0.14'], ['0', '#wines+0.02', '#wines+3.6']],
  zillia: ['zillia-skincare', ['0', '#routine', '.cards-0.12', 'product.html?id=vitamin-c-serum'], ['0', 'product.html?id=ceramide-cream', '#routine']],
  tsvit: ['tsvit-therapy', ['0', '#how+1.7', '.matches-0.35', '#book', '#prices+0.05'], ['0', '#match', '#how+1.7']],
  rama: ['rama-windows', ['0', '#calculator', '#process+2', '0+1.45', '.houses-0.09'], ['0', '#calculator', '#process+2']],
};
const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, width: 1200 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, width: 640, isMobile: true, hasTouch: true },
};

await rm('public/shots', { recursive: true, force: true });
await mkdir('public/shots', { recursive: true });
const started = Date.now();

async function shoot(browser, name, path, device, lang, place, storage = {}) {
  const { width, ...opts } = DEVICES[device];
  const ctx = await browser.newContext({ ...opts, colorScheme: 'light', locale: lang === 'uk' ? 'uk-UA' : 'en-GB', timezoneId: 'Europe/Kyiv' });
  const page = await ctx.newPage();
  await page.addInitScript((s) => {
    Object.entries(s.local || {}).forEach(([k, v]) => localStorage.setItem(k, v));
    Object.entries(s.session || {}).forEach(([k, v]) => sessionStorage.setItem(k, v));
  }, storage);
  // a fresh query string, so a just-deployed site is not served from the Pages cache
  await page.goto(`${BASE}/${path}${path.includes('?') ? '&' : '?'}lang=${lang}&v=${Date.now()}`, { waitUntil: 'load' });
  await page.evaluate(() => Promise.race([document.fonts.ready.then(() => 0), new Promise((r) => setTimeout(r, 5000))]));
  if (place && place !== '0') {
    const [, sel, off] = place.match(/^(.+?)([+-][\d.]+)?$/);
    const to = await page.evaluate(([s, o]) => (s === '0' ? 0 : document.querySelector(s).getBoundingClientRect().top + scrollY) + o * innerHeight, [sel, Number(off || 0)]);
    // walk there, so lazy photos and scroll-driven scenes have time to follow
    const from = await page.evaluate(() => scrollY);
    for (let i = 1; i <= 12; i++) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), from + ((to - from) * i) / 12);
      await page.waitForTimeout(140);
    }
  }
  await page.waitForTimeout(2600);
  // photos in view: decoded, or five seconds at most
  await page.evaluate(() => Promise.race([new Promise((r) => setTimeout(r, 5000)), Promise.all([...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width; }).map((i) => i.decode().catch(() => {})))]));
  await page.waitForTimeout(place === '0' || !place ? 2400 : 900);
  await sharp(await page.screenshot()).resize({ width }).webp({ quality: 80 }).toFile(`public/shots/${name}.webp`);
  console.log('shot', name, Math.round((Date.now() - started) / 1000) + 's');
  await ctx.close();
}

const jobs = [];
for (const lang of ['uk', 'en']) {
  for (const [key, [repo, desktop, mobile]] of Object.entries(SITES))
    for (const [device, places] of [['desktop', desktop], ['mobile', mobile]])
      for (const [i, place] of places.entries()) {
        const page = place.includes('.html');
        jobs.push([`${key}-${device}-${i + 1}-${lang}`, `${repo}/${page ? place : ''}`, device, lang, page ? '0' : place]);
      }
  // the order desk of the Zillia shop, board view
  jobs.push([`zillia-crm-${lang}`, 'zillia-skincare/admin.html', 'desktop', lang, '0', { local: { 'zillia.view': 'board' }, session: { 'zillia.crm': '1' } }]);
}
// four browsers side by side: the pages are heavy for a runner without a GPU
await Promise.all(
  Array.from({ length: 4 }, async () => {
    const browser = await chromium.launch();
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      console.log('start', job[0]);
      await shoot(browser, ...job);
    }
    await browser.close();
  }),
);
