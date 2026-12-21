# Portfolio

Personal site of Andrii Levchenko, frontend developer: websites and Telegram bots for small businesses.

**Live:** https://andriiafanasiev.github.io/portfolio/

Ukrainian by default with an English switch (`?lang=en` or the EN / UA toggle). Prices show in dollars in English and in hryvnias in Ukrainian.

## Sections

- Floating glass navigation pill
- Hero: two-line headline (geometric sans plus an upright display serif in a blue-violet-pink gradient) over a dark stage with a WebGL chrome blob and the five demo sites on iPhone mockups
- Marquee of services, then an "about" statement with screenshots set into the line as pills, lighting up word by word on scroll
- Services that double as the price list
- Work: a draggable horizontal track of large dark cards with a tilted laptop and a phone for each demo; the Zillia shop shows its order CRM on the laptop and gets separate Shop and CRM links
- Process on a dark background: the step in the middle of the screen stays sharp, the rest blur, and the visual on the right follows
- FAQ, contact block with a live Kyiv clock in the footer

The blob lives in `src/blob.js` (three.js, simplex-noise displacement with recomputed normals, iridescent physical material lit by a baked gradient studio). It is lazy-loaded after the page settles, paused when off screen, and skipped entirely under `prefers-reduced-motion`; a CSS orb stands in for it.

## Stack

Vite, Tailwind CSS v4, GSAP, Lenis, three.js, vanilla JS modules. Type: Geologica, Golos Text and Cormorant Garamond. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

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
