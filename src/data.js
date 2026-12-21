// The five demo projects and the price list, in English and Ukrainian.
import { lang } from './lib/i18n.js';

// five desktop scenes and three phone ones per site, see tools/shots.mjs
const shots = (key) => ({ desktop: [1, 2, 3, 4, 5].map((n) => (key === 'zillia' && n === 5 ? `zillia-crm-${lang}` : `${key}-desktop-${n}-${lang}`)), mobile: [1, 2, 3].map((n) => `${key}-mobile-${n}-${lang}`) });

// bg / fg: colours the page takes while the project is on screen; bar: status bar of the phone mockup
export const cases = [
  {
    key: 'pinka', repo: 'pinka-coffee', name: 'Pinka', ...shots('pinka'), second: 3, phone: 2,
    bg: '#ffb3d1', fg: '#240a08', bar: '#e8112d', barTone: 'light',
    niche: { en: 'Coffee shop', uk: 'Кавʼярня' },
    text: {
      en: 'A real paper cup spins through the menu and changes colour with every drink. Guests build their own and see the order printed on the cup.',
      uk: 'Справжній паперовий стаканчик крутиться крізь меню і змінює колір разом із напоєм. Гість збирає свій, і замовлення друкується просто на стакані.',
    },
    features: { en: ['Drink builder', 'Order ahead', '"Open now" status'], uk: ['Конструктор напою', 'Замовлення наперед', 'Статус «відчинено»'] },
  },
  {
    key: 'winery', repo: 'kamiana-loza-winery', name: { en: 'Kamiana Loza', uk: 'Камʼяна Лоза' }, ...shots('winery'), second: 2, phone: 1,
    bg: '#3a0812', fg: '#f1e9df', bar: '#394850', barTone: 'light',
    niche: { en: 'Family winery', uk: 'Сімейна виноробня' },
    text: {
      en: 'The sun sets over the vineyard as you scroll. Then seven bottles slide past, and the whole room takes the colour of the wine.',
      uk: 'Поки гортаєте, над виноградником сідає сонце. Далі повз проїжджають сім пляшок, і вся кімната забарвлюється в колір вина.',
    },
    features: { en: ['Shop with a cart', 'Tasting booking', 'Delivery form'], uk: ['Магазин з кошиком', 'Бронювання дегустацій', 'Оформлення доставки'] },
  },
  {
    key: 'zillia', repo: 'zillia-skincare', crm: 'admin.html', name: 'Zillia', ...shots('zillia'), second: `zillia-crm-${lang}`, phone: 1,
    bg: '#c98f63', fg: '#141211', bar: '#c98f63', barTone: 'dark',
    niche: { en: 'Skincare shop with a CRM', uk: 'Магазин косметики з CRM' },
    text: {
      en: 'A whole shop, not just a storefront: catalogue, cart and checkout with Nova Poshta, plus the CRM where every order lands and moves through statuses.',
      uk: 'Цілий магазин, а не просто вітрина: каталог, кошик і оформлення з Новою Поштою, а ще CRM, куди падає кожне замовлення і рухається по статусах.',
    },
    features: { en: ['Catalogue and cart', 'Checkout with Nova Poshta', 'Order CRM'], uk: ['Каталог і кошик', 'Оформлення з Новою Поштою', 'CRM для замовлень'] },
  },
  {
    key: 'tsvit', repo: 'tsvit-therapy', name: { en: 'Tsvit', uk: 'Цвіт' }, ...shots('tsvit'), second: 2, phone: 1,
    bg: '#ffd23f', fg: '#1d2a1c', bar: '#9f9f9a', barTone: 'light',
    niche: { en: 'Psychotherapy practice', uk: 'Практика психотерапії' },
    text: {
      en: 'A calm site for people who are nervous about the first session. The photo breathes with you, and one sentence with two blanks finds the right therapist.',
      uk: 'Спокійний сайт для тих, хто хвилюється перед першою сесією. Фото дихає разом з вами, а одне речення з двома пропусками підбирає терапевта.',
    },
    features: { en: ['Therapist matcher', 'Call request', 'Crisis lines'], uk: ['Підбір терапевта', 'Запис на дзвінок', 'Кризові лінії'] },
  },
  {
    key: 'rama', repo: 'rama-windows', name: 'RAMA', ...shots('rama'), second: 2, phone: 1,
    bg: '#ff5a1f', fg: '#121416', bar: '#1b1e21', barTone: 'light',
    niche: { en: 'Window factory', uk: 'Віконний завод' },
    text: {
      en: 'The name is written with a finger on fogged glass, and you can wipe the window yourself. The calculator gives a price before the measurer arrives.',
      uk: 'Назва написана пальцем на запітнілому склі, і вікно можна протерти самому. Калькулятор дає ціну ще до приїзду замірника.',
    },
    features: { en: ['Price calculator', 'Live window preview', 'Measuring request'], uk: ['Калькулятор ціни', 'Вікно наживо', 'Заявка на замір'] },
  },
];

// Services double as the price list: dollars in English, hryvnias in Ukrainian; null means "after a short chat"
export const services = [
  {
    name: { en: 'Landing page', uk: 'Лендінг' },
    text: { en: 'One page that explains what you do, shows your work and prices and gets people to message you.', uk: 'Одна сторінка, яка пояснює, що ви робите, показує роботи й ціни і веде людину до заявки.' },
    tags: { en: ['Design', 'Responsive', 'Animations', 'Requests to Telegram'], uk: ['Дизайн', 'Адаптив', 'Анімації', 'Заявки в Telegram'] },
    time: { en: '1–2 weeks', uk: '1–2 тижні' }, en: 190, uk: 8000,
  },
  {
    name: { en: 'Multi-page site', uk: 'Сайт на кілька сторінок' },
    text: { en: 'Separate pages for each service, a price list, contacts and basic SEO, so people find you on Google.', uk: 'Окремі сторінки послуг, прайс, контакти і базове SEO, щоб вас знаходили в Google.' },
    tags: { en: ['Service pages', 'SEO', 'EN / UA', 'Analytics'], uk: ['Сторінки послуг', 'SEO', 'EN / UA', 'Аналітика'] },
    time: { en: '2–3 weeks', uk: '2–3 тижні' }, en: 360, uk: 15000,
  },
  {
    name: { en: 'Shop, booking or calculator', uk: 'Магазин, запис, калькулятор' },
    text: { en: 'A site that takes orders on its own: a shop with a cart, online booking or a price calculator. Orders land in a simple CRM and in your Telegram.', uk: 'Сайт, який сам приймає замовлення: магазин з кошиком, онлайн-запис або калькулятор ціни. Замовлення падають у просту CRM і у ваш Telegram.' },
    tags: { en: ['Online shop', 'Order CRM', 'Online booking', 'Calculator'], uk: ['Інтернет-магазин', 'CRM замовлень', 'Онлайн-запис', 'Калькулятор'] },
    time: { en: '3–5 weeks', uk: '3–5 тижнів' }, en: 600, uk: 25000,
  },
  {
    name: { en: 'Telegram bot', uk: 'Telegram-бот' },
    text: { en: 'Client booking, visit reminders and answers to common questions, on its own or together with the site.', uk: 'Запис клієнтів, нагадування про візит і відповіді на часті питання, окремо або разом із сайтом.' },
    tags: { en: ['Booking', 'Reminders', 'FAQ', 'Admin panel'], uk: ['Запис', 'Нагадування', 'FAQ', 'Адмінка'] },
    time: { en: 'from 1 week', uk: 'від 1 тижня' }, en: null, uk: null,
  },
];
