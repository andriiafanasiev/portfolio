export const cases = [
  {
    key: 'pinka',
    repo: 'pinka-coffee',
    name: {
      uk: 'Pinka',
      en: 'Pinka',
    },
    niche: {
      uk: 'Кав’ярня на Подолі',
      en: 'Coffee shop in Podil',
    },
    text: {
      uk: 'Сніданки, кава й випічка в одному меню. Гість обирає основу, молоко та додатки, бачить ціну й зберігає рецепт до наступного візиту.',
      en: 'Breakfast, coffee and pastry in one menu. Pick a base, milk and extras to see the price and save a recipe for the next visit.',
    },
    features: {
      uk: 'Меню · Конструктор напою',
      en: 'Menu · Drink builder',
    },
    bg: '#f8acc7',
  },
  {
    key: 'zillia',
    repo: 'zillia-skincare',
    name: {
      uk: 'Zillia',
      en: 'Zillia',
    },
    niche: {
      uk: 'Магазин косметики',
      en: 'Skincare store',
    },
    text: {
      uk: 'Ранковий догляд можна додати в кошик одним натисканням. Замовлення з’являється в локальній CRM, де менеджер змінює статус і додає номер накладної.',
      en: 'Add a whole morning routine in one tap. The local order desk lets a manager update the status and enter a tracking number.',
    },
    features: {
      uk: 'Магазин · CRM',
      en: 'Shop · CRM',
    },
    bg: '#e2c6d6',
    crm: 'admin.html',
  },
  {
    key: 'rama',
    repo: 'rama-windows',
    name: {
      uk: 'RAMA',
      en: 'RAMA',
    },
    niche: {
      uk: 'Вікна та двері',
      en: 'Windows and doors',
    },
    text: {
      uk: 'Покупець задає розміри й одразу бачить креслення вікна. Профіль, кількість стулок і монтаж змінюють кошторис на тому ж екрані.',
      en: 'Set dimensions to draw the frame. Profile, opening sashes and installation update the itemised estimate on the same screen.',
    },
    features: {
      uk: 'Каталог · Калькулятор',
      en: 'Catalogue · Calculator',
    },
    bg: '#bcbfc2',
  },
  {
    key: 'winery',
    repo: 'kamiana-loza-winery',
    name: {
      uk: 'Кам’яна Лоза',
      en: 'Kamiana Loza',
    },
    niche: {
      uk: 'Сімейна виноробня',
      en: 'Family winery',
    },
    text: {
      uk: 'Від панорами виноградника до семи вин із власними етикетками. Можна зібрати кошик, порівняти дегустації й спланувати візит.',
      en: 'A photo album leads to seven individually illustrated wines. Build a selection, compare tastings and plan a visit.',
    },
    features: {
      uk: 'Винна колекція · Дегустації',
      en: 'Wine collection · Tastings',
    },
    bg: '#dbc5a4',
  },
  {
    key: 'tsvit',
    repo: 'tsvit-therapy',
    name: {
      uk: 'Цвіт',
      en: 'Tsvit',
    },
    niche: {
      uk: 'Психотерапія',
      en: 'Psychotherapy',
    },
    text: {
      uk: 'Два питання звужують вибір фахівців за темою та форматом зустрічі. Поруч є коротка дихальна вправа й приватний план першої розмови.',
      en: 'Two questions narrow down the choice by topic and meeting format. A breathing timer and a private first-call planner are close at hand.',
    },
    features: {
      uk: 'Підбір фахівця · Планувальник',
      en: 'Matching · Planner',
    },
    bg: '#c5d5b5',
  },
];

export const services = [
  {
    name: { en: 'Landing page', uk: 'Лендінг' },
    text: {
      en: 'One page that explains what you do, shows your work and prices and gets people to message you.',
      uk: 'Одна сторінка, яка пояснює, що ви робите, показує роботи й ціни і веде людину до заявки.',
    },
    tags: {
      en: ['Design', 'Responsive', 'Animations', 'Requests to Telegram'],
      uk: ['Дизайн', 'Адаптив', 'Анімації', 'Заявки в Telegram'],
    },
    time: { en: '1–2 weeks', uk: '1–2 тижні' },
    en: 190,
    uk: 8000,
  },
  {
    name: { en: 'Multi-page site', uk: 'Сайт на кілька сторінок' },
    text: {
      en: 'Separate pages for each service, a price list, contacts and basic SEO, so people find you on Google.',
      uk: 'Окремі сторінки послуг, прайс, контакти і базове SEO, щоб вас знаходили в Google.',
    },
    tags: {
      en: ['Service pages', 'SEO', 'EN / UA', 'Analytics'],
      uk: ['Сторінки послуг', 'SEO', 'EN / UA', 'Аналітика'],
    },
    time: { en: '2–3 weeks', uk: '2–3 тижні' },
    en: 360,
    uk: 15000,
  },
  {
    name: { en: 'Shop, booking or calculator', uk: 'Магазин, запис, калькулятор' },
    text: {
      en: 'A site that takes orders on its own: a shop with a cart, online booking or a price calculator. Orders land in a simple CRM and in your Telegram.',
      uk: 'Сайт, який сам приймає замовлення: магазин з кошиком, онлайн-запис або калькулятор ціни. Замовлення падають у просту CRM і у ваш Telegram.',
    },
    tags: {
      en: ['Online shop', 'Order CRM', 'Online booking', 'Calculator'],
      uk: ['Інтернет-магазин', 'CRM замовлень', 'Онлайн-запис', 'Калькулятор'],
    },
    time: { en: '3–5 weeks', uk: '3–5 тижнів' },
    en: 600,
    uk: 25000,
  },
  {
    name: { en: 'Telegram bot', uk: 'Telegram-бот' },
    text: {
      en: 'Client booking, visit reminders and answers to common questions, on its own or together with the site.',
      uk: 'Запис клієнтів, нагадування про візит і відповіді на часті питання, окремо або разом із сайтом.',
    },
    tags: {
      en: ['Booking', 'Reminders', 'FAQ', 'Admin panel'],
      uk: ['Запис', 'Нагадування', 'FAQ', 'Адмінка'],
    },
    time: { en: 'from 1 week', uk: 'від 1 тижня' },
    en: null,
    uk: null,
  },
];
