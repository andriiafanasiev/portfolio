import './style.css';
import { cases } from './data.js';
import { lang, t, langSwitch } from './lib/i18n.js';
import { render } from './layout.js';
const { markup, shot, work, L, num, name } = render(lang);
if (lang === 'en' || !document.getElementById('page').firstElementChild) {
  document.getElementById('page').innerHTML = markup;
}
if (lang === 'en') {
  document.title = name + ' · Websites and Telegram bots for small businesses';
  document.querySelector('[name=description]').content =
    'Independent front-end developer from Ukraine. Explore five interactive websites and get a quote for your project.';
}
langSwitch();

const menu = document.querySelector('[data-menu-btn]');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('#links').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-menu-btn]')) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const gallery = document.querySelector('.show');
const sheets = [...document.querySelectorAll('.sheet')];
let active = 0;
function step(n) {
  active = (active + n + cases.length) % cases.length;
  sheets.forEach((sheet, i) => {
    const position = (i - active + cases.length) % cases.length;
    sheet.dataset.position = String(position);
    sheet.inert = position !== 0;
  });
  const c = cases[active];
  gallery.querySelector('[data-current]').innerHTML = `<small>${num(active)} / 05</small> ${t(c.name)}`;
}
step(0);
gallery.querySelector('[data-prev]').onclick = () => step(-1);
gallery.querySelector('[data-next]').onclick = () => step(1);
gallery.onkeydown = (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const onSlide = e.target.matches('.sheet');
    step(e.key === 'ArrowRight' ? 1 : -1);
    if (onSlide) sheets[active].focus();
  }
};
let start;
gallery.addEventListener(
  'touchstart',
  (e) => {
    start = e.touches[0];
  },
  { passive: true },
);
gallery.addEventListener(
  'touchend',
  (e) => {
    if (!start || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.clientY))
      step(dx > 0 ? -1 : 1);
    start = null;
  },
  { passive: true },
);
const dialog = document.querySelector('dialog');
function preview(key) {
  const c = cases.find((row) => row.key === key);
  const views = { desktop: L('Комп’ютер', 'Desktop'), mobile: L('Телефон', 'Phone') };
  if (c.crm) views.crm = 'CRM';
  dialog.innerHTML = `<div class="modal">
 <div class="caption"><h3 id="project-name">${t(c.name)}</h3><button data-dismiss aria-label="${L('Закрити', 'Close')}">×</button></div>
 <p>${t(c.text)}</p>
 <div class="tools"><div>${Object.entries(views)
   .map(([k, label]) => `<button data-view="${k}">${label}</button>`)
   .join('')}</div>${work(c)}</div>
 <div class="preview" style="--tint:${c.bg}"><img></div>
 </div>`;
  function view(mode) {
    dialog
      .querySelectorAll('[data-view]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === mode)));
    const img = dialog.querySelector('img');
    img.alt = t(c.name) + ' · ' + views[mode];
    img.src = shot(c, mode);
  }
  dialog.querySelector('.tools').addEventListener('keydown', (e) => {
    if (!e.target.matches('[data-view]') || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const tabs = [...dialog.querySelectorAll('[data-view]')];
    const next =
      tabs[(tabs.indexOf(e.target) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    next.click();
  });
  view(innerWidth < 620 ? 'mobile' : 'desktop');
  dialog.querySelectorAll('[data-view]').forEach((b) => (b.onclick = () => view(b.dataset.view)));
  dialog.querySelector('[data-dismiss]').onclick = () => dialog.close();
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
document
  .querySelectorAll('[data-case],[data-key]')
  .forEach((b) => (b.onclick = () => preview(b.dataset.case || b.dataset.key)));
const timeFormat = new Intl.DateTimeFormat('uk-UA', {
  timeZone: 'Europe/Kyiv',
  hour: '2-digit',
  minute: '2-digit',
});
const tick = () => (document.querySelector('time').textContent = timeFormat.format(new Date()));
tick();
setInterval(tick, 20000);
