# Portfolio

Personal site of Andrii Afanasiev, frontend developer: websites and Telegram bots for small businesses. Ukrainian copy, built mobile first.

**Live:** https://andriiafanasiev.github.io/portfolio/

## Sections

- Hero with the main contact (Telegram)
- Five recent sites, each linking to its live page
- Prices and timelines
- How the work goes (a pinned scroll moment)
- FAQ and a closing screen with contacts

## How it is built

The page follows the [taste-skill](https://github.com/leonxlnx/taste-skill) design system (MIT): every section is one or two screens tall, every block sits on one 12-column grid, and motion is limited to the hero entrance, one scroll moment and hover feedback. The files in `assets/` are the kit, copied unchanged; `page.css` holds the page-specific rules. Type: Geist from Google Fonts.

## Screenshots

`shots/` is generated, not drawn: `tools/shots.mjs` opens each live site in Playwright and saves WebP screenshots. The `Update screenshots` workflow runs it whenever the script changes, or by hand from the Actions tab, and commits the result. Its commit is made with the workflow token, so it does not start a deploy by itself: run `Deploy to GitHub Pages` from the Actions tab (or push anything) to publish the new shots.

```bash
npm i --no-save playwright sharp && npx playwright install chromium
node tools/shots.mjs
```

## Run locally

```bash
python3 -m http.server 8000
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
