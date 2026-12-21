import { cases, services } from './data.js';
export function render(lang) {
  const t = (item) => item[lang];
  const L = (uk, en) => (lang === 'uk' ? uk : en);
  const name = L('Андрій Левченко', 'Andrii Levchenko');
  const tg = 'https://t.me/Andyxax';
  const blank = 'target="_blank" rel="noopener"';
  const external = (url, label, cls = '') =>
    `<a class="${cls}" href="${url}" ${blank}>${label} ${arrow(-45)}</a>`;
  const arrow = (deg = 0) =>
    `<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24" style="rotate:${deg}deg"><path d="M3 12H21M12 3L21 12 12 21" stroke="currentColor" stroke-width="1.9" fill="none"/></svg>`;
  const star = `<svg class="star" viewBox="0 0 100 100" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<rect x="44" y="0" width="12" height="100" transform="rotate(${i * 30} 50 50)" fill="currentColor"/>`).join('')}</svg>`;
  const shot = (c, mode = 'desktop') => `./shots/${c.key}-${mode}${L('', '-en')}.webp`;
  const live = (c, path = '') => `https://andriiafanasiev.github.io/${c.repo}/${path}?lang=${lang}`;
  const num = (i) => String(i + 1).padStart(2, '0');
  const nav = [
    ['work', L('Роботи', 'Work')],
    ['services', L('Послуги й ціни', 'Services & rates')],
    ['process', L('Процес', 'Process')],
    ['faq', 'FAQ'],
  ];
  const steps = [
    [
      L('Знайомство', 'First conversation'),
      L(
        'Ви описуєте задачу в Telegram. Уточнюємо, що має зробити відвідувач. Того ж дня фіксуємо ціну та строки.',
        'Tell me about your business on Telegram. We agree on the action visitors should take, a price and a timeline that day.',
      ),
    ],
    [
      L('Дизайн', 'Design'),
      L(
        'Показую головну сторінку на телефоні й ноутбуці. Узгоджуємо типографіку, кольори й фото до розробки.',
        'Review the homepage on a phone and laptop. We choose type, colours and photography before development.',
      ),
    ],
    [
      L('Розробка', 'Development'),
      L(
        'Збираю сайт, підключаю потрібні сервіси й даю посилання, за яким ви стежите за роботою.',
        'I build the site and connect your services. Follow progress at a private preview link.',
      ),
    ],
    [
      L('Запуск', 'Launch'),
      L(
        'Перевіряю форми, підключаю домен. Перший місяць безкоштовно оновлюю фото, ціни й тексти.',
        'I check the forms and connect your domain. Edits to photos, prices and copy are included for the first month.',
      ),
    ],
  ];
  const faq = [
    [
      L('Що підготувати до старту?', 'What do I need to get started?'),
      L(
        'Прайс, кілька фото та логотип, якщо є. Допоможу зі структурою і текстом.',
        'A price list, a few photos and a logo if you have one. I can help with structure and copy.',
      ),
    ],
    [
      L('Як відбувається оплата?', 'How does payment work?'),
      L(
        'Половина перед початком роботи й половина після запуску. Домен і хостинг обираємо окремо під ваш проєкт.',
        'Half before we start and half after launch. We choose a domain and hosting separately to suit the project.',
      ),
    ],
    [
      L('Чи можна самому змінювати сайт?', 'Can I update the site myself?'),
      L(
        'Так. Покажу, як редагувати контент. Якщо зміни потрібні часто, узгодимо систему керування сайтом.',
        'Yes. I will show you how to edit the content. For frequent changes we can agree on a content management system.',
      ),
    ],
    [
      L('Чи працюєте з іншими країнами?', 'Can we work together from abroad?'),
      L(
        'Так, спілкуємось онлайн. Сайт може бути українською, англійською або обома мовами.',
        'Yes. We work remotely and your website can be in Ukrainian, English or both.',
      ),
    ],
    [
      L('Чи можна додати Telegram-бота?', 'Can I add a Telegram bot?'),
      L(
        'Так. Він може приймати заявки, нагадувати про візит або відповідати на типові питання.',
        'Yes. A bot can collect enquiries, send reminders and answer common questions.',
      ),
    ],
  ];
  const price = (s) =>
    s.uk === null
      ? L('За запитом', 'On request')
      : L('від ' + s.uk.toLocaleString('uk-UA') + ' ₴', 'from $' + s.en);
  const language = `<div class="lang"><button data-lang="uk">UA</button><span>/</span><button data-lang="en">EN</button></div>`;
  const work = (c) =>
    external(live(c), c.crm ? L('Магазин', 'Shop') : L('На сайт', 'Visit website')) +
    (c.crm ? external(live(c, c.crm), 'CRM') : '');
  const caseCard = (c) => `
<article class="case ${c.key}" style="--tint:${c.bg}">
  <button class="art" data-case="${c.key}" aria-label="${L('Оглянути', 'Preview')} ${t(c.name)}">
    <span class="case-screen"><img alt="" width="1440" height="900" loading="lazy" src="${shot(c)}"></span>
    <span class="phone"><img alt="" width="390" height="844" loading="lazy" src="${shot(c, 'mobile')}"></span>
    ${c.crm ? `<span class="desk"><img loading="lazy" width="1440" height="900" alt="" src="${shot(c, 'crm')}"></span>` : ''}
    <span class="expand">${arrow(-45)}</span>
  </button>
  <div class="caption"><h3>${t(c.name)}</h3><div>${work(c)}</div></div>
  <p>${t(c.niche)} <span> / </span> ${t(c.features)}</p>
</article>`;
  const mainTitle = L('Сайти для<br>бізнесу', 'Websites for<br>business');
  const markup = `
<a class="skip" href="#main">${L('До змісту', 'Skip to main')}</a>
<header id="top"><div class="wrap nav">
  <a href="#top" class="identity"><img width="44" height="44" src="./avatar.webp" alt="">${name}</a>
  <nav id="links">${nav.map(([key, title]) => `<a href="#${key}">${title}</a>`).join('')}<a class="mobile-only" href="#contact">${L('Контакти', 'Contact')}</a></nav>
  <div class="end">${language}${external(tg, L('Обговорити проєкт', 'Let’s talk'), 'button dark')}<button data-menu-btn aria-label="${L('Меню', 'Menu')}" aria-expanded="false" aria-controls="links"><span></span><span></span></button></div>
</div></header>
<main id="main">
 <section class="wrap intro" id="about">
  <div class="copy">
   <p class="role"><span></span>${L('Дизайн і веброзробка', 'Design & development')}</p>
   <h1>${mainTitle}${star}</h1>
   <p class="lead">${L('Я Андрій. Проєктую та розробляю сайти для малого бізнесу. Від першого ескізу до запуску працюєте напряму зі мною.', 'I’m Andrii. I design and build websites for small businesses. You work directly with me from the first sketch to launch.')}</p>
   <div class="actions">${external(tg, L('Написати в Telegram', 'Chat on Telegram'), 'button blue')}<a href="#work">${L('Усі роботи', 'All projects')} ${arrow(90)}</a></div>
  </div>
  <div class="show" role="region" aria-label="${L('Перегляд проєктів', 'Project gallery')}">
   <div class="stage">
     ${cases.map((c, i) => `<button class="sheet" data-position="${i}" ${i ? 'inert' : ''} data-key="${c.key}" style="--tint:${c.bg}" aria-label="${L('Переглянути', 'Preview')} ${t(c.name)}"><img src="${shot(c)}" alt="" width="1440" height="900" draggable="false" ${i === 0 ? 'fetchpriority="high"' : ''}></button>`).join('')}
   </div>
   <div class="switch"><span aria-live="polite" data-current><small>01 / 05</small> Pinka</span><div><button data-prev aria-label="${L('Попередній проєкт', 'Previous project')}">${arrow(180)}</button><button data-next aria-label="${L('Наступний проєкт', 'Next project')}">${arrow()}</button></div></div>
  </div>
 </section>
 <section class="wrap collection" id="work">
  <div class="heading"><h2>${L('Вибрані роботи', 'Selected work')}<sup>05</sup></h2><p>${L('Виберіть проєкт, щоб побачити його на різних екранах.', 'Select a project to see it on different screens.')}</p></div>
  <div class="work">${cases.map(caseCard).join('')}</div>
 </section>
 <section id="services"><div class="wrap">
  <div class="heading"><h2>${L('Послуги й ціни', 'Services & rates')}</h2><p>${L('Точну вартість назву після короткої розмови.', 'Get a fixed quote after a short conversation.')}</p></div>
  ${services
    .map(
      (s, i) =>
        `<details class="service"><summary><small>${num(i)}</small><strong>${t(s.name)}</strong><span>${t(s.time)}</span><b>${price(s)}</b><i></i></summary><p>${t(s.text)}</p><div class="tags">${t(
          s.tags,
        )
          .map((x) => `<span>${x}</span>`)
          .join('')}</div></details>`,
    )
    .join('')}
 </div></section>
 <section class="wrap" id="process"><h2>${L('Як працюємо', 'How it works')}</h2>
  <ol>${steps.map(([h, p], i) => `<li><small>${num(i)}</small><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
 </section>
 <section class="wrap" id="faq"><h2>${L('Запитання', 'Questions')}</h2><div>
  ${faq.map(([q, answer]) => `<details><summary>${q}<i></i></summary><p>${answer}</p></details>`).join('')}
 </div></section>
</main>
<footer id="contact"><div class="wrap">
 <div class="invitation"><h2>${L('Обговоримо<br>ваш сайт?', 'Let’s talk about<br>your website.')}</h2>${external(tg, '@Andyxax', 'button white')}</div>
 <div class="social"><span>${name}</span><a href="tel:+380964309302">+380 96 430 93 02</a>${external('https://github.com/andriiafanasiev', 'GitHub')}${external('https://www.threads.net/@pechenkoandrii', 'Threads')}<span>${L('Київ', 'Kyiv')} <time></time></span><a href="#top" aria-label="${L('Вгору', 'Back to top')}">${arrow(-90)}</a></div>
</div></footer>
<dialog aria-labelledby="project-name"></dialog>`;
  return { markup, shot, work, L, num, name };
}
