# Roadmap: Часовой маркетплейс

## Overview

Премиум-маркетплейс часов (C2C, аналог Авито в люкс-сегменте). MVP-цикл: жирная Foundation-фаза с дизайн-системой и auth-базой, дальше три параллельных модуля (Каталог, Юзер+Чат+AI, Модерация+Админ) и финальный интеграционный спринт. Подробности — в `docs/superpowers/specs/2026-05-11-watch-marketplace-mvp-design.md` и `docs/business-flows.md`. Backlog (целевая картина) — в `BACKLOG`-секции ниже.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): запланированная работа MVP.
- Decimal phases (2.1, 2.2): срочные вставки (помечаются INSERTED).

- [ ] **Phase 1: Foundation** — дизайн-система, shared-контракты, Supabase JWT auth, AppShell, docker-compose с MinIO + ai-checker stub
- [ ] **Phase 2: Listings & Catalog** — модуль `listings`, MinIO upload, фильтры, бронь 24ч, публичные `/`, `/catalog`, `/listing/[id]`, кабинет продавца `/sell/*`
- [ ] **Phase 3: Profile, Chat & AI-checker** — модули `profile`, `chat` (masking + polling), `ai_check`, фронт `/me/*`, `/ai-check`, чат UI
- [ ] **Phase 4: Moderation & Admin** — модули `moderation`, `admin`, AI-микросервис (реальная обёртка алгоритма), фронт `/admin/*`
- [ ] **Phase 5: Integration & Polish** — E2E Playwright, smoke на staging, reflexion-критика, обновление docs

## Phase Details

### Phase 1: Foundation
**Goal**: После фазы у команды из 3 девов есть общая база — дизайн-система по мокапам, auth через Supabase JWT, shared-контракты, MinIO + ai-checker в docker-compose. Каждый дев может стартовать свою фазу без блокировок.
**Depends on**: Nothing (first phase)
**Requirements**: REQ-01..REQ-09 (см. `.planning/phases/01-foundation/01-SPEC.md`)
**Success Criteria** (what must be TRUE):
  1. `docker compose up -d` поднимает все 5 сервисов (postgres, minio, ai-checker, backend, frontend), healthcheck'и зелёные.
  2. `POST /auth/sync` с валидным Supabase JWT возвращает 200 и `UserRead`; без/с просроченным/невалидным JWT → 401.
  3. `alembic upgrade head` в чистой БД создаёт `users` (10 колонок) и `brands` (15 row'ов seed).
  4. Фронт `/design-system` рендерит все UI-компоненты по дизайн-мокапам; ручная проверка совпадения пройдена.
  5. `/admin/queue` без логина → редирект; с buyer-JWT → 403; с moderator-JWT → 200 (placeholder).
**Plans**: TBD (создаются в `/gsd-plan-phase 1`)

### Phase 2: Listings & Catalog
**Goal**: Продавцы создают лоты (1 фото, presigned upload в MinIO), покупатели видят каталог с фильтрами, открывают карточку, могут забронировать на 24ч.
**Depends on**: Phase 1
**Requirements**: TBD (создаются в `/gsd-spec-phase 2`)
**Success Criteria** (what must be TRUE):
  1. Авторизованный seller через `/sell/listings/new` создаёт лот, грузит фото, отправляет на модерацию.
  2. Публичный `/catalog` с фильтрами (бренд, цена, состояние, тип механизма, уровень проверки, город) отдаёт активные лоты.
  3. Карточка `/listing/[id]` показывает фото, специфику, бэйджи доверия, кнопки «Написать» (за auth) и «Забронировать».
  4. Бронь на 24ч ставится за авторизованным пользователем, истекшая автоматически снимается.
**Plans**: TBD

### Phase 3: Profile, Chat & AI-checker
**Goal**: Покупатель регистрируется через Google, добавляет в избранное, пишет продавцу с masking-ом контактов. Публичный AI-чекер «что за часы по фото» работает.
**Depends on**: Phase 1
**Requirements**: TBD (создаются в `/gsd-spec-phase 3`)
**Success Criteria** (what must be TRUE):
  1. Google-логин через Supabase Auth работает end-to-end, `POST /auth/sync` создаёт User, `/me` доступен.
  2. Покупатель пишет продавцу первое сообщение, masking регексами скрывает телефоны/email/URL/Telegram, оригинал сохраняется в `original_body`.
  3. Polling-эндпоинт `/conversations/{id}/messages?after={id}` возвращает новые сообщения каждые 5 сек.
  4. Публичный `POST /ai/check-photo` (без auth, rate-limit 5/час/IP) возвращает `{verdict, confidence}` от ai-checker.
**Plans**: TBD

### Phase 4: Moderation & Admin
**Goal**: Модератор обрабатывает очередь лотов с AI-результатом, аппрувит/реджектит, ведёт заявки продавцов. AI-микросервис обёрнут вокруг существующего алгоритма (не заглушка).
**Depends on**: Phase 1
**Requirements**: TBD (создаются в `/gsd-spec-phase 4`)
**Success Criteria** (what must be TRUE):
  1. Модератор в `/admin/queue` видит лот с AI-результатом, принимает решение → лот переходит в active/rejected, audit_log row создан.
  2. Админ в `/admin/applications` обрабатывает заявки соискателей: создаёт User'а через Supabase Admin API, ставит role=seller.
  3. AI-микросервис вызывает реальный алгоритм проверки часов (а не stub); 2-3 эталонных фото дают ожидаемые verdict'ы.
  4. Optimistic-lock защищает от двойного approve/reject (одновременных решений двух модераторов).
**Plans**: TBD

### Phase 5: Integration & Polish
**Goal**: 3 E2E пути на Playwright, ручной smoke на staging, reflexion:critique по каждому модулю, обновление docs.
**Depends on**: Phase 2, Phase 3, Phase 4
**Requirements**: TBD (создаются в `/gsd-spec-phase 5`)
**Success Criteria** (what must be TRUE):
  1. Playwright E2E на 3 пути из `docs/business-flows.md` (Flow 1 покупатель пишет, Flow 2 продавец публикует, Flow 3 AI-чекер) зелёный в CI.
  2. Ручной smoke на staging-инстансе: каталог открывается, логин работает, лот публикуется и проходит модерацию.
  3. `reflexion:critique` проведена по фазам 1-4, findings обработаны.
  4. `docs/changelog.md`, `docs/features.md`, `docs/tech-stack.md` отражают финальное состояние MVP.
**Plans**: TBD

---

## Backlog (v0.2+)

Закреплено в spec MVP §3 (детали — там). Краткая выжимка:

- **Trust layer 2.0:** 2-аппрувер регистрация продавцов от существующих продавцов, фото-док верификация при регистрации, live-видео-сессия с продавцом при подаче лота, сверка серийных номеров по реестрам, gold-бэйдж «Подлинность подтверждена».
- **Media:** галерея (5+ фото и 2+ видео на лот) вместо одной фотки.
- **Communications:** realtime-чат через WebSocket вместо polling, push/email-уведомления продавцу о решениях модератора.
- **Mobile:** mobile-вёрстка (есть в дизайн-мокапах, но в MVP не делаем).
- **Disputes / reports:** UI споров и жалоб в админке (на MVP — Telegram-канал/email).
- **Social proof:** отзывы на продавца, рейтинг, число сделок, премиум-метка как реальный признак.
- **Safe deal:** инструкции и шаблоны «безопасной сделки» (вариант C — платформа нейтральна, без эскроу) — целевая картина.
- **Operations:** Redis вместо in-memory rate-limit, отдельный health/readiness/liveness, бэкап БД, email-провайдер (SES/SMTP).
- **Migration:** Supabase Auth → собственный OAuth flow (authlib), при необходимости полный self-host.
