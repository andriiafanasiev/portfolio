import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { cases, prices } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);
const shot = (name) => `./shots/${name}.webp`;

// An iPhone: bezel, Dynamic Island, status bar in the site's own colour, then the screenshot
const icons = '<svg viewBox="0 0 66 12" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/><path d="M29 3.2a10 10 0 0 1 13 0l-1.4 1.5a8 8 0 0 0-10.2 0zm2.6 2.8a6 6 0 0 1 7.8 0L38 7.5a4 4 0 0 0-5 0zm2.6 2.8a2.2 2.2 0 0 1 2.6 0l-1.3 1.5z"/><rect x="47" y="1.5" width="16" height="9" rx="2.6" fill="none" stroke="currentColor" stroke-opacity=".45"/><rect x="48.6" y="3.1" width="12.8" height="5.8" rx="1.4"/><rect x="63.8" y="4.3" width="1.6" height="3.4" rx=".8" opacity=".45"/></g></svg>';
const phone = (c, attrs = '', imgAttrs = 'loading="lazy"', alt = '') => `<div class="phone" ${attrs}><div class="phone-body"><div class="phone-screen" style="--bar:${c.bar}" data-tone="${c.barTone}"><div class="phone-status" aria-hidden="true"><span>9:41</span>${icons}</div><span class="phone-island" aria-hidden="true"></span><img src="${shot(`${c.key}-mobile`)}" alt="${alt}" ${imgAttrs} /></div></div></div>`;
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
    const c = cases.find((x) => x.key === key);
    return phone(c, `style="left:${p.left}%;top:${p.top}%;rotate:${p.rot}deg;z-index:${p.z}"`, i === 2 ? 'fetchpriority="high"' : 'loading="lazy"');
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
      ${phone(c, '', 'loading="lazy"', L(`${c.name} on a phone`, `${c.name} на телефоні`))}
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
    <div class="flex flex-wrap-reverse items-center justify-between gap-3"><h3 class="font-display text-2xl font-bold">${t(p.name)}</h3>${p.pick ? `<span class="whitespace-nowrap rounded-full bg-blue px-3 py-1.5 text-xs font-semibold leading-none text-white">${L('Most popular', 'Популярний')}</span>` : ''}</div>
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
