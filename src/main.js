import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { cases, services } from './data.js';
import { phoneBody } from './phone.js';
import { initProcess } from './process.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced, scrollToTarget } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);
const src = (name) => `./shots/${name}.webp`;
const live = (repo, path = '') => `https://andriiafanasiev.github.io/${repo}/${path}?lang=${lang}`;

// Work
document.querySelector('[data-cases]').innerHTML = cases
  .map((c, i) => {
    const second = typeof c.second === 'string' ? c.second : c.desktop[c.second - 1];
    return `
  <article class="case ${i % 2 ? 'is-flipped' : ''}" id="case-${c.key}" data-bg="${c.bg}" data-fg="${c.fg}">
    <h3 class="case-name" style="--n:${t(c.name).length}">${t(c.name)}</h3>
    <a class="case-big" href="${live(c.repo)}" target="_blank" rel="noopener" aria-label="${L(`Open ${t(c.name)}`, `Відкрити ${t(c.name)}`)}" data-cursor="${L('Open', 'Відкрити')}"><img src="${src(c.desktop[0])}" alt="${L(`${t(c.name)} home page on a laptop`, `Головна сторінка ${t(c.name)} на ноутбуці`)}" width="1200" height="750" loading="lazy" /></a>
    <div class="phone case-phone">${phoneBody(`<img src="${src(c.mobile[c.phone - 1])}" alt="" loading="lazy" />`, { bar: c.bar, tone: c.barTone })}</div>
    <div class="case-text">
      <p class="case-niche">${t(c.niche)}</p>
      <p>${t(c.text)}</p>
      <ul>${t(c.features).map((f) => `<li>${f}</li>`).join('')}</ul>
      <div class="row"><a class="btn btn-case" href="${live(c.repo)}" target="_blank" rel="noopener">${c.crm ? L('Open the shop', 'Відкрити магазин') : L('Open the site', 'Відкрити сайт')}</a>${c.crm ? `<a class="btn btn-case-line" href="${live(c.repo, c.crm)}" target="_blank" rel="noopener">${L('Open the CRM', 'Відкрити CRM')}</a>` : ''}</div>
    </div>
    <div class="case-second"><img src="${src(second)}" alt="" width="1200" height="750" loading="lazy" /></div>
  </article>`;
  })
  .join('');

// The page takes the colour of the project in the middle of the screen
const work = document.querySelector('.work');
const paint = (el) => {
  work.style.setProperty('--bg', el ? el.dataset.bg : '');
  work.style.setProperty('--fg', el ? el.dataset.fg : '');
};
const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && paint(e.target.matches('.case') ? e.target : null)), { rootMargin: '-50% 0px -49% 0px' });
document.querySelectorAll('.case, .work-head').forEach((el) => io.observe(el));

// Prices
const money = (s) => (s.uk === null ? L('after a chat', 'після розмови') : lang === 'uk' ? `<small>від</small> ${s.uk.toLocaleString('uk-UA')} ₴` : `<small>from</small> $${s.en}`);
document.querySelector('[data-services]').innerHTML = services
  .map((s) => `<article><h3>${t(s.name)}</h3><p>${t(s.text)}</p><p class="price ${s.uk === null ? 'is-word' : ''}"><b>${money(s)}</b><span>${t(s.time)}</span></p></article>`)
  .join('');

// Clock in Kyiv time
const clock = document.querySelector('[data-clock]');
const tick = () => (clock.textContent = new Intl.DateTimeFormat('uk-UA', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Kyiv' }).format(new Date()));
tick();
setInterval(tick, 20_000);

initProcess();
initUI();
langSwitch();
initMotion();

// The wall: WebGL where it is available, a plain grid of the same screens otherwise
const root = document.querySelector('[data-gallery]');
const tip = document.querySelector('[data-tip]');
const plain = () => {
  root.classList.add('is-plain');
  const list = [0, 1, 2].flatMap((n) => cases.map((c) => c[innerWidth < 768 ? 'mobile' : 'desktop'][n]));
  document.querySelector('[data-wall]').innerHTML = list.map((s) => `<img src="${src(s)}" alt="" />`).join('');
};
const hasGL = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
};
if (reduced || !hasGL()) plain();
else
  import('./gallery.js')
    .then((m) =>
      m.mountGallery(root, {
        sites: cases, src,
        onPick: (c, e) => (e.pointerType === 'mouse' ? window.open(live(c.repo), '_blank', 'noopener') : scrollToTarget(`#case-${c.key}`)),
        onHover: (c, x, y) => {
          tip.classList.toggle('is-on', Boolean(c));
          if (!c) return;
          tip.innerHTML = `<b>${t(c.name)}</b>${t(c.niche)}`;
          tip.style.setProperty('--tint', c.bg);
          tip.style.setProperty('--ink', c.fg);
          tip.style.transform = `translate(${Math.min(x + 16, innerWidth - 260)}px, ${y + 20}px)`;
        },
      }),
    )
    .catch(plain);

if (!reduced) {
  gsap.from('.hero-name', { yPercent: 60, opacity: 0, duration: 1.5, ease: 'expo.out', delay: 0.2 });
  gsap.from('.hero-row > *', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.5 });
  document.querySelectorAll('.case').forEach((el) => {
    const st = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true };
    gsap.fromTo(el.querySelector('.case-phone'), { yPercent: 16 }, { yPercent: -16, ease: 'none', scrollTrigger: st });
    gsap.fromTo(el.querySelector('.case-second'), { yPercent: 12 }, { yPercent: -12, ease: 'none', scrollTrigger: st });
    gsap.fromTo(el.querySelector('.case-name'), { xPercent: el.classList.contains('is-flipped') ? 3 : -3 }, { xPercent: el.classList.contains('is-flipped') ? -3 : 3, ease: 'none', scrollTrigger: st });
  });
}

// White header over the wall, the project's own colour after it
const top = document.querySelector('.top');
const solid = () => top.classList.toggle('is-past', scrollY > root.offsetHeight - 60);
addEventListener('scroll', solid, { passive: true });
solid();
