import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { cases, prices } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);
const shot = (name) => `./shots/${name}.webp`;
const live = (repo) => `https://andriiafanasiev.github.io/${repo}/${lang === 'uk' ? '?lang=uk' : ''}`;

// Hero: the five sites as a fan of phones, the middle one on top
const fan = [
  { left: 0, top: 16, rot: -13, z: 1 },
  { left: 19, top: 6, rot: -6, z: 2 },
  { left: 38, top: 0, rot: 0, z: 5 },
  { left: 57, top: 7, rot: 6, z: 3 },
  { left: 75, top: 17, rot: 12, z: 1 },
];
const order = ['tsvit', 'rama', 'lunaria', 'pinka', 'winery'];
document.querySelector('[data-fan]').innerHTML = order
  .map((key, i) => {
    const p = fan[i];
    return `<div class="phone" style="left:${p.left}%;top:${p.top}%;rotate:${p.rot}deg;z-index:${p.z}"><img src="${shot(`${key}-mobile`)}" alt="" ${i === 2 ? 'fetchpriority="high"' : 'loading="lazy"'} /></div>`;
  })
  .join('');

// Work: one sticky card per site, painted in that site's own colours
document.querySelector('[data-cases]').innerHTML = cases
  .map(
    (c) => `
  <article class="case" style="--bg:${c.bg};--fg:${c.fg};--accent:${c.accent}">
    <div class="relative z-10">
      <p class="text-[15px] opacity-65">${t(c.niche)}</p>
      <h3 class="mt-2 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-none tracking-[-0.03em]">${c.name}</h3>
      <p class="mt-5 max-w-md text-[17px] leading-relaxed opacity-80">${t(c.text)}</p>
      <ul class="mt-6 flex flex-wrap gap-2">${t(c.features).map((f) => `<li class="tag">${f}</li>`).join('')}</ul>
      <div class="mt-9 flex flex-wrap items-center gap-6">
        <a class="case-link" href="${live(c.repo)}" target="_blank" rel="noopener">${L('Open the live site', 'Відкрити сайт')}<span class="sr-only"> ${c.name}</span></a>
        <a class="case-sub" href="https://github.com/andriiafanasiev/${c.repo}" target="_blank" rel="noopener">${L('Code on GitHub', 'Код на GitHub')}<span class="sr-only"> ${c.name}</span></a>
      </div>
    </div>
    <div class="relative pb-8 pr-[14%] lg:pb-10">
      <div class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>andriiafanasiev.github.io/${c.repo}</span></div><img src="${shot(`${c.key}-desktop`)}" alt="${L(`${c.name} home page on a laptop`, `Головна ${c.name} на ноутбуці`)}" loading="lazy" /></div>
      <div class="phone"><img src="${shot(`${c.key}-mobile`)}" alt="${L(`${c.name} on a phone`, `${c.name} на телефоні`)}" loading="lazy" /></div>
    </div>
  </article>`,
  )
  .join('');

// Prices: dollars in English, hryvnias in Ukrainian
const money = (p) => (lang === 'uk' ? `${p.uk.toLocaleString('uk-UA')} ₴` : `$${p.en}`);
document.querySelector('[data-prices]').innerHTML = prices
  .map(
    (p) => `
  <article class="price ${p.pick ? 'is-pick' : ''}">
    <div class="flex items-start justify-between gap-4"><h3 class="font-display text-2xl font-bold">${t(p.name)}</h3>${p.pick ? `<span class="rounded-full bg-blue px-3 py-1 text-xs font-semibold text-white">${L('Most asked for', 'Найчастіше замовляють')}</span>` : ''}</div>
    <p class="opacity-65">${t(p.text)}</p>
    <div class="mt-auto flex items-end justify-between gap-4 border-t border-current/12 pt-5">
      <p><span class="block text-sm opacity-55">${L('from', 'від')}</span><span class="font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.03em]">${money(p)}</span></p>
      <p class="text-sm opacity-65">${t(p.time)}</p>
    </div>
  </article>`,
  )
  .join('');

initUI();
langSwitch();
initMotion();

if (!reduced) {
  gsap.to('.hero-in', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.5 });
  // the phones arrive stacked and fan out once
  gsap.from('[data-fan] .phone', { left: '38%', top: '0%', rotate: 0, opacity: 0, y: 80, duration: 1.4, ease: 'expo.out', stagger: { each: 0.08, from: 'center' }, delay: 0.3 });
  // each case card shrinks a little as the next one slides over it
  if (window.matchMedia('(min-width: 1024px)').matches) gsap.utils.toArray('.case').forEach((card, i, all) => {
    if (i === all.length - 1) return;
    gsap.to(card, { scale: 0.94, filter: 'brightness(.8)', ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top 92px', scrub: true } });
  });
} else document.querySelectorAll('.hero-in').forEach((el) => (el.style.opacity = 1));
