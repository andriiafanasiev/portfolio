import './style.css';
import { cases, packages, steps, faq, contacts } from './data.js';
import { initMotion, gsap, reduced, cursor } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const shot = (id, kind) => `${import.meta.env.BASE_URL}shots/${id}-${kind}.webp`;
const tg = `https://t.me/${contacts.telegram}`;

// Hero: five phones with the live sites
document.querySelector('#fan').innerHTML = cases
  .map(
    (c, i) => `<a href="#case-${c.id}" class="phone block" data-i="${i}" data-cursor="${c.name}" aria-label="${c.niche}, ${c.name}">
      <img src="${shot(c.id, 'mobile')}" alt="Мобільна версія сайту ${c.name}" width="307" height="664" class="w-full" ${i > 2 ? 'loading="lazy"' : ''} />
    </a>`,
  )
  .join('');

// Cases
document.querySelector('#cases').innerHTML = cases
  .map(
    (c, i) => `
  <article id="case-${c.id}" class="scroll-mt-24 grid gap-8 border-t border-ink/12 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-12">
    <div class="relative lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}">
      <a href="${c.url}" target="_blank" rel="noopener" class="browser block" data-cursor="Відкрити">
        <img src="${shot(c.id, 'desktop')}" alt="Десктопна версія сайту ${c.name}" width="1512" height="789" loading="lazy" class="w-full" />
      </a>
      <div class="phone absolute -bottom-6 ${i % 2 ? '-left-2 sm:left-6' : '-right-2 sm:right-6'} w-[30%] max-w-[170px]" aria-hidden="true">
        <img src="${shot(c.id, 'mobile')}" alt="" width="307" height="664" loading="lazy" class="w-full" />
      </div>
    </div>
    <div class="pt-4 lg:col-span-5 lg:pt-0">
      <p class="flex items-center gap-2 text-sm text-ink/60"><span class="size-2.5 rounded-full" style="background:${c.accent}"></span>${c.niche}</p>
      <h3 class="mt-3 text-4xl font-semibold md:text-5xl">${c.name}</h3>
      <p class="mt-4 max-w-md text-lg leading-relaxed text-ink/75">${c.text}</p>
      <ul class="mt-6 grid gap-3">
        ${c.features.map((f) => `<li class="flex gap-3"><svg class="mt-1 shrink-0 text-violet" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>${f}</li>`).join('')}
      </ul>
      <div class="mt-8 flex flex-wrap gap-2">
        <a href="${c.url}" target="_blank" rel="noopener" class="rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-violet">Відкрити сайт</a>
        <a href="https://github.com/${contacts.github}/${c.repo}" target="_blank" rel="noopener" class="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-card">Код на GitHub</a>
      </div>
    </div>
  </article>`,
  )
  .join('');

// Prices
document.querySelector('#packages').innerHTML = packages
  .map(
    (p) => `
  <article class="flex flex-col rounded-[28px] p-6 md:p-8 ${p.featured ? 'bg-ink text-white' : 'bg-card'}">
    <h3 class="text-xl font-semibold">${p.name}</h3>
    <p class="mt-3 ${p.featured ? 'text-white/70' : 'text-ink/65'}">${p.for}</p>
    <p class="mt-8 text-4xl font-semibold tracking-tight md:text-5xl">${p.price}</p>
    <p class="mt-1 text-sm ${p.featured ? 'text-white/60' : 'text-ink/55'}">${p.time}</p>
    <ul class="mt-8 grid grow gap-3 border-t ${p.featured ? 'border-white/15' : 'border-ink/10'} pt-6 text-[15px]">
      ${p.items.map((x) => `<li class="flex gap-3"><svg class="mt-1 shrink-0 ${p.featured ? 'text-lilac' : 'text-violet'}" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>${x}</li>`).join('')}
    </ul>
    <a href="#contact" data-pick-type="${p.name}" class="mt-8 rounded-full px-6 py-3.5 text-center text-sm font-medium ${p.featured ? 'bg-violet text-white' : 'bg-ink text-white'}">Обговорити</a>
  </article>`,
  )
  .join('');

// Process
document.querySelector('#steps').innerHTML = steps
  .map(
    ([t, d], i) => `
  <li class="grid grid-cols-[auto_1fr] gap-5 border-t border-ink/12 py-6 md:grid-cols-[6rem_1fr_1.4fr] md:items-baseline md:gap-8">
    <span class="text-sm font-medium text-violet">${String(i + 1).padStart(2, '0')}</span>
    <h3 class="text-2xl font-semibold">${t}</h3>
    <p class="col-start-2 text-ink/70 md:col-start-3">${d}</p>
  </li>`,
  )
  .join('');

// FAQ
document.querySelector('#faq-list').innerHTML = faq
  .map(
    ([q, a], i) => `
  <div>
    <h3><button type="button" aria-expanded="false" aria-controls="faq-${i}" class="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium">${q}<span class="acc-icon text-3xl font-light" aria-hidden="true">+</span></button></h3>
    <div id="faq-${i}" class="acc-region"><div><p class="max-w-2xl pb-6 leading-relaxed text-ink/70">${a}</p></div></div>
  </div>`,
  )
  .join('');

// Brief: compose a message, copy it and open Telegram
const brief = document.querySelector('#brief');
const preview = document.querySelector('#brief-text');
const status = document.querySelector('#brief-status');
const compose = () => {
  const d = new FormData(brief);
  const type = d.get('type');
  const parts = [`Привіт, Андрію! Мені потрібен ${type === 'Ще не знаю' ? 'сайт, але ще не знаю який' : type.toLowerCase()}.`];
  if (d.get('business').trim()) parts.push(`Мій бізнес: ${d.get('business').trim()}.`);
  if (d.get('when') !== 'Не горить') parts.push(`Хочу запустити ${d.get('when').toLowerCase()}.`);
  if (d.get('note').trim()) parts.push(d.get('note').trim());
  return parts.join(' ');
};
const update = () => (preview.textContent = compose());
brief.addEventListener('input', update);
brief.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = compose();
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Текст скопійовано. Вставте його в чат, який відкрився.';
  } catch {
    status.textContent = 'Скопіюйте текст вище і надішліть його в Telegram.';
  }
  window.open(tg, '_blank', 'noopener');
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-pick-type]');
  if (!a) return;
  const input = brief.querySelector(`input[name="type"][value="${a.dataset.pickType}"]`);
  if (input) input.checked = true;
  update();
});
update();

document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

initUI();
initMotion();
cursor();

// Hero: phones start stacked and fan out once; on desktop they keep spreading a little on scroll
if (!reduced) {
  const phones = gsap.utils.toArray('#fan .phone');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const pos = [
      { x: -470, y: 40, r: -12 },
      { x: -235, y: 0, r: -6 },
      { x: 0, y: -20, r: 0 },
      { x: 235, y: 0, r: 6 },
      { x: 470, y: 40, r: 12 },
    ];
    gsap.set(phones, { zIndex: (i) => 10 - Math.abs(i - 2) });
    gsap.fromTo(
      phones,
      { x: 0, y: 160, rotate: 0, opacity: 0 },
      { x: (i) => pos[i].x, y: (i) => pos[i].y, rotate: (i) => pos[i].r, opacity: 1, duration: 1.6, ease: 'expo.out', stagger: 0.06, delay: 0.3 },
    );
    gsap.to(phones, {
      x: (i) => pos[i].x * 1.15,
      rotate: (i) => pos[i].r * 1.5,
      ease: 'none',
      scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
    });
  });
  mm.add('(max-width: 1023px)', () => {
    gsap.from(phones, { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.3 });
  });
}
