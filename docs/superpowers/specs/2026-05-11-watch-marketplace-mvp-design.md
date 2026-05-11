# Премиум-маркетплейс часов — MVP

**Дата:** 2026-05-11
**Тип:** design spec (brainstorming output)
**Статус:** на ревью у пользователя
**Команда:** 3 fullstack-разработчика, объёмы поровну
**Дизайн-ассеты:** `/tmp/cloac-design/` (desktop + admin JSX-мокапы, 3319 строк, версия 0.4 от 8 мая 2026)

---

## 1. Видение продукта

C2C-маркетплейс премиальных часов на российском рынке — аналог Авито, но премиум-сегмент. Платформа выступает **слоем доверия и верификации**, а не эскроу: предоставляет каталог, чат с маскингом контактов, AI-проверку и человеческую модерацию. Деньги через платформу не идут — покупатель и продавец договариваются о сделке самостоятельно (личная встреча, нотариус, сторонний гарант).

В перспективе — две вебки на общей БД (продукт + админка), но в MVP это **один Next.js с двумя зонами** (`/` публичная + `/admin/*` за auth-guard).

## 2. Гипотеза MVP

Жирный двусторонний срез (`C+D` по нашим вариантам):

1. **Покупатель** видит каталог, может посмотреть карточку лота без авторизации.
2. **Действие** (написать продавцу / в избранное / забронировать) требует Google-логина.
3. **Продавец** проходит whitelist-онбординг (заявка → ручной accept админа → инвайт), создаёт лот, лот идёт через AI-проверку + одного модератора, публикуется.
4. **Фронт-дверь:** публичный AI-чекер «что за часы по фото» (без авторизации) — превращает любой инбаунд в трафик и потенциального покупателя/продавца.

Метрика успеха: **завязавшиеся диалоги «по делу»** — число первых сообщений от покупателя продавцу. Plus число регистраций.

## 3. Решения по объёму (что в MVP / что в backlog)

### MVP

| # | Подсистема | Решение |
|---|---|---|
| 1 | Каталог + фильтры + карточка лота | По дизайну (1 фото на лот в MVP) |
| 2 | Чат продавец↔покупатель + masking регексами | Polling 5 сек, в MVP без WebSocket |
| 3 | Хранилище медиа | MinIO в Docker (1 фото на лот) |
| 4 | Регистрация покупателя | Google OAuth через Supabase Auth |
| 5 | Регистрация продавца | Whitelist: соискатель оставляет заявку → админ вручную инвайтит |
| 6 | AI-проверка лота | Автоматический прогон при подаче, бэйдж `Проверено AI`, отдельный микросервис |
| 7 | Модерация лота | Один модератор approve/reject, бэйдж `Проверено вручную` |
| 8 | Админка | Дашборд, Очередь лотов, Заявки продавцов, Пользователи, Журнал |
| 9 | Безопасная сделка | Заглушка («скоро» + inline-инструкции из дизайна) |
| 10 | Профиль + избранное + бронь на 24ч | Полный кабинет покупателя |
| 11 | Публичный AI-чекер «что за часы по фото» | Без авторизации, rate-limit 5/час/IP |

### Backlog (целевая картина)

- 2-аппрувер регистрация продавцов от существующих продавцов + фото-док верификация.
- Live видео-сессия с продавцом при подаче лота.
- Сверка серийных номеров по реестрам.
- Gold-бэйдж `Подлинность подтверждена`.
- Споры (между покупателем и продавцом) — нет платежей → нечего спорить. Когда появятся — UI.
- Жалобы — на MVP через Telegram-канал/email, потом UI.
- Галерея фото (5+) и видео (2+) на лот.
- Realtime-чат через WebSocket.
- Отзывы на продавца + рейтинг + число сделок.
- «Безопасная сделка» как инструкции + masking в чате (вариант C из обсуждения) — это **целевая картина**, не вводим в MVP, но дизайн уже её отражает.
- Email-уведомления (MVP — только in-app).

## 4. Архитектура

### Топология контейнеров

```
docker-compose.yml
├── postgres            local Postgres (БД, alembic-миграции)
├── minio               S3-совместимый storage для медиа
├── api                 FastAPI — основной бэк
├── ai-checker          FastAPI — обёртка существующего Python-алгоритма проверки часов
└── web                 Next.js 15 — public + admin зоны

External:
└── Supabase Auth       Google OAuth, выдаёт JWT (бесплатный план)
```

Никакой Supabase-инфры локально. Supabase используется **только** как Auth-issuer, чтобы не писать OAuth-flow руками.

### Изоляция от внешних зависимостей (для будущей миграции)

| Сегодня | Future | Меняется |
|---|---|---|
| Supabase Auth JWT | свой OAuth + свой JWT | модуль `core.auth.jwt_verifier`, одна функция |
| MinIO (local Docker) | прод-S3 (выбор провайдера — решение deploy-фазы) | `.env` (endpoint + creds) |
| local Postgres | managed Postgres / другой self-hosted | `.env` (DATABASE_URL) |

Никакого `supabase-py`, никакого `minio-py`. Стандартный `psycopg`/`SQLAlchemy`, `boto3`, `PyJWT` с JWKS.

### Бэкенд-модули (`backend/app/`)

| Модуль | Что внутри | Публикует в `shared/` |
|---|---|---|
| `core` | config, db, S3-клиент (boto3 → MinIO), `auth.jwt_verifier`, `get_current_user`, `require_role` | — |
| `profile` | модель `User` с `supabase_uid`, `/auth/sync`, `/me`, профиль, избранное | `UserRead`, `Role` |
| `listings` | модель `Listing`, CRUD, фильтры, бронь 24ч, presigned URL для аплоада | `ListingRead`, `ListingStatus`, `ListingBadge` |
| `moderation` | очередь лотов, заявки продавцов, действия модератора, audit_log | `ModerationDecision` |
| `chat` | `Conversation`, `Message`, masking (regex), polling-эндпоинт | `ConversationRead`, `MessageRead` |
| `ai_check` | HTTP-клиент к ai-checker, `/ai/check-photo` (публичный) | — |
| `admin` | тонкие роуты `/admin/*`, агрегаты дашборда, бан, инвайты | — |

### Фронт-зоны (`frontend/`)

| Зона | Маршруты | Доступ |
|---|---|---|
| Публика | `/`, `/catalog`, `/listing/[id]`, `/ai-check` | все |
| Авторизованный покупатель | `/me`, `/me/favorites`, `/me/bookings`, `/me/messages` | `role >= buyer` |
| Кабинет продавца | `/sell`, `/sell/listings`, `/sell/listings/new` | `role >= seller` |
| Админка | `/admin/queue`, `/admin/applications`, `/admin/users`, `/admin/dashboard`, `/admin/log` | `role >= moderator` |

Фронт использует `@supabase/supabase-js` только для одной операции — Google-логин и получение JWT. Все остальные запросы идут к FastAPI с этим JWT в `Authorization: Bearer`. Прямых запросов из фронта к Postgres/MinIO нет.

### Распределение между девами

| Dev | Бэк-модули | Фронт-зоны |
|---|---|---|
| **Dev1 — Каталог** | `listings`, `core/storage` | публика, `/sell/*` |
| **Dev2 — Юзер и коммуникации** | `profile`, `chat`, `ai_check`, `core/auth` | `/me/*`, `/ai-check`, чат UI, Supabase-Google виджет |
| **Dev3 — Модерация и AI** | `moderation`, `admin`, **AI-микросервис** | `/admin/*` |

### Foundation-фаза (общая зона, делается совместно)

1. `./scripts/init-project.sh fastapi` — распаковка `reference/` (postgres-контейнер остаётся, MinIO добавляется).
2. Supabase-проект создан, ключи в `.env.example`: `SUPABASE_JWT_JWKS_URL`, `SUPABASE_PROJECT_REF`.
3. Дизайн-система через `frontend-design` плагин, точно по архиву мокапов: палитра `#FAFAF9`/`#C49A3A`/`#0F172A`, шрифты Cormorant Garamond + Inter + JetBrains Mono, компоненты Button/Input/Card/Badge/EmptyState/Skeleton/Pill.
4. Shared-контракты в `backend/app/shared/schemas.py`: `UserRead`, `Role`, `ListingRead`, `ListingStatus`, `ListingBadge`, `ConversationRead`, `MessageRead`.
5. Auth-base: `core/auth/jwt_verifier.py` (PyJWT + JWKS-кэш), `get_current_user`, `require_role`, модель `User` с `supabase_uid`, эндпоинт `/auth/sync`.
6. AppShell + защищённые layouts (`/me/*`, `/sell/*`, `/admin/*`).
7. AI-микросервис: пустой FastAPI с одним эндпоинтом `POST /check` → заглушка `{verdict: "ok", confidence: 0.95}`. Реальный алгоритм Dev3 подключает позже.

После Foundation команда расходится по модулям автономно (CLAUDE.md §2).

## 5. Доменная модель

Таблицы в `public` schema локального Postgres, миграции через Alembic.

- `users` — `id`, `supabase_uid` (UNIQUE), `email`, `name`, `avatar_url`, `role` ENUM, `seller_since`, `banned_at`, `banned_reason`, `created_at`.
- `seller_applications` — заявки от соискателей (whitelist флоу).
- `brands` — справочник (~15 премиум-брендов seed).
- `listings` — лот, поля `seller_id`, `brand_id`, `model`, `ref_number`, `year`, `condition` ENUM, `city`, `price_rub` (копейки), `description`, `movement` ENUM, `diameter_mm`, `material`, `photo_path` (MinIO key), `status` ENUM, `ai_check_id` FK, `manual_approved_at`, `manual_approved_by`, `rejected_reason`, `reserved_by`, `reserved_until`, `views_count`, `favorites_count`, `published_at`. Индексы по (status, published_at DESC), brand_id, seller_id, reserved_until (partial).
- `favorites` — m2m (user_id, listing_id).
- `conversations` — `id`, `listing_id`, `buyer_id`, `seller_id`, `last_message_at`, `buyer_unread`, `seller_unread`. UNIQUE (listing_id, buyer_id).
- `messages` — `id`, `conversation_id`, `from_user_id`, `body` (с маскингом), `original_body` (виден только admin/moderator), `had_masking`, `created_at`.
- `ai_checks` — `id`, `photo_path`, `verdict` ENUM, `confidence` NUMERIC(4,3), `raw_response` JSONB, `user_id` (nullable), `listing_id` (nullable). Логирует и публичный, и при-публикации вызовы.
- `audit_log` — единый журнал админских действий: `actor_id`, `action`, `target_type`, `target_id`, `payload` JSONB.

**Решения:**
- 1 photo на лот (поле `photo_path`). Галерея — отдельная таблица в backlog.
- Masking — храним оригинал в `original_body` для расследований. Виден только модератору/админу через специальный эндпоинт.
- Бренды — отдельная таблица (фильтр, агрегации, страницы брендов в будущем).
- Roles — иерархия `admin > moderator > seller > buyer` через одно поле + декоратор `require_role(min_role)`.
- Бронь — поля на `listings`, APScheduler чистит истёкшие каждые 5 мин. Отдельная таблица `bookings` — backlog.

## 6. Data flow по 3 ключевым сценариям

### 6.1 Продавец публикует лот

```
Seller fills form → POST /listings (create draft + presigned upload URL)
  → PUT photo to MinIO presigned URL
  → POST /listings/{id}/submit → status: draft → pending_moderation
  → BackgroundTask: ai_check module
    → скачивает фото из MinIO
    → POST → ai-checker:8000/check
    → создаёт row в ai_checks
    → если verdict=rejected → listing.status=rejected, audit_log
    → если ok/suspicious → ждёт модератора
  → Moderator clicks Approve/Reject in /admin/queue
    → POST /admin/listings/{id}/decision
    → approve: status=active, manual_approved_at, published_at, audit_log
    → reject: status=rejected, rejected_reason, audit_log
  → In-app notification продавцу
```

### 6.2 Покупатель пишет продавцу впервые

```
Anon visits /listing/[id] → clicks 'Написать продавцу'
  → Frontend нет JWT → модалка 'Войти через Google'
  → Supabase JS SDK redirect to Google OAuth → back with JWT
  → POST /auth/sync с JWT → создаётся/находится user
  → POST /conversations с {listing_id, first_message}
    → валидация (lot active, buyer != seller)
    → upsert conversation (UNIQUE listing_id + buyer_id)
    → masking первого сообщения через регексы (телефоны, email, URLs, t.me/, @username)
    → сохраняется (body=masked, original_body=original, had_masking)
    → seller_unread++
  → Frontend redirects to /me/messages?conv={id}
  → Polling каждые 5 сек: GET /conversations/{id}/messages?after={last_id}
```

### 6.3 Публичный AI-чекер

```
Anon на /ai-check → upload фото
  → POST /ai/check-photo (без auth!)
    → rate-limit по IP (5/час)
    → upload в MinIO bucket 'public-ai-checks' (TTL 24ч, cron-удаление)
    → POST → ai-checker:8000/check
    → row в ai_checks (user_id=null, listing_id=null)
    → return {verdict, confidence, brand_guess?, model_guess?}
  → Frontend показывает результат + CTA 'Похожие лоты' → /catalog?brand={brand_guess}
```

## 7. Error handling, edge cases

### Унифицированный формат ошибок

`ErrorResponse {code, message, details}`. Коды: `auth.unauthorized`, `auth.forbidden`, `auth.banned`, `validation.invalid`, `not_found`, `listing.not_active`, `listing.own_lot`, `listing.already_reserved`, `rate_limit.exceeded`, `ai_check.unavailable`, `storage.upload_failed`, `internal`.

### Критические edge cases

- **AI лежит/таймаут** → `verdict='error'`, лот висит в `pending_moderation`, кнопка retry в админке.
- **Бронь самому себе** → 409 запрещено.
- **Редактирование опубликованного лота** → status возвращается в `pending_moderation`, бэйджи сбрасываются (anti bait-and-switch).
- **Конкурентные approve/reject двух модераторов** → optimistic lock через `updated_at`, кто опоздал → 409 `concurrency.stale`.
- **Удалённый/забаненный user в открытом диалоге** → история читается, writes блокируются.
- **Orphan-фото** (draft >24ч без submit) → cron-задача чистит row + объект в MinIO.
- **Anti-evasion masking** — словарь цифр словами («восемь девять пять...») в регексе. Идеала нет — жалоба → модерация.

### Security

1. JWT валидация через JWKS-кэш TTL 1 час (`iss`, `aud`, `exp`).
2. CORS — strict whitelist (`https://<domain>`, `http://localhost:3000`).
3. JWT в `Authorization: Bearer` (не cookie) → CSRF не применим.
4. SQLAlchemy parametrized, никогда f-string в SQL.
5. Upload — magic-bytes-проверка через `python-magic`, не доверять `Content-Type`.
6. Presigned URL TTL 5 минут, привязка к user_id через metadata.
7. PII в логах никогда: ни email, ни phone, ни body. JWT в логе — только `sub`.
8. Rate-limit: `/auth/sync` (10/min/ip), `/ai/check-photo` (5/hour/ip), первое сообщение в `/conversations` POST (3/min/user).
9. `require_role` декораторы + двойная проверка (роут + бизнес-операция).
10. `original_body` только через `/admin/conversations/{id}/audit`, никогда в обычном API.

## 8. Стратегия тестирования

### Backend

- **Test DB** — отдельный `postgres:16` контейнер в `docker-compose.test.yml`. Alembic upgrade на каждый запуск.
- **Стек** — pytest + httpx.AsyncClient + factory-boy.
- **Минимум на endpoint** — create → get → verify + happy path + одна failure.
- **Mocks** — AI-сервис через `httpx.MockTransport` (3 ответа: ok/suspicious/error). MinIO реальный в test-compose. JWT через подменённый JWKS (тестовый keypair).
- **Не тестируем** — UI-only компоненты, тривиальные геттеры, валидация Pydantic.

### AI-микросервис

Один integration-тест с реальным алгоритмом на 2-3 эталонных фото. Если недетерминированный — golden tests с tolerance.

### Frontend

- **Vitest** — masking-regex, formatters, hooks.
- **Playwright E2E** — 3 пути:
  1. Анон → каталог → лот → /ai-check (без auth работает).
  2. Login → write message → masking видится.
  3. Seller submit → pending → moderator approve → active.
- **Не пишем** snapshot-тесты компонентов.

### CI

GitHub Actions: `lint → typecheck → backend tests → frontend unit → e2e` на каждый PR. Auto-merge через `gh pr merge --auto --squash` (CLAUDE.md §9).

### Reflexion

После каждой крупной фичи — `reflexion:critique` обязательно (CLAUDE.md §4a).

## 9. Что НЕ делаем в MVP (явный список — критично)

- Сделки/платежи/escrow.
- Live-видео-сессия с продавцом, сверка серийников по реестрам, gold-бэйдж.
- 2-аппрувер регистрация продавцов от существующих.
- Споры, жалобы (UI), отзывы/рейтинг, премиум-метка продавца как реальный признак.
- Галерея фото и видео.
- Realtime через WebSocket (polling вместо).
- Email-уведомления (только in-app).
- Mobile-вёрстка (только desktop + admin).
- Внешние реестры серийных номеров.

## 10. Открытые вопросы (закрыть до plan-phase)

- **Хостинг prod:** где разворачиваем? (VPS / Yandex Cloud / Railway). Это решение для deploy-фазы, не блокер дизайна.
- **Real AI algorithm:** где живёт текущий код Telegram-бота? Кто из Dev3 имеет к нему доступ? До Foundation должен ответить заказчик.
- **Seed данных:** клиент даст 5-10 «золотых» лотов с фото, чтобы при запуске каталог был непустой? Если нет — Dev1 делает фейковые на основе мокапов.

---

## Следующие шаги

1. Получить твоё одобрение на этот spec.
2. После одобрения — запустить full project init (CLAUDE.md §1):
   - `./scripts/init-project.sh fastapi`,
   - создать Supabase-проект через MCP, выдать ключи,
   - `gsd-new-project` с автозаполнением на основе этого spec,
   - создать `.planning/PROJECT.md`, `ROADMAP.md`, `BACKLOG.md`, `DEVELOPERS.md` (3 дева),
   - `gsd-spec-phase` для Foundation-фазы.
