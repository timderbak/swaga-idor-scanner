// Mock data — listings, sellers, conversations
const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n).replace(/\s/g, '\u202F') + '\u00A0₽';

const LISTINGS = [
  {
    id: 'l1', brand: 'Rolex', model: 'Submariner Date', ref: '126610LN', year: 2021,
    price: 1250000, condition: 'Отличное', city: 'Москва', views: 142, faves: 8, dialogs: 3,
    bezel: '#0F172A', dial: '#0B1220', accent: '#C49A3A',
    seller: { name: 'chronos_msk', rating: 4.9, since: 2023, deals: 18 },
    badges: ['gold', 'manual', 'ai'],
    movement: 'Автоподзавод', diameter: '41 мм', material: 'Сталь',
    desc: 'Полный комплект, документы, чеки. Сервис в авторизованном центре в 2024 году.',
    timeAgo: '2 часа назад'
  },
  {
    id: 'l2', brand: 'Omega', model: 'Speedmaster Professional', ref: '310.30.42', year: 2022,
    price: 480000, condition: 'Отличное', city: 'Санкт-Петербург', views: 89, faves: 4, dialogs: 1,
    bezel: '#1C1917', dial: '#0A0A0A', accent: '#E7E5E4',
    seller: { name: 'speedy_collector', rating: 4.8, since: 2022, deals: 31 },
    badges: ['gold', 'manual'],
    movement: 'Ручной завод', diameter: '42 мм', material: 'Сталь',
    desc: 'Лунный хронограф. Полный комплект, идеальное состояние.',
    timeAgo: '6 часов назад'
  },
  {
    id: 'l3', brand: 'Audemars Piguet', model: 'Royal Oak', ref: '15500ST', year: 2020,
    price: 5800000, condition: 'Очень хорошее', city: 'Москва', views: 412, faves: 27, dialogs: 9,
    bezel: '#94A3B8', dial: '#1E293B', accent: '#F1F5F9',
    seller: { name: 'haute_horlogerie', rating: 5.0, since: 2021, deals: 7 },
    badges: ['gold', 'manual', 'ai'],
    movement: 'Автоподзавод', diameter: '41 мм', material: 'Сталь',
    desc: 'Икона. Tapisserie циферблат. Все сервисные документы в наличии.',
    timeAgo: '1 день назад'
  },
  {
    id: 'l4', brand: 'Tudor', model: 'Black Bay 58', ref: 'M79030N', year: 2023,
    price: 320000, condition: 'Новое', city: 'Екатеринбург', views: 67, faves: 3, dialogs: 2,
    bezel: '#0C4A6E', dial: '#0F172A', accent: '#C49A3A',
    seller: { name: 'urals_watches', rating: 4.7, since: 2024, deals: 5 },
    badges: ['ai'],
    movement: 'Автоподзавод', diameter: '39 мм', material: 'Сталь',
    desc: 'Без следов носки. Все стикеры на месте.',
    timeAgo: '3 часа назад'
  },
  {
    id: 'l5', brand: 'Patek Philippe', model: 'Calatrava', ref: '5227G', year: 2019,
    price: 7200000, condition: 'Отличное', city: 'Москва', views: 678, faves: 42, dialogs: 14,
    bezel: '#F5F5F4', dial: '#FAFAF9', accent: '#0F172A',
    seller: { name: 'haute_horlogerie', rating: 5.0, since: 2021, deals: 7 },
    badges: ['gold', 'manual'],
    movement: 'Автоподзавод', diameter: '39 мм', material: 'Белое золото',
    desc: 'Классика жанра. Закрытая задняя крышка с гербом.',
    timeAgo: '5 дней назад'
  },
  {
    id: 'l6', brand: 'Omega', model: 'Seamaster 300M', ref: '210.30.42', year: 2023,
    price: 580000, condition: 'Отличное', city: 'Казань', views: 124, faves: 9, dialogs: 4,
    bezel: '#0E7490', dial: '#0E7490', accent: '#FAFAF9',
    seller: { name: 'kazan_chrono', rating: 4.6, since: 2023, deals: 12 },
    badges: ['gold', 'ai'],
    movement: 'Автоподзавод', diameter: '42 мм', material: 'Сталь',
    desc: 'Волнистый циферблат, керамический безель.',
    timeAgo: '12 часов назад'
  },
  {
    id: 'l7', brand: 'Breitling', model: 'Navitimer B01', ref: 'AB0139', year: 2021,
    price: 720000, condition: 'Очень хорошее', city: 'Новосибирск', views: 56, faves: 2, dialogs: 1,
    bezel: '#1F2937', dial: '#111827', accent: '#C49A3A',
    seller: { name: 'pilot_time', rating: 4.5, since: 2024, deals: 3 },
    badges: ['ai'],
    movement: 'Автоподзавод', diameter: '46 мм', material: 'Сталь',
    desc: 'Хронограф для пилотов. Логарифмическая шкала, рабочий счётчик.',
    timeAgo: '2 дня назад'
  },
  {
    id: 'l8', brand: 'IWC', model: 'Portuguese Chronograph', ref: 'IW3716', year: 2020,
    price: 890000, condition: 'Отличное', city: 'Москва', views: 211, faves: 16, dialogs: 5,
    bezel: '#FAFAF9', dial: '#F8FAFC', accent: '#0F172A',
    seller: { name: 'chronos_msk', rating: 4.9, since: 2023, deals: 18 },
    badges: ['gold', 'manual'],
    movement: 'Автоподзавод', diameter: '41 мм', material: 'Сталь',
    desc: 'Серебристый циферблат с голубыми стрелками. Великолепная читаемость.',
    timeAgo: '8 часов назад'
  },
];

// Active conversations for chat
const CONVERSATIONS = [
  {
    id: 'c1', listingId: 'l1',
    counterparty: 'chronos_msk', unread: 2, lastTime: '11:42',
    lastPreview: 'Готов уступить до 1 200 000 при быстрой сделке',
    pinned: true,
  },
  {
    id: 'c2', listingId: 'l3',
    counterparty: 'haute_horlogerie', unread: 0, lastTime: '09:15',
    lastPreview: 'Часы в Москве, можем встретиться у нотариуса',
  },
  {
    id: 'c3', listingId: 'l8',
    counterparty: 'chronos_msk', unread: 0, lastTime: 'Вчера',
    lastPreview: 'Прислал дополнительные фото механизма',
  },
  {
    id: 'c4', listingId: 'l2',
    counterparty: 'speedy_collector', unread: 0, lastTime: 'Вчера',
    lastPreview: 'Спасибо! Подумаю и напишу позже.',
  },
  {
    id: 'c5', listingId: 'l6',
    counterparty: 'kazan_chrono', unread: 0, lastTime: '6 мая',
    lastPreview: 'Вы: интересен этот лот, возможен осмотр?',
  },
];

const MESSAGES_C1 = [
  { from: 'me', text: 'Здравствуйте. Подскажите, есть ли все коробки и документы?', time: '10:14' },
  { from: 'them', text: 'Здравствуйте! Полный комплект — коробка, паспорт, два чека сервиса. Документы покажу при встрече.', time: '10:18' },
  { from: 'me', text: 'Состояние браслета какое? Есть ли царапины на застёжке?', time: '10:22' },
  { from: 'them', text: 'Микро-следы есть, фото вышлю в ближайший час. По цене готов обсуждать.', time: '10:24' },
  { from: 'me', text: 'Хорошо, жду фото. Встретиться сможем в Москве в выходные?', time: '11:30' },
  { from: 'them', text: 'Контакт: +7-9XX-XXX-XX-XX, можем встретиться в субботу', time: '11:38', masked: true },
  { from: 'system', text: 'В диалог подключился администратор для разбора инцидента. Передача контактов запрещена правилами площадки.', time: '11:39' },
  { from: 'them', text: 'Понял, прошу прощения. Готов уступить до 1 200 000 при быстрой сделке через сервис гаранта.', time: '11:42' },
];

window.fmt = fmt;
window.LISTINGS = LISTINGS;
window.CONVERSATIONS = CONVERSATIONS;
window.MESSAGES_C1 = MESSAGES_C1;
