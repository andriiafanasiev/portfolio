// The five demo sites shown in the Work section, in English and Ukrainian.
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
    key: 'lunaria',
    bar: '#efe6e1', barTone: 'dark',
    repo: 'lunaria-beauty',
    name: 'Lunaria',
    niche: { en: 'Beauty salon, Kyiv', uk: 'Салон краси, Київ' },
    text: {
      en: 'Powder tones and a fashion-magazine serif for a calm studio. The name runs edge to edge with a portrait set into it, and every price leads straight into booking.',
      uk: 'Пудрові тони і серіф як у модному журналі для спокійної студії. Назва на всю ширину з портретом усередині, а кожна ціна веде одразу в запис.',
    },
    features: { en: ['4-step online booking', 'Prices that open into booking', 'Team of masters'], uk: ['Запис у 4 кроки', 'Ціни, що ведуть у запис', 'Команда майстрів'] },
    bg: '#efe6e1', fg: '#2b211e', accent: '#5e3036',
  },
  {
    key: 'tsvit',
    bar: '#eef1ec', barTone: 'dark',
    repo: 'tsvit-therapy',
    name: 'Tsvit',
    niche: { en: 'Psychotherapy practice', uk: 'Практика психотерапії' },
    text: {
      en: 'Soft greens and plain words for people who are nervous about the first session. A matcher suggests a therapist by topic and format.',
      uk: 'Мʼякі зелені кольори і прості слова для тих, хто хвилюється перед першою сесією. Підбір терапевта за темою і форматом.',
    },
    features: { en: ['Therapist matcher', 'Breathing exercise', 'Booking with crisis lines'], uk: ['Підбір терапевта', 'Дихальна вправа', 'Запис і кризові лінії'] },
    bg: '#eef1ec', fg: '#1f2b24', accent: '#3e5444',
  },
  {
    key: 'rama',
    bar: '#16181b', barTone: 'light',
    repo: 'rama-windows',
    name: 'RAMA',
    niche: { en: 'Window factory, Dnipro', uk: 'Віконний завод, Дніпро' },
    text: {
      en: 'Industrial graphite and signal yellow for a factory that sells on numbers. The calculator gives a price before the measurer arrives.',
      uk: 'Графіт і сигнальний жовтий для заводу, що продає цифрами. Калькулятор дає ціну ще до приїзду замірника.',
    },
    features: { en: ['Price calculator', 'Profile comparison', 'Measurement request'], uk: ['Калькулятор ціни', 'Порівняння профілів', 'Заявка на замір'] },
    bg: '#16181b', fg: '#e8e8e5', accent: '#ffcc2b',
  },
];

export const prices = [
  { name: { en: 'Landing page', uk: 'Лендінг' }, text: { en: 'One page: services, prices, work and a contact button.', uk: 'Одна сторінка: послуги, ціни, роботи і кнопка звʼязку.' }, time: { en: '1–2 weeks', uk: '1–2 тижні' }, en: 190, uk: 8000 },
  { name: { en: 'Multi-page site', uk: 'Сайт з кількома сторінками' }, text: { en: 'Separate service pages, price list, contacts, basic SEO.', uk: 'Окремі сторінки послуг, прайс, контакти, базове SEO.' }, time: { en: '2–3 weeks', uk: '2–3 тижні' }, en: 360, uk: 15000, pick: true },
  { name: { en: 'Booking or shop', uk: 'Сайт із записом або магазином' }, text: { en: 'Online booking, cart or calculator, requests sent to Telegram.', uk: 'Онлайн-запис, кошик або калькулятор, заявки в Telegram.' }, time: { en: '3–5 weeks', uk: '3–5 тижнів' }, en: 600, uk: 25000 },
];
