// Takes the screenshots the portfolio shows, from the live sites, and writes them to shots/ as WebP.
// Run by .github/workflows/shots.yml; locally: npm i playwright sharp && npx playwright install chromium && node tools/shots.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const BASE = 'https://andriiafanasiev.github.io';
// name, site, section to scroll to (null = first screen), device
const SHOTS = [
  ['lunaria-desktop', 'lunaria-beauty', null, 'desktop'],
  ['winery-desktop', 'kamiana-loza-winery', null, 'desktop'],
  ['lunaria-mobile', 'lunaria-beauty', null, 'phone'],
  ['tsvit-mobile', 'tsvit-therapy', null, 'phone'],
  ['rama-mobile', 'rama-windows', null, 'phone'],
  ['pinka-mobile', 'pinka-coffee', null, 'phone'],
  ['lunaria-services', 'lunaria-beauty', '#services', 'desktop'],
  ['tsvit-faq', 'tsvit-therapy', '#faq', 'desktop'],
  ['winery-wines', 'kamiana-loza-winery', '#wines', 'desktop'],
  ['pinka-menu', 'pinka-coffee', '#menu', 'desktop'],
  ['rama-products', 'rama-windows', '#products', 'desktop'],
  ['tsvit-desktop', 'tsvit-therapy', null, 'desktop'],
];
const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, width: 1440 },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, width: 780, isMobile: true, hasTouch: true },
};

await mkdir('shots', { recursive: true });
const browser = await chromium.launch();
for (const [name, site, section, device] of SHOTS) {
  const { width, ...opts } = DEVICES[device];
  const ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce', colorScheme: 'light', locale: 'uk-UA', timezoneId: 'Europe/Kyiv' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/${site}/`, { waitUntil: 'networkidle' });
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
  await sharp(png).resize({ width }).webp({ quality: 82 }).toFile(`shots/${name}.webp`);
  console.log('shot', name);
  await ctx.close();
}
await browser.close();
