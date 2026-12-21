# Andrii Levchenko

[Українська](https://andriiafanasiev.github.io/portfolio/?lang=uk) · [English](https://andriiafanasiev.github.io/portfolio/?lang=en)

A bilingual web development portfolio. The first response contains project links, pricing and FAQ. The Vite build renders the Ukrainian layout. Client-side JavaScript handles the English version, project deck, device previews and Kyiv clock.

## Selected work

- [Pinka](https://andriiafanasiev.github.io/pinka-coffee/) — coffee menu and saved drinks
- [Zillia](https://andriiafanasiev.github.io/zillia-skincare/) — skincare shop and [local order desk](https://andriiafanasiev.github.io/zillia-skincare/admin.html)
- [RAMA](https://andriiafanasiev.github.io/rama-windows/) — glazing calculator
- [Kamiana Loza](https://andriiafanasiev.github.io/kamiana-loza-winery/) — wine collection and tasting planner
- [Tsvit](https://andriiafanasiev.github.io/tsvit-therapy/) — therapist matching and breathing timer

Each project is a separate repository. Its credits page lists photography sources and licenses. Product packaging is illustrated. Booking forms and Zillia orders run locally.

## Local development

Use Node.js 22. Run `npm ci`, `npm run dev`, then `npm run build` and `npm run preview`. Pushing main publishes dist to GitHub Pages.

Edit projects and service rates in `src/data.js` and copy in `src/layout.js`. Shared interactions are in `src/main.js`. The language switch honours `?lang=uk` and `?lang=en`.

## Preview images

The manual Update screenshots workflow captures 22 WebP previews in a downloadable artifact. Review them before committing. The same job can run locally.

```sh
npm install --no-save playwright sharp
npx playwright install chromium
node tools/shots.mjs
```

Set `SITES_URL` to use another server that exposes the same repository paths, and `SHOTS_DIR` to capture to a separate directory. Screenshots use clean browser contexts and Kyiv time. The CRM board only contains sample orders.
