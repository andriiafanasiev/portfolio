# Portfolio

Personal site of Andrii Levchenko, frontend developer: websites and Telegram bots for small businesses.

**Live:** https://andriiafanasiev.github.io/portfolio/

Ukrainian by default with an English switch (`?lang=en` or the EN / UA toggle). Prices show in dollars in English and in hryvnias in Ukrainian.

## Sections

- Opening: an endless wall of screens from the five demos that curves around the viewer. Drag it in any direction, hover a screen to single a project out, click to open the site (`src/gallery.js`, three.js with a small vertex shader for the bend)
- Work: the page takes the colour of the project in the middle of the screen; each demo comes with a laptop screen, an iPhone mockup and a second scene, and the Zillia shop links to its CRM too
- Price list with fixed starting prices
- Process told as the Telegram chat it really is: scroll sends the messages (`src/process.js`)
- FAQ and contacts, live Kyiv clock in the footer

The page has no accent colour of its own, colour comes only from the work. Three.js is loaded separately and paused off screen; without WebGL or with `prefers-reduced-motion` the wall becomes a plain grid of the same screens.

## Stack

Vite, Tailwind CSS v4, GSAP, Lenis, three.js, vanilla JS modules. Type: Geologica. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev
npm run build
```

## Screenshots

`public/shots/` is generated, not drawn: `tools/shots.mjs` opens each live demo in Playwright, scrolls to several scenes and saves them as WebP for desktop and phone, in Ukrainian and English. The `Update screenshots` workflow runs it whenever the script changes, or by hand from the Actions tab, and commits the result. Its commit is made with the workflow token, so it does not start a deploy by itself: run `Deploy to GitHub Pages` from the Actions tab (or push anything) to publish the new shots.

```bash
npm i --no-save playwright sharp && npx playwright install chromium
node tools/shots.mjs
```
