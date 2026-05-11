# Roadmap — v0.1 «Жирный MVP»

> Список фаз текущего milestone. Каждая фаза — отдельная папка в `.planning/phases/`. Управляется через GSD.
>
> Источник архитектурных решений: `docs/superpowers/specs/2026-05-11-watch-marketplace-mvp-design.md`.

## Milestone v0.1 — Жирный MVP

**Цель:** запустить пилот для проверки гипотезы «будет ли трафик» — двусторонний премиум-маркетплейс часов (покупатель + продавец + чат + модерация) **плюс** публичный AI-чекер часов по фото как фронт-дверь.

**Срок:** TBD (определим после plan-фазы Foundation; ориентир — 6-8 недель командой из 3 fullstack-разработчиков).

### Фазы

| # | Фаза | Описание | Owner | Статус |
|---|---|---|---|---|
| 1 | `2026-05-11-foundation` | Дизайн-система (палитра, шрифты, UI-компоненты), shared-контракты, auth-база (Supabase JWT валидация + User), AppShell, MinIO + ai-checker заглушка в docker-compose | all | ⏳ planned |
| 2 | `<date>-listings-catalog` | Модуль `listings`: CRUD лотов, MinIO presigned upload, фильтры, бронь на 24ч, публичный каталог `/`, `/catalog`, `/listing/[id]`, кабинет продавца `/sell/*` | Dev1 | ⏳ |
| 3 | `<date>-profile-chat-ai` | Модули `profile` (Google OAuth sync, `/me/*`, избранное), `chat` (диалоги, masking, polling), `ai_check` (HTTP-клиент), фронт `/me/*`, `/ai-check`, чат UI | Dev2 | ⏳ |
| 4 | `<date>-moderation-admin` | Модули `moderation` (очередь лотов, заявки, audit_log), `admin` (агрегаты), AI-микросервис (реальная обёртка алгоритма), фронт `/admin/*` (5 экранов) | Dev3 | ⏳ |
| 5 | `<date>-integration` | Интеграционный день: E2E Playwright (3 пути), reflexion:critique по каждому модулю, smoke на staging | all | ⏳ |

**Зависимости:**
- Phase 1 (Foundation) — блокер для 2/3/4. Делается всеми тремя вместе.
- Phases 2/3/4 — параллельные после Foundation, минимум кросс-блокировок (см. owner/readers в `playbooks/04-contracts.md`).
- Phase 5 — после 2/3/4.

### Критерии успеха milestone

- [ ] Все фазы выше в статусе `✅ shipped`
- [ ] Полный пользовательский путь из `docs/business-flows.md` проходим в staging-окружении
- [ ] AI-чекер реально обёрнут вокруг существующего алгоритма (не заглушка)
- [ ] CI зелёный (lint + typecheck + backend integration + frontend unit + E2E)
- [ ] `reflexion:critique` проведена для каждой крупной фазы, findings обработаны
- [ ] `docs/changelog.md`, `docs/features.md`, `docs/tech-stack.md` обновлены
- [ ] Reflexion-аудит milestone'а в целом (опционально)

---

## Backlog (будущие milestone v0.2+)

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
