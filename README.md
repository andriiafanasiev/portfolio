# Portfolio

Personal portfolio for small-business websites: case studies, prices, process, FAQ and a brief form that sends a ready-made message to Telegram.

**Live:** https://andriiafanasiev.github.io/portfolio/

## Cases

| Project | Niche | Live |
|---|---|---|
| Lunaria | Beauty salon | [lunaria-beauty](https://andriiafanasiev.github.io/lunaria-beauty/) |
| Kamiana Loza | Winery | [kamiana-loza-winery](https://andriiafanasiev.github.io/kamiana-loza-winery/) |
| Tsvit | Psychotherapy center | [tsvit-therapy](https://andriiafanasiev.github.io/tsvit-therapy/) |
| RAMA | Windows and doors | [rama-windows](https://andriiafanasiev.github.io/rama-windows/) |
| Pinka | Coffee shop | [pinka-coffee](https://andriiafanasiev.github.io/pinka-coffee/) |

## Editing

All content lives in `src/data.js`: contacts, cases, prices, process steps and FAQ. Screenshots are in `public/shots/`.

## Stack

Vite, Tailwind CSS v4, GSAP, Lenis, vanilla JS. Font: Geologica.

```bash
npm install
npm run dev
```

Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
