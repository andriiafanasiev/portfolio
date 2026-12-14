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
const order = ['tsvit', 'lunaria', 'pinka', 'winery', 'rama'];
document.querySelector('[data-fan]').innerHTML = order
  .map((key, i) => {
    const p = fan[i];
    return `<div class="phone" style="left:${p.left}%;top:${p.top}%;rotate:${p.rot}deg;z-index:${p.z}"><img src="${shot(`${key}-mobile`)}" alt="" ${i === 2 ? 'fetchpriority="high"' : 'loading="lazy"'} /></div>`;
  })
  .join('');

// Work: a list of names that follows the scroll, and one panel per site
document.querySelector('[data-case-nav]').innerHTML = cases
  .map((c, i) => `<li><a class="case-nav-link" href="#case-${c.key}" ${i === 0 ? 'aria-current="true"' : ''}>${c.name}<small>${t(c.niche)}</small></a></li>`)
  .join('');
document.querySelector('[data-cases]').innerHTML = cases
  .map(
    (c) => `
  <article class="case" id="case-${c.key}" data-case="${c.key}">
    <div class="relative pb-8 pr-[12%] lg:pb-10">
      <div class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>andriiafanasiev.github.io/${c.repo}</span></div><img src="${shot(`${c.key}-desktop`)}" alt="${L(`${c.name} home page on a laptop`, `Головна ${c.name} на ноутбуці`)}" loading="lazy" /></div>
      <div class="phone"><img src="${shot(`${c.key}-mobile`)}" alt="${L(`${c.name} on a phone`, `${c.name} на телефоні`)}" loading="lazy" /></div>
    </div>
    <div class="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <div>
        <p class="text-[15px] opacity-65 lg:hidden">${t(c.niche)}</p>
        <h3 class="mt-1 font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] lg:sr-only">${c.name}</h3>
        <p class="mt-4 text-[17px] leading-relaxed opacity-80 lg:mt-0">${t(c.text)}</p>
      </div>
      <div>
        <ul class="flex flex-wrap gap-2">${t(c.features).map((f) => `<li class="tag">${f}</li>`).join('')}</ul>
        <div class="mt-7 flex flex-wrap items-center gap-6">
          <a class="case-link" href="${live(c.repo)}" target="_blank" rel="noopener">${L('Open the live site', 'Відкрити сайт')}<span class="sr-only"> ${c.name}</span></a>
          <a class="case-sub" href="https://github.com/andriiafanasiev/${c.repo}" target="_blank" rel="noopener">${L('Code on GitHub', 'Код на GitHub')}<span class="sr-only"> ${c.name}</span></a>
        </div>
      </div>
    </div>
  </article>`,
  )
  .join('');

// The panel crossing the middle of the screen paints the stage and lights up its name
const stage = document.querySelector('[data-stage]');
const navLinks = [...document.querySelectorAll('.case-nav-link')];
const paint = (key) => {
  const c = cases.find((x) => x.key === key);
  stage.style.setProperty('--bg', c.bg);
  stage.style.setProperty('--fg', c.fg);
  stage.style.setProperty('--accent', c.accent);
  navLinks.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#case-${key}`)));
};
paint(cases[0].key);
const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && paint(e.target.dataset.case)), { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('[data-case]').forEach((el) => io.observe(el));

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
} else document.querySelectorAll('.hero-in').forEach((el) => (el.style.opacity = 1));
