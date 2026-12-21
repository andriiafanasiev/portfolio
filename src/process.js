// The process is shown as the Telegram chat it really is. Scroll sends the messages one by one.
import { gsap, ScrollTrigger, reduced } from './lib/motion.js';
import { lang } from './lib/i18n.js';
import { phoneBody } from './phone.js';

const L = (en, uk) => (lang === 'uk' ? uk : en);
const shot = (n) => `./shots/${n}-${lang}.webp`;

// The phone belongs to the client: her messages are on the right, mine on the left. step, side, content
const chat = [
  [0, 'out', L('Hi! I need a website for my coffee shop', 'Привіт! Потрібен сайт для кавʼярні')],
  [0, 'in', L('Hi! What should people do on it?', 'Привіт! Що люди мають на ньому робити?')],
  [0, 'out', L('See the menu and order ahead', 'Дивитися меню і замовляти наперед')],
  [0, 'in', L('Landing page with a menu and orders: $190, 10 days', 'Лендінг з меню і замовленнями: 8 000 ₴, 10 днів')],
  [1, 'in', `<img src="${shot('pinka-mobile-1')}" alt="" loading="lazy" />${L('Here is the home page on a phone. What would you change?', 'Ось головна на телефоні. Що міняємо?')}`],
  [1, 'out', L('Make the cup bigger, please', 'Стаканчик би більший')],
  [2, 'in', `<span class="link-card"><img src="${shot('pinka-desktop-2')}" alt="" loading="lazy" /><b>pinka-coffee</b>${L('Live preview', 'Живе посилання')}</span>${L('The builder already works, try it', 'Конструктор уже працює, спробуйте')}`],
  [2, 'out', L('Ordered a latte, the message came', 'Замовила лате, повідомлення прийшло')],
  [3, 'in', L('Domain is connected, the site is live. Edits are free for a month', 'Домен підключив, сайт працює. Місяць правок безкоштовно')],
  [3, 'out', L('Thank you! The first order is here', 'Дякую! Прийшло перше замовлення')],
];

export function initProcess() {
  const root = document.querySelector('[data-process]');
  const phone = root.querySelector('[data-chat]');
  phone.innerHTML = phoneBody(
    `<div class="chat-top"><img src="./avatar.webp" alt="" /><p><b>${L('Andrii', 'Андрій')}</b>${L('online', 'в мережі')}</p></div><div class="chat-scroll"><div class="chat-list">${chat.map(([step, side, html]) => `<div class="msg msg-${side}" data-at="${step}">${html}</div>`).join('')}</div></div><div class="push" aria-hidden="true"><img src="${shot('pinka-mobile-1')}" alt="" /><p><b>${L('Pinka bot', 'Pinka бот')}</b>${L('New order: latte L, oat milk, 95 ₴', 'Нове замовлення: лате L, вівсяне, 95 ₴')}</p></div>`,
    { bar: '#f4f4f5' },
  );
  const list = phone.querySelector('.chat-list');
  const view = phone.querySelector('.chat-scroll');
  const msgs = [...list.children];
  const steps = [...root.querySelectorAll('li')];
  if (reduced) return root.classList.add('is-static');

  let shown = -1;
  const show = (n) => {
    if (n === shown) return;
    shown = n;
    msgs.forEach((m, i) => m.toggleAttribute('data-on', i <= n));
    const end = msgs[n].offsetTop + msgs[n].offsetHeight + view.clientHeight * 0.03;
    gsap.to(list, { y: Math.min(0, view.clientHeight - end), duration: 0.7, ease: 'expo.out', overwrite: true });
    phone.classList.toggle('has-push', n === chat.length - 1);
    steps.forEach((s, i) => s.toggleAttribute('data-on', i === chat[n][0]));
  };
  show(0);
  ScrollTrigger.create({
    trigger: root, start: 'top top', end: 'bottom bottom',
    onUpdate: ({ progress }) => show(Math.min(chat.length - 1, Math.floor(progress * chat.length * 0.999))),
    onRefresh: () => { const n = Math.max(0, shown); shown = -1; show(n); },
  });
}
