// Admin data — moderation queue, applicants, complaints, disputes, users
const ADMIN_USER = { name: 'Анна К.', handle: 'ksa', role: 'Senior moderator', avatar: 'АК' };

const MOD_QUEUE = [
  {
    id: 'mq-0438', listingId: 'l1', priority: 'high', submittedAt: '08 МАЯ · 10:14', awaiting: 'Б',
    decisionA: { admin: '@vsv', decision: 'approve', at: '08 МАЯ · 11:02', note: 'Все эталоны совпали, гравировки чёткие.' },
    decisionB: null,
    aiFlags: { score: 96, flags: [] }, photos: 18, videos: 2,
  },
  {
    id: 'mq-0439', listingId: 'l3', priority: 'high', submittedAt: '08 МАЯ · 09:47', awaiting: 'А и Б',
    decisionA: null, decisionB: null,
    aiFlags: { score: 88, flags: ['Отблеск на стрелках — переснятое фото?'] }, photos: 14, videos: 1,
  },
  {
    id: 'mq-0440', listingId: 'l5', priority: 'normal', submittedAt: '07 МАЯ · 18:22', awaiting: 'Б',
    decisionA: { admin: '@dim', decision: 'approve', at: '08 МАЯ · 09:11', note: 'Всё ок.' },
    decisionB: null,
    aiFlags: { score: 91, flags: [] }, photos: 22, videos: 3,
  },
  {
    id: 'mq-0441', listingId: 'l4', priority: 'normal', submittedAt: '07 МАЯ · 14:58', awaiting: 'А и Б',
    decisionA: null, decisionB: null,
    aiFlags: { score: 62, flags: ['Низкое разрешение','Шрифт референса не сходится','Видео-сессия неполная'] }, photos: 9, videos: 0,
  },
  {
    id: 'mq-0442', listingId: 'l7', priority: 'normal', submittedAt: '07 МАЯ · 12:30', awaiting: 'А и Б',
    decisionA: null, decisionB: null,
    aiFlags: { score: 78, flags: ['Серийник не виден на фото'] }, photos: 11, videos: 1,
  },
  {
    id: 'mq-0443', listingId: 'l6', priority: 'low', submittedAt: '06 МАЯ · 22:14', awaiting: 'Б',
    decisionA: { admin: '@ksa', decision: 'approve', at: '07 МАЯ · 09:00', note: 'Подтверждено.' },
    decisionB: null,
    aiFlags: { score: 94, flags: [] }, photos: 16, videos: 2,
  },
];

const SELLER_APPLICANTS = [
  { id: 'sa-101', handle: 'kazan_chrono_new', realName: 'Айдар Х.', city: 'Казань', submittedAt: '08 МАЯ · 11:30', portfolio: 3, decisionA: null, decisionB: null, status: 'pending', kyc: 'ok', flags: [] },
  { id: 'sa-102', handle: 'spb_collector_pro', realName: 'Игорь Л.', city: 'Санкт-Петербург', submittedAt: '07 МАЯ · 15:10', portfolio: 7, decisionA: { admin: '@vsv' }, decisionB: null, status: 'awaiting-b', kyc: 'ok', flags: [] },
  { id: 'sa-103', handle: 'msk_horology', realName: 'Денис С.', city: 'Москва', submittedAt: '07 МАЯ · 09:42', portfolio: 12, decisionA: { admin: '@ksa' }, decisionB: null, status: 'awaiting-b', kyc: 'ok', flags: ['Жалоба на старом аккаунте'] },
  { id: 'sa-104', handle: 'novosib_watches', realName: 'Юлия М.', city: 'Новосибирск', submittedAt: '06 МАЯ · 19:08', portfolio: 2, decisionA: null, decisionB: null, status: 'pending', kyc: 'pending', flags: ['Документ не прошёл OCR'] },
  { id: 'sa-105', handle: 'ekb_time', realName: 'Артём В.', city: 'Екатеринбург', submittedAt: '06 МАЯ · 13:22', portfolio: 5, decisionA: { admin: '@dim' }, decisionB: { admin: '@ksa' }, status: 'approved', kyc: 'ok', flags: [] },
];

const COMPLAINTS = [
  { id: 'cp-2041', kind: 'masked-contact', listingId: 'l1', user: 'chronos_msk', target: '+7-9XX-XXX-XX-XX', at: '08 МАЯ · 11:38', severity: 'medium', status: 'auto-masked', notes: 'Передача номера телефона в чате' },
  { id: 'cp-2040', kind: 'spam-link', listingId: 'l4', user: 'urals_watches', target: 't.me/urals_chrono', at: '08 МАЯ · 10:14', severity: 'medium', status: 'auto-masked', notes: 'Ссылка на внешний канал' },
  { id: 'cp-2039', kind: 'user-report', listingId: 'l7', user: 'pilot_time', reporter: 'speedy_collector', at: '08 МАЯ · 09:02', severity: 'high', status: 'open', notes: 'Покупатель сообщил, что часы получил с другим серийником' },
  { id: 'cp-2038', kind: 'masked-contact', listingId: 'l3', user: 'haute_horlogerie', target: 'whatsapp +7XXX', at: '07 МАЯ · 22:11', severity: 'low', status: 'auto-masked', notes: 'Контакт скрыт автоматически' },
  { id: 'cp-2037', kind: 'fake-listing', listingId: 'l4', user: 'urals_watches', reporter: 'system', at: '07 МАЯ · 18:48', severity: 'high', status: 'investigating', notes: 'AI обнаружил повторное использование фото с другого лота' },
  { id: 'cp-2036', kind: 'masked-contact', listingId: 'l8', user: 'chronos_msk', target: 'email a@b.ru', at: '07 МАЯ · 14:30', severity: 'low', status: 'auto-masked', notes: 'Email скрыт' },
];

const DISPUTES = [
  { id: 'd-318', listingId: 'l7', participants: ['pilot_time', 'speedy_collector'], opened: '08 МАЯ · 09:05', state: 'admin-active', admin: '@ksa', lastActivity: '12 мин назад', summary: 'Покупатель утверждает, что серийник на полученных часах не совпадает с указанным в лоте.' },
  { id: 'd-317', listingId: 'l1', participants: ['chronos_msk', 'me'], opened: '08 МАЯ · 11:39', state: 'admin-joined', admin: '@ksa', lastActivity: '4 мин назад', summary: 'Продавец передал контакт через диалог. Подключение для разъяснения правил.' },
  { id: 'd-316', listingId: 'l3', participants: ['haute_horlogerie', 'gold_buyer'], opened: '07 МАЯ · 16:20', state: 'awaiting-admin', admin: null, lastActivity: '4 часа назад', summary: 'Покупатель просит проверку часов до встречи. Запрос подключения админа.' },
  { id: 'd-315', listingId: 'l5', participants: ['haute_horlogerie', 'collect_msk'], opened: '06 МАЯ · 11:08', state: 'resolved', admin: '@vsv', lastActivity: 'Вчера', summary: 'Договорились о возврате задатка. Решение зафиксировано.' },
  { id: 'd-314', listingId: 'l2', participants: ['speedy_collector', 'omega_fan'], opened: '05 МАЯ · 14:50', state: 'resolved', admin: '@dim', lastActivity: '2 дня назад', summary: 'Спор о сроках брони. Урегулирован продлением на 24ч.' },
];

const ALL_USERS = [
  { handle: 'haute_horlogerie', realName: 'Дмитрий Г.', role: 'Продавец', kind: 'premium', city: 'Москва', joined: '2021-04', listings: 12, deals: 7, rating: 5.0, status: 'active', flags: 0 },
  { handle: 'chronos_msk', realName: 'Михаил К.', role: 'Продавец', kind: 'premium', city: 'Москва', joined: '2023-09', listings: 5, deals: 18, rating: 4.9, status: 'active', flags: 0 },
  { handle: 'speedy_collector', realName: 'Олег Н.', role: 'Покупатель + Продавец', kind: 'free', city: 'Санкт-Петербург', joined: '2022-11', listings: 3, deals: 31, rating: 4.8, status: 'active', flags: 0 },
  { handle: 'kazan_chrono', realName: 'Айрат Г.', role: 'Продавец', kind: 'free', city: 'Казань', joined: '2023-03', listings: 2, deals: 12, rating: 4.6, status: 'active', flags: 1 },
  { handle: 'urals_watches', realName: 'Сергей Р.', role: 'Продавец', kind: 'free', city: 'Екатеринбург', joined: '2024-01', listings: 1, deals: 5, rating: 4.7, status: 'review', flags: 2 },
  { handle: 'pilot_time', realName: 'Антон В.', role: 'Продавец', kind: 'free', city: 'Новосибирск', joined: '2024-02', listings: 1, deals: 3, rating: 4.5, status: 'review', flags: 1 },
  { handle: 'gold_buyer', realName: 'Виктор М.', role: 'Покупатель', kind: 'free', city: 'Москва', joined: '2024-08', listings: 0, deals: 4, rating: 5.0, status: 'active', flags: 0 },
  { handle: 'omega_fan', realName: 'Кирилл Д.', role: 'Покупатель', kind: 'free', city: 'Санкт-Петербург', joined: '2024-12', listings: 0, deals: 2, rating: 4.9, status: 'active', flags: 0 },
  { handle: 'collect_msk', realName: 'Артём З.', role: 'Покупатель', kind: 'premium', city: 'Москва', joined: '2025-02', listings: 0, deals: 6, rating: 5.0, status: 'active', flags: 0 },
];

const KPI = {
  pendingMod: 14, pendingApplicants: 4, openDisputes: 3, openComplaints: 2,
  todayPublished: 28, todaySignups: 7, weekVolume: '14.2 М ₽',
};

window.ADMIN_USER = ADMIN_USER;
window.MOD_QUEUE = MOD_QUEUE;
window.SELLER_APPLICANTS = SELLER_APPLICANTS;
window.COMPLAINTS = COMPLAINTS;
window.DISPUTES = DISPUTES;
window.ALL_USERS = ALL_USERS;
window.KPI = KPI;
