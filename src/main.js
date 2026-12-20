import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { cases, services } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, ScrollTrigger, reduced } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);
const shot = (name) => `./shots/${name}.webp`;
const live = (repo, path = '') => `https://andriiafanasiev.github.io/${repo}/${path}${lang === 'uk' ? '?lang=uk' : ''}`;

// An iPhone: bezel, Dynamic Island, status bar in the site's own colour, then the screenshot
const icons = '<svg viewBox="0 0 66 12" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/><path d="M29 3.2a10 10 0 0 1 13 0l-1.4 1.5a8 8 0 0 0-10.2 0zm2.6 2.8a6 6 0 0 1 7.8 0L38 7.5a4 4 0 0 0-5 0zm2.6 2.8a2.2 2.2 0 0 1 2.6 0l-1.3 1.5z"/><rect x="47" y="1.5" width="16" height="9" rx="2.6" fill="none" stroke="currentColor" stroke-opacity=".45"/><rect x="48.6" y="3.1" width="12.8" height="5.8" rx="1.4"/><rect x="63.8" y="4.3" width="1.6" height="3.4" rx=".8" opacity=".45"/></g></svg>';
const phone = (c, attrs = '', imgAttrs = 'loading="lazy"', alt = '', cls = '') =>
  `<div class="phone${cls}" ${attrs}><div class="phone-body"><div class="phone-screen" style="--bar:${c.bar}" data-tone="${c.barTone}"><div class="phone-status" aria-hidden="true"><span>9:41</span>${icons}</div><span class="phone-island" aria-hidden="true"></span><img src="${shot(`${c.key}-mobile`)}" alt="${alt}" ${imgAttrs} draggable="false" /></div></div></div>`;

// Hero stage: five phones rising from the bottom edge, Pinka in the middle
const fan = [
  { key: 'tsvit', x: 14, y: -30, r: -12 },
  { key: 'zillia', x: 32, y: -14, r: -6 },
  { key: 'pinka', x: 50, y: -6, r: 0, z: 5 },
  { key: 'winery', x: 68, y: -14, r: 6 },
  { key: 'rama', x: 86, y: -30, r: 12 },
];
document.querySelector('[data-fan]').innerHTML = fan
  .map((p, i) => {
    const c = cases.find((x) => x.key === p.key);
    const edge = i === 0 || i === 4 ? ' fan-edge' : '';
    const style = `style="left:${p.x}%;bottom:${p.y}%;translate:-50% 0;rotate:${p.r}deg;z-index:${p.z || 3 - Math.abs(2 - i)}"`;
    return phone(c, style, i === 2 ? 'fetchpriority="high"' : 'loading="lazy"', '', edge);
  })
  .join('');

// Marquee
const words = L(['Landing pages', 'Online booking', 'Shops with a CRM', 'Price calculators', 'Telegram bots', 'EN / UA sites'], ['Лендінги', 'Онлайн-запис', 'Магазини з CRM', 'Калькулятори ціни', 'Telegram-боти', 'Сайти EN / UA']);
document.querySelectorAll('[data-marquee]').forEach(
  (el) => (el.innerHTML = words.map((w) => `<span class="flex items-center gap-10 whitespace-nowrap">${w}<span class="mq-orb"></span></span>`).join('')),
);

// Services, which are also the price list
const money = (s) => (s.uk === null ? L('Price after a chat', 'Ціна після розмови') : lang === 'uk' ? `${L('from', 'від')} ${s.uk.toLocaleString('uk-UA')} ₴` : `from $${s.en}`);
document.querySelector('[data-services]').innerHTML = services
  .map(
    (s, i) => `
  <article class="svc">
    <span class="svc-n grad">0${i + 1}</span>
    <h3 class="svc-name">${t(s.name)}</h3>
    <div><p class="text-ink/65">${t(s.text)}</p><ul class="svc-tags">${t(s.tags).map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="lg:text-right"><p class="svc-price">${money(s)}</p><p class="mt-1 text-sm text-ink/50">${t(s.time)}</p></div>
  </article>`,
  )
  .join('');

// Work: one big dark card per site
const track = document.querySelector('[data-work-track]');
track.innerHTML = cases
  .map(
    (c, i) => `
  <article class="case" style="--accent:${c.accent === '#5e3036' ? '#b0707a' : c.accent}">
    <div class="case-laptop" aria-hidden="true"><div class="screen"><img src="${shot(`${c.key}-${c.crm ? 'crm' : 'desktop'}`)}" alt="" loading="lazy" draggable="false" /></div></div>
    ${phone(c, '', 'loading="lazy"', '')}
    <div class="case-shade"></div>
    <p class="case-meta"><span>0${i + 1} / 0${cases.length}</span><span>${t(c.niche)}</span></p>
    <div class="case-name"><h3>${c.name}</h3><p>${t(c.features).join(', ')}</p>${c.crm ? `<div class="case-links"><a href="${live(c.repo)}" target="_blank" rel="noopener">${L('Open the shop', 'Відкрити магазин')} ↗</a><a href="${live(c.repo, c.crm)}" target="_blank" rel="noopener">${L('Open the CRM', 'Відкрити CRM')} ↗</a></div>` : ''}</div>
    <a class="case-go" href="${live(c.repo)}" target="_blank" rel="noopener" aria-label="${L(`Open ${c.name} live`, `Відкрити ${c.name}`)}">↗</a>
  </article>`,
  )
  .join('');

const step = () => track.querySelector('.case').offsetWidth + 16;
document.querySelector('[data-work-prev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
document.querySelector('[data-work-next]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

// drag to scroll on desktop
let drag = null;
track.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.target.closest('a')) return;
  drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  track.classList.add('is-dragging');
});
window.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 4) drag.moved = true;
  track.scrollLeft = drag.left - dx;
});
window.addEventListener('pointerup', () => {
  if (!drag) return;
  drag = null;
  track.classList.remove('is-dragging');
});

// Process: the step in the middle of the screen is sharp and drives the visual on the right
const steps = [...document.querySelectorAll('[data-step]')];
const visuals = [...document.querySelectorAll('[data-vis]')];
const activate = (n) => {
  steps.forEach((s) => s.classList.toggle('is-active', s.dataset.step === String(n)));
  visuals.forEach((v) => v.classList.toggle('is-active', v.dataset.vis === String(n)));
};
activate(0);
const stepWatch = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && activate(e.target.dataset.step)), { rootMargin: '-45% 0px -45% 0px' });
steps.forEach((s) => stepWatch.observe(s));

// Footer clock in Kyiv time
const clock = document.querySelector('[data-clock]');
const tick = () => (clock.textContent = new Intl.DateTimeFormat('uk-UA', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Kyiv' }).format(new Date()));
tick();
setInterval(tick, 20_000);

initUI();
langSwitch();
initMotion();

// The WebGL blob loads after everything else, and only where it can run smoothly
const canvas = document.querySelector('[data-blob]');
if (!reduced && canvas && window.WebGLRenderingContext) {
  const load = () => import('./blob.js').then((m) => m.mountBlob(canvas)).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 1500 });
  else setTimeout(load, 600);
}

if (!reduced) {
  gsap.to('.hero-line', { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: 0.15 });
  gsap.to('.hero-in', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.45 });
  gsap.from('.fan .phone', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', stagger: { each: 0.08, from: 'center' }, delay: 0.7 });
  // the about statement lights up word by word as it scrolls past
  const words = document.querySelectorAll('.statement > *');
  gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 50%', scrub: true } });
  window.addEventListener('load', () => ScrollTrigger.refresh());
} else {
  document.querySelectorAll('.hero-in, .hero-line').forEach((el) => (el.style.opacity = 1));
}
