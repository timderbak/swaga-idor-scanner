# Phase 1: Foundation — Specification

**Created:** 2026-05-11
**Ambiguity score:** 0.12 (gate: ≤ 0.20)
**Requirements:** 9 locked
**Source of truth:** `docs/superpowers/specs/2026-05-11-watch-marketplace-mvp-design.md`

## Goal

После этой фазы команда из 3 девов имеет общую кодовую базу, в которой: (а) фронт собирается с дизайн-системой по мокапам из `design-mockups/`, (б) бэк аутентифицирует пользователя через Supabase JWT и возвращает `User` из локальной БД, (в) `docker compose up` поднимает 5 контейнеров (postgres, minio, ai-checker, backend, frontend) и они здоровы, (г) shared-контракты зафиксированы в `backend/app/shared/`. После этого каждый из 3 девов может автономно стартовать свою фазу из ROADMAP без блокировок.

## Background

**Что есть сейчас:**
- Распакованы `backend/` и `frontend/` из шаблона `reference/` через `./scripts/init-project.sh fastapi`.
- В `backend/app/profile/` уже есть скелет: модель `User` с email+password+bcrypt, эндпоинты `/auth/register`, `/auth/login`, `/me`. Использует свой JWT с локальным секретом. **Это надо переписать** — мы заменяем свой OAuth на Supabase-Google и валидируем supabase-JWT.
- В `frontend/` есть AppShell-заготовка, login-страница (под старый бэк) и базовые компоненты.
- `docker-compose.yml` уже расширен: добавлены `minio`, `minio-init` (создаёт бакеты `listings`, `public-ai-checks`, `avatars`), `ai-checker` (skeleton-сервис со stub `POST /check`).
- `ai-checker/` создан как минимальный FastAPI-сервис (Dockerfile, `app/main.py` со stub).
- `.env.example` обновлён под Supabase JWKS, MinIO, ai-checker.
- `design-mockups/` содержит JSX-источник (Cormorant + Inter + JetBrains Mono, палитра `#FAFAF9` / `#C49A3A` / `#0F172A`, компоненты Button/Input/Card/Badge/Pill/WatchTile/Stat/EmptyState).

**Что нужно ДОделать:**
- Заменить локальный JWT-auth в `backend/app/profile/` на валидацию Supabase JWT через JWKS, перенести модель `User` под новую схему (с `supabase_uid`).
- Перенести палитру/шрифты/компоненты из `design-mockups/` в `frontend/components/ui/` + `tailwind.config.ts`.
- Зафиксировать shared-схемы (`UserRead`, `Role`, `ListingRead`, `ListingStatus`, `ListingBadge`, `ConversationRead`, `MessageRead`) в `backend/app/shared/schemas.py`.
- Создать Supabase-проект (через MCP), выдать ключи, заполнить `.env`.
- Alembic-миграция: новая таблица `users` под `supabase_uid`-модель, seed-таблица `brands` с ~15 премиум-брендами.

## Requirements

1. **Supabase project provisioned**: проект-issuer Google OAuth создан, ключи в `.env`.
   - Current: `.env.example` имеет пустые `SUPABASE_PROJECT_REF`, `SUPABASE_JWKS_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Проекта нет.
   - Target: Supabase-проект `watch-marketplace-dev` создан, Google OAuth включён в Auth → Providers, `redirect_url` указывает на `http://localhost:3000/auth/callback`. Локальный `.env` содержит все 4 ключа.
   - Acceptance: `curl ${SUPABASE_JWKS_URL}` возвращает валидный JWKS-документ с непустым массивом `keys`.

2. **Auth-base: Supabase JWT validation in FastAPI**: бэк валидирует JWT и возвращает `get_current_user`.
   - Current: `backend/app/profile/auth.py` использует локальный JWT с `JWT_SECRET`, выдаёт токены сам.
   - Target: модуль `backend/app/core/auth/jwt_verifier.py` тянет JWKS с `SUPABASE_JWKS_URL` (TTL-кэш 1 час), валидирует `iss`/`aud`/`exp`/`sub`. Зависимость `get_current_user` возвращает наш `User` (создаёт row если нет — по `supabase_uid`). Декоратор `require_role(min_role)` с иерархией `admin > moderator > seller > buyer`.
   - Acceptance: integration-тест: с валидным supabase-JWT эндпоинт `GET /me` возвращает 200 + User; без JWT — 401 `auth.unauthorized`; с просроченным — 401 `auth.unauthorized`; с подделанной подписью — 401.

3. **User model with supabase_uid**: модель в БД и Alembic-миграция.
   - Current: `backend/app/profile/models.py` имеет `User` со старой схемой (`email`, `hashed_password`, `created_at`). Никаких `supabase_uid`, `role`-enum, `banned_at`.
   - Target: модель `User` с полями `id` (UUID PK), `supabase_uid` (TEXT UNIQUE), `email`, `name`, `avatar_url`, `role` (ENUM `buyer/seller/moderator/admin`, default `buyer`), `seller_since`, `banned_at`, `banned_reason`, `created_at`. Старый `hashed_password` удалён. Alembic-миграция `0001_initial.py` создаёт таблицу и индексы (`supabase_uid` unique, `role`).
   - Acceptance: `alembic upgrade head` отрабатывает в чистой БД без ошибок; `SELECT column_name FROM information_schema.columns WHERE table_name='users'` возвращает 10 ожидаемых колонок.

4. **`/auth/sync` endpoint**: фронт после Supabase-логина зовёт бэк, бэк создаёт/находит User.
   - Current: эндпоинта нет.
   - Target: `POST /auth/sync` принимает `Authorization: Bearer <supabase-jwt>`, валидирует JWT, извлекает `sub` (supabase_uid), `email`, `user_metadata.name`/`avatar_url`. Если row в `users` с этим `supabase_uid` нет — создаёт (idempotent upsert). Возвращает `UserRead`.
   - Acceptance: integration-тест: первый вызов с новым JWT создаёт row, возвращает `UserRead`; второй вызов с тем же JWT не создаёт дубль, возвращает того же User'а; race-condition на 2 одновременных вызова разрешается через UNIQUE constraint без 500.

5. **Shared contracts**: Pydantic-схемы и enum'ы в `backend/app/shared/`.
   - Current: `backend/app/shared/` пустой или содержит примерные шаблоны.
   - Target: `backend/app/shared/schemas.py` экспортирует `UserRead`, `ConversationRead`, `MessageRead`, `ListingRead`, `ErrorResponse`, `PaginatedResponse`. `backend/app/shared/enums.py` экспортирует `Role`, `ListingStatus` (`draft/pending_moderation/active/rejected/archived/sold`), `ListingBadge` (`ai/manual`), `Condition`, `Movement`, `MessageVerdict`. Импортируются по `from app.shared.schemas import UserRead`.
   - Acceptance: `python -c "from app.shared.schemas import UserRead, ListingRead, ConversationRead; from app.shared.enums import Role, ListingStatus"` отрабатывает без ImportError; `ruff` и `mypy` чисто проходят на этих файлах.

6. **Brands seed**: справочник брендов в БД.
   - Current: таблицы `brands` нет.
   - Target: Alembic-миграция создаёт таблицу `brands(id UUID PK, name TEXT UNIQUE, slug TEXT UNIQUE, sort_order INT)`. В той же миграции seed: Rolex, Patek Philippe, Audemars Piguet, Tudor, IWC, Breitling, Cartier, Omega, Grand Seiko, Longines, Tag Heuer, Zenith, Hublot, A. Lange & Söhne, Vacheron Constantin (15 брендов, имена и slug'и). `sort_order` 10/20/30...
   - Acceptance: `SELECT COUNT(*) FROM brands` после миграции = 15; `SELECT slug FROM brands WHERE name='Patek Philippe'` = `patek-philippe`.

7. **Design system in frontend**: палитра, шрифты, базовые UI-компоненты по мокапам.
   - Current: `tailwind.config.ts` есть из reference, но без наших дизайн-токенов. Компонентов из мокапов в `frontend/components/ui/` нет.
   - Target: `tailwind.config.ts` содержит токены `bg: #FAFAF9`, `text: #0F172A`, `muted: #57534E`, `border: #E7E5E4`, `gold: #C49A3A`, шрифты `serif: Cormorant Garamond`, `sans: Inter`, `mono: JetBrains Mono`. `frontend/app/globals.css` подключает шрифты с Google Fonts. Компоненты в `frontend/components/ui/`: `Button` (`btn-primary`, `btn-ghost`), `Input`, `Card`, `Badge` (kinds: `gold`, `manual`, `ai`), `Pill`, `EmptyState`, `Skeleton`, `WatchTile`, `Stat`. Имена и API совпадают с `design-mockups/src/shared.jsx`.
   - Acceptance: storybook/playground страница `/design-system` (dev-only) рендерит каждый компонент во всех состояниях; визуальная проверка соответствия мокапу по toggle между двумя окнами проходит у Dev1.

8. **AppShell with protected layouts**: frontend layout для всех 4 зон.
   - Current: есть `frontend/components/layout/AppShell.tsx` из reference, но без auth-guard и не подогнан под наши зоны.
   - Target: `AppShell` оборачивает все страницы. Layouts: `frontend/app/(public)/layout.tsx` (без auth), `frontend/app/(buyer)/layout.tsx` (redirect на login если нет JWT), `frontend/app/(seller)/layout.tsx` (require `role >= seller`), `frontend/app/(admin)/layout.tsx` (require `role >= moderator`, через `/api/me` проверка). Header: лого «Часовой маркетплейс» + nav `Каталог | AI-чекер | <user>` или `Войти`.
   - Acceptance: вручную: открыть `/admin/queue` без логина → редирект на `/`; открыть с buyer-JWT → 403 страница; открыть с moderator-JWT → 200.

9. **`docker compose up` brings up all 5 services healthy**: end-to-end smoke.
   - Current: docker-compose.yml расширен, но не запускался end-to-end.
   - Target: `cp .env.example .env && <заполнить Supabase keys> && docker compose up -d` стартует postgres, minio, minio-init, ai-checker, backend, frontend. Все healthcheck'и зелёные через 60 сек. Backend выполняет `alembic upgrade head` на старте автоматически (или через init-task).
   - Acceptance: `docker compose ps` показывает 5 контейнеров `Up (healthy)` или `Up` (для frontend/ai-checker без healthcheck). `curl http://localhost:8000/health` → 200. `curl http://localhost:8001/health` → 200 `{"status":"ok","stub":true}`. `curl http://localhost:9000/minio/health/live` → 200. `curl http://localhost:3000` → HTML с заголовком «Часовой маркетплейс».

## Boundaries

**In scope:**
- Supabase-проект как Google OAuth issuer + JWKS-валидация в FastAPI.
- Модель `User` с `supabase_uid`, `role` enum, `/auth/sync`.
- Shared Pydantic-схемы и enum'ы (см. requirement 5).
- Alembic-миграция: `users`, `brands` (seed 15 брендов).
- Design tokens + базовые UI-компоненты в `frontend/components/ui/`.
- AppShell + protected layouts для 4 зон.
- `ai-checker` skeleton (уже создан, в Foundation — подтвердить что запускается и `/check` возвращает stub).
- docker-compose с 5 сервисами + healthcheck'и.
- `.env.example` финализирован, README обновлён с инструкцией по старту.

**Out of scope:**
- Любые модели кроме `User` и `brands`. — Listings, conversations, messages, ai_checks, audit_log создаются в фазах 2/3/4.
- Любые эндпоинты кроме `/auth/sync`, `/me`, `/health`. — Бизнес-API создаётся в фазах 2/3/4.
- UI любых страниц кроме `/`, `/login` (Google-кнопка), `/me` (stub), `/design-system`. — Реальные экраны в фазах 2/3/4.
- Реальный AI-алгоритм. — Stub возвращает фиксированное `{"verdict":"ok","confidence":0.95}`. Реальная обёртка — Phase 4.
- Прод-деплой. — Только локальный docker-compose.
- Email-уведомления, реальный SMTP. — Backlog.
- Mobile-вёрстка. — Не в MVP.
- CI/CD пайплайн. — Минимальный workflow в `.github/workflows/` из reference, расширим в integration-фазе.

## Constraints

- **Никаких внешних BaaS-клиентов в коде**: только `psycopg`/`SQLAlchemy` (БД), `boto3` (MinIO), `PyJWT + httpx` (JWKS). Никакого `supabase-py`, `minio-py`. Это сохраняет будущую миграцию дешёвой (см. `docs/superpowers/specs/2026-05-11-watch-marketplace-mvp-design.md` §4).
- **Все тесты — в Docker** (CLAUDE.md §3). Для бэк-тестов поднимается отдельный `docker-compose.test.yml` с тестовой Postgres. JWKS в тестах подменяется на тестовый keypair.
- **Roles — иерархия в одном enum**, не bool-флаги. Иерархия: `admin > moderator > seller > buyer`.
- **Old `JWT_SECRET` и bcrypt-логика удаляются**, не оставляются «на всякий случай». backwards-compat шимы запрещены (CLAUDE.md).
- **Python 3.12+ строго**, типизация через `from __future__ import annotations` где надо, новый синтаксис юнионов `X | Y`.
- **Docker-compose healthcheck'и обязательны** для postgres и minio (зависимые сервисы ждут healthy).

## Acceptance Criteria

- [ ] Supabase-проект создан, `.env` локально содержит все 4 ключа Supabase, `curl ${SUPABASE_JWKS_URL}` возвращает валидный JWKS.
- [ ] `alembic upgrade head` в чистой БД создаёт таблицу `users` с 10 колонками и таблицу `brands` с 15 row'ами; запуск повторно — idempotent.
- [ ] `POST /auth/sync` с валидным Supabase JWT возвращает 200 и `UserRead`; с просроченным/невалидным/без JWT — 401.
- [ ] `GET /me` (`require_role('buyer')`) возвращает 200 для авторизованного, 401 без JWT, 403 для забаненного.
- [ ] Импорты `from app.shared.schemas import UserRead, ListingRead, ConversationRead, MessageRead, ErrorResponse, PaginatedResponse` и `from app.shared.enums import Role, ListingStatus, ListingBadge` отрабатывают без ImportError.
- [ ] `docker compose up -d` стартует все 5 сервисов; через 60 секунд `docker compose ps` показывает `Up (healthy)` для postgres, minio и backend. `curl http://localhost:8000/health` → 200, `curl http://localhost:8001/health` → 200, `curl http://localhost:9000/minio/health/live` → 200, `curl http://localhost:3000` → HTML с заголовком.
- [ ] Фронт-страница `/design-system` рендерит все компоненты из requirement 7; ручная проверка совпадения с `design-mockups/` пройдена Dev1.
- [ ] Открытие `/admin/queue` без логина → редирект на `/`; с buyer-JWT → 403; с moderator-JWT → 200 (страница может быть placeholder'ом).
- [ ] Все integration-тесты на Foundation-эндпоинты (`/auth/sync`, `/me`, `/health`) зелёные в `docker-compose.test.yml`.
- [ ] `reflexion:critique` проведена по Foundation, findings обработаны.

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes                                                                 |
|--------------------|-------|------|--------|-----------------------------------------------------------------------|
| Goal Clarity       | 0.90  | 0.75 | ✓      | 9 requirements с явным current/target/acceptance                      |
| Boundary Clarity   | 0.90  | 0.70 | ✓      | Полные in-scope и out-of-scope с reasoning                            |
| Constraint Clarity | 0.85  | 0.65 | ✓      | Стек/токены/иерархия ролей зафиксированы                              |
| Acceptance Criteria| 0.85  | 0.70 | ✓      | 9 pass/fail checkbox'ов, каждый falsifiable                           |
| **Ambiguity**      | **0.12** | ≤0.20 | ✓ | Гейт пройден без интервью — design-spec предоставил полный контекст |

## Interview Log

| Round | Perspective | Question summary | Decision locked |
|-------|-------------|------------------|-----------------|
| 0     | (skipped — initial ambiguity passed gate) | Design-spec `docs/superpowers/specs/2026-05-11-watch-marketplace-mvp-design.md` уже зафиксировал WHAT/WHY через предыдущую `superpowers:brainstorming` сессию | Все 9 requirements извлечены прямо из spec'а §4 Foundation + §5 доменная модель |

**Контекст:** GSD-CLI (`node $HOME/.claude/get-shit-done/bin/gsd-tools.cjs init phase-op`) сломан из-за отсутствующего `model-catalog.json`. SPEC.md сгенерирован напрямую по workflow и template (`$HOME/.claude/get-shit-done/workflows/spec-phase.md`, `$HOME/.claude/get-shit-done/templates/spec.md`).

---

*Phase: 2026-05-11-foundation*
*Spec created: 2026-05-11*
*Next step: `/gsd-discuss-phase 1` — implementation decisions (как именно делаем JWT-валидацию, как переносим компоненты из JSX в TSX, какой Supabase-tier выбрать, как организовать `docker-compose.test.yml`).*
