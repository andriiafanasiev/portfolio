// Takes the screenshots the portfolio shows, from the live sites, and writes them to public/shots/ as WebP.
// Run by .github/workflows/shots.yml; locally: npm i playwright sharp && npx playwright install chromium && node tools/shots.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const BASE = 'https://andriiafanasiev.github.io';
// Every demo gets a desktop and a phone first screen: <key>-desktop, <key>-mobile
const SITES = [
  ['lunaria', 'lunaria-beauty'],
  ['winery', 'kamiana-loza-winery'],
  ['tsvit', 'tsvit-therapy'],
  ['rama', 'rama-windows'],
  ['pinka', 'pinka-coffee'],
];
const SHOTS = SITES.flatMap(([key, site]) => [
  [`${key}-desktop`, site, null, 'desktop'],
  [`${key}-mobile`, site, null, 'phone'],
]);
const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, width: 1440 },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, width: 780, isMobile: true, hasTouch: true },
};

await mkdir('public/shots', { recursive: true });
const browser = await chromium.launch();
for (const [name, site, section, device] of SHOTS) {
  const { width, ...opts } = DEVICES[device];
  const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce', colorScheme: 'light', locale: 'en-US', timezoneId: 'Europe/Kyiv' });
  const page = await ctx.newPage();
  // a fresh query string, so a just-deployed site is not served from the Pages cache
  await page.goto(`${BASE}/${site}/?lang=en&v=${Date.now()}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // the hero photo is the first thing in every shot: wait until it is decoded, not just requested
  await page.evaluate(() => Promise.all([...document.querySelectorAll('img[fetchpriority="high"]')].map((i) => i.decode().catch(() => {}))));
  if (section) {
    await page.evaluate((id) => window.scrollTo(0, document.querySelector(id).getBoundingClientRect().top + scrollY), section);
    await page.waitForTimeout(800);
    // lazy photos in view: wait until they have loaded
    await page.evaluate(() => Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; }))));
  }
  await page.waitForTimeout(1200);
  const png = await page.screenshot();
  await sharp(png).resize({ width }).webp({ quality: 82 }).toFile(`public/shots/${name}.webp`);
  console.log('shot', name);
  await ctx.close();
}
await browser.close();
