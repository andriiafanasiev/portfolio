# Portfolio

Personal site of Andrii Levchenko, frontend developer: websites and Telegram bots for small businesses.

**Live:** https://andriiafanasiev.github.io/portfolio/

Ukrainian by default with an English switch (`?lang=en` or the EN / UA toggle). Prices show in dollars in English and in hryvnias in Ukrainian.

## Sections

- Hero with a fan of the five demo sites on phones
- Work: one card per demo, painted in that site's own colours, with a laptop and a phone screenshot; on desktop the cards stack as you scroll
- Prices and timelines, how the work goes, FAQ, contacts

## Stack

Vite, Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Type: Wix Madefor Display and Wix Madefor Text. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev
npm run build
```

## Screenshots

`public/shots/` is generated, not drawn: `tools/shots.mjs` opens each live demo in Playwright (English, Kyiv time) and saves a desktop and a phone first screen as WebP. The `Update screenshots` workflow runs it whenever the script changes, or by hand from the Actions tab, and commits the result. Its commit is made with the workflow token, so it does not start a deploy by itself: run `Deploy to GitHub Pages` from the Actions tab (or push anything) to publish the new shots.

```bash
npm i --no-save playwright sharp && npx playwright install chromium
node tools/shots.mjs
```
