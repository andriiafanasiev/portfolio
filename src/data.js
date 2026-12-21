// The five demo projects shown in the Work section, in English and Ukrainian.
export const cases = [
  {
    key: 'pinka',
    bar: '#ffc4d4', barTone: 'dark',
    repo: 'pinka-coffee',
    name: 'Pinka',
    niche: { en: 'Coffee shop, Podil', uk: 'Кавʼярня, Поділ' },
    text: {
      en: 'Loud pink and chunky type for a neighbourhood cafe. Guests build their drink, see the price and skip the queue.',
      uk: 'Гучний рожевий і масивний шрифт для кавʼярні біля дому. Гість збирає напій, бачить ціну і забирає без черги.',
    },
    features: { en: ['Drink builder', 'Live "open now" status', 'Menu with tabs'], uk: ['Конструктор напою', 'Статус «відчинено» наживо', 'Меню з вкладками'] },
    bg: '#ffc4d4', fg: '#2b1712', accent: '#ff4f8b',
  },
  {
    key: 'winery',
    bar: '#1f1916', barTone: 'light',
    repo: 'kamiana-loza-winery',
    name: 'Kamiana Loza',
    niche: { en: 'Family winery, Odesa region', uk: 'Сімейна виноробня, Одещина' },
    text: {
      en: 'A cellar-dark site for a winery with fifty years of history. Wines scroll sideways like a shelf and go straight into a cart.',
      uk: 'Темний, як погріб, сайт для виноробні з пʼятдесятирічною історією. Вина гортаються вбік, як полиця, і одразу йдуть у кошик.',
    },
    features: { en: ['Wine shelf with cart', 'Tasting booking', 'A year in the vineyard'], uk: ['Полиця вин з кошиком', 'Бронювання дегустацій', 'Рік на виноградниках'] },
    bg: '#1f1916', fg: '#f3efe8', accent: '#c49a5a',
  },
  {
    key: 'zillia',
    bar: '#c98f63', barTone: 'dark',
    repo: 'zillia-skincare',
    crm: 'admin.html',
    name: 'Zillia',
    niche: { en: 'Skincare shop with a CRM', uk: 'Магазин косметики з CRM' },
    text: {
      en: 'A whole online shop, not just a storefront: catalogue, cart and checkout with Nova Poshta, plus the manager’s CRM where every order lands, gets a tracking number and moves through statuses.',
      uk: 'Цілий інтернет-магазин, а не просто вітрина: каталог, кошик і оформлення з Новою Поштою, а ще CRM менеджера, куди падає кожне замовлення, отримує ТТН і рухається по статусах.',
    },
    features: { en: ['Catalogue and cart', 'Checkout with Nova Poshta', 'Order CRM'], uk: ['Каталог і кошик', 'Оформлення з Новою Поштою', 'CRM для замовлень'] },
    bg: '#c98f63', fg: '#141211', accent: '#c98f63',
  },
  {
    key: 'tsvit',
    bar: '#4d4133', barTone: 'light',
    repo: 'tsvit-therapy',
    name: 'Tsvit',
    niche: { en: 'Psychotherapy practice', uk: 'Практика психотерапії' },
    text: {
      en: 'A sunlit room and plain words for people who are nervous about the first session. One sentence with two blanks finds a therapist by topic and format.',
      uk: 'Сонячна кімната і прості слова для тих, хто хвилюється перед першою сесією. Одне речення з двома пропусками підбирає терапевта за темою і форматом.',
    },
    features: { en: ['Therapist matcher', 'Team and prices', 'Booking with crisis lines'], uk: ['Підбір терапевта', 'Команда і ціни', 'Запис і кризові лінії'] },
    bg: '#3d3023', fg: '#ffffff', accent: '#ffd23f',
  },
  {
    key: 'rama',
    bar: '#1f1c19', barTone: 'light',
    repo: 'rama-windows',
    name: 'RAMA',
    niche: { en: 'Window factory, Dnipro', uk: 'Віконний завод, Дніпро' },
    text: {
      en: 'A factory that sells on numbers. The price for your window is on the first screen, and the full calculator shows the frame on the wall.',
      uk: 'Завод, що продає цифрами. Ціна вашого вікна вже на першому екрані, а повний калькулятор показує раму просто на стіні.',
    },
    features: { en: ['Price calculator', 'Profile comparison', 'Measurement request'], uk: ['Калькулятор ціни', 'Порівняння профілів', 'Заявка на замір'] },
    bg: '#121416', fg: '#ffffff', accent: '#ff5a1f',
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
