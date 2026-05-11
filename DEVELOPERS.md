# Developers

Распределение модулей между разработчиками. **Единственное назначение** этого файла — кто за что отвечает.

Никаких pre-commit hooks, CODEOWNERS или формального enforcement. Знаешь свой модуль — пишешь в нём. Нужен чужой — GitHub-issue с assignee на owner'а.

> Источник распределения: `docs/superpowers/specs/2026-05-11-watch-marketplace-mvp-design.md` §4.

---

## Команда

| # | Имя | GitHub | Роль | Бэк-модули | Фронт-зоны |
|---|---|---|---|---|---|
| 1 | TBD | @TBD | **Каталог-доменник** | `listings`, `core/storage` (S3-клиент, presigned URLs) | публика (`/`, `/catalog`, `/listing/[id]`), `/sell/*` (кабинет продавца) |
| 2 | TBD | @TBD | **Юзер и коммуникации** | `profile` (Google OAuth sync, `/auth/sync`, валидация Supabase JWT в `core/auth`), `chat` (masking, polling), `ai_check` (HTTP-клиент) | `/me/*`, `/ai-check`, чат UI, Supabase-Google-login виджет |
| 3 | TBD | @TBD | **Модерация и AI** | `moderation` (очередь, заявки, audit_log), `admin` (агрегаты дашборда, бан, инвайты), **AI-микросервис** (отдельный контейнер, обёртка существующего алгоритма) | `/admin/*` (5 экранов: queue, applications, users, dashboard, log) |

Имена и GitHub-handle заполнить перед стартом Foundation-фазы.

---

## Общая зона

Меняется кем угодно. Защита = качество init-документации (контракты, cross-module карта в `architecture.md`). Если случайно поломал — поправим вместе в следующей итерации.

- `backend/app/shared/` — общие Pydantic-схемы и enum'ы (`UserRead`, `Role`, `ListingRead`, `ListingStatus`, `ListingBadge`, `ConversationRead`, `MessageRead`)
- `backend/app/core/` — config, db (SQLAlchemy), `storage` (boto3 → MinIO), `auth.jwt_verifier` (PyJWT + JWKS), `get_current_user`, `require_role`
- `frontend/components/ui/` — базовые UI-компоненты по дизайн-системе (Button, Input, Card, Badge, EmptyState, Skeleton, Pill, WatchTile)
- `frontend/components/layout/` — AppShell (включая защищённые layouts `/me/*`, `/sell/*`, `/admin/*`)
- `frontend/lib/` — клиент API (axios/fetch обёртка, типы из shared), Supabase JS SDK обёртка (только для Google-логина)
- `tailwind.config.ts`, `frontend/app/globals.css` — design tokens (палитра `#FAFAF9` / `#C49A3A` / `#0F172A`, шрифты Cormorant Garamond + Inter + JetBrains Mono)
- `docker-compose*.yml`, `.github/workflows/` — инфраструктура

---

## Foundation-фаза (что делается совместно)

До того, как каждый разъедется по своему модулю, команда вместе делает Foundation (см. `.planning/ROADMAP.md` Phase 1):

1. **Dev2** — `core/auth/jwt_verifier.py` (Supabase JWT + JWKS), `get_current_user`, `require_role`, модель `User` с `supabase_uid`, эндпоинт `/auth/sync`, Supabase-Google виджет на фронте.
2. **Dev1** — `core/storage` (boto3-клиент на MinIO endpoint), модель `Listing` (skeleton), shared-контракты в `shared/schemas.py`, design-tokens в `tailwind.config.ts`.
3. **Dev3** — AI-микросервис как отдельный FastAPI-контейнер с заглушкой `POST /check` → `{verdict: "ok", confidence: 0.95}`, расширение `docker-compose.yml` (MinIO + ai-checker), seed брендов в Alembic-миграции.

После того как все три части в Foundation-PR слиты — каждый берёт свою фазу из ROADMAP и работает автономно.
