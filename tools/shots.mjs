import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { cases } from '../src/data.js';

const base = process.env.SITES_URL || 'https://andriiafanasiev.github.io';
const out = process.env.SHOTS_DIR || 'public/shots';
const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
async function capture(project, mode, lang) {
  const phone = mode === 'mobile';
  const device = phone ? mobile : desktop;
  const suffix = lang === 'en' ? '-en' : '';
  const file = `${project.key}-${mode}${suffix}.webp`;
  const ctx = await browser.newContext({
    viewport: device,
    isMobile: phone,
    hasTouch: phone,
    deviceScaleFactor: phone ? 2 : 1,
    reducedMotion: 'reduce',
    locale: lang === 'uk' ? 'uk-UA' : 'en-GB',
    timezoneId: 'Europe/Kyiv',
  });
  try {
    const page = await ctx.newPage();
    const url = `${base}/${project.repo}/${mode === 'crm' ? project.crm : ''}?lang=${lang}`;
    const res = await page.goto(url, { waitUntil: 'load' });
    if (!res?.ok()) throw new Error(`Cannot load ${url} (${res?.status()})`);
    if (mode === 'crm') {
      await page.locator('[data-enter]').click();
      await page.locator('[data-mode=board]').click();
      await page.locator('.ocard').first().waitFor();
    }
    await page.locator(`html[lang="${lang}"] h1`).first().waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter((i) => i.fetchPriority === 'high')
          .map((i) => i.decode()),
      );
    });
    await sharp(await page.screenshot())
      .resize({ width: device.width * (phone ? 2 : 1) })
      .webp({ quality: 90 })
      .toFile(`${out}/${file}`);
    console.log(file);
  } finally {
    await ctx.close();
  }
}
try {
  for (const lang of ['uk', 'en']) {
    for (const project of cases) {
      for (const mode of project.crm
        ? ['desktop', 'mobile', 'crm']
        : ['desktop', 'mobile'])
        await capture(project, mode, lang);
    }
  }
} finally {
  await browser.close();
}
