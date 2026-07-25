# HumanityCare Backend

A Django REST Framework API for managing refugee camps, resources, donations,
and assistance requests. Built to match the exact contract the frontend
already expects (`lib/api.ts`, `lib/offlineQueue.ts`): base path `/api`,
trailing-slash URLs, JWT bearer auth.

## Table of contents

- [Tech stack](#tech-stack)
- [Project layout](#project-layout)
- [Setup](#setup)
- [Configuration](#configuration)
- [Authentication](#authentication)
- [Roles & permissions](#roles--permissions)
- [Data model](#data-model)
- [API reference](#api-reference)
- [Error format](#error-format)
- [Demo data (`seed_demo`)](#demo-data-seed_demo)
- [Admin panel](#admin-panel)
- [Known limitations](#known-limitations)

## Tech stack

- Django 6 + Django REST Framework
- `djangorestframework-simplejwt` for JWT auth
- `django-cors-headers` for the Next.js frontend origin
- SQLite (`db.sqlite3`) — swappable via `config/settings.py DATABASES`

## Project layout

One Django app per domain concept, all registered in `config/settings.py`:

| App | Responsibility |
|---|---|
| `accounts` | Custom `User` model (with `role`), JWT login/refresh/register |
| `camps` | `Camp` + `CampNeed` |
| `refugees` | `Refugee` records, optionally linked to a login |
| `resources` | `Resource` stock + `Allocation` audit trail |
| `donations` | `Donor` + `Donation` |
| `assistance` | Refugee-submitted `AssistanceRequest` |

`config/urls.py` mounts each app under `/api/<app>/`, except `donations`,
which is mounted twice — once at `/api/donations/` for the `Donation`
router, and once at `/api/donors/` for the standalone `DonorRegisterView`
(`donor_urlpatterns`, exported separately from `donations/urls.py`).

## Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo   # idempotent: demo camps, resources, one user per role
python manage.py runserver 8000
```

The frontend reads `NEXT_PUBLIC_API_URL` from `../.env.local` (defaults to
`http://localhost:8000/api`) to reach this server. CORS is preconfigured for
`localhost:3000`/`3001` (see below).

## Configuration

Key settings in `config/settings.py`:

| Setting | Value |
|---|---|
| `AUTH_USER_MODEL` | `accounts.User` |
| `DATABASES` | SQLite at `backend/db.sqlite3` |
| `DEFAULT_AUTHENTICATION_CLASSES` | `rest_framework_simplejwt.authentication.JWTAuthentication` |
| `DEFAULT_PERMISSION_CLASSES` | `rest_framework.permissions.IsAuthenticated` (the default; individual views/viewsets override this) |
| `SIMPLE_JWT.ACCESS_TOKEN_LIFETIME` | 1 hour |
| `SIMPLE_JWT.REFRESH_TOKEN_LIFETIME` | 7 days |
| `SIMPLE_JWT.ROTATE_REFRESH_TOKENS` | `False` |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000`, `:3001`, `http://127.0.0.1:3000`, `:3001` |

`DEBUG = True` and the `SECRET_KEY` is the auto-generated dev key — **do not
deploy this configuration as-is**; see [Known limitations](#known-limitations).

## Authentication

JWT via SimpleJWT, with `role` and `username` embedded as extra claims on
every token (`RoleTokenObtainPairSerializer.get_token`).

- **Login** — `POST /api/auth/login/` with `{username, password}` returns
  `{access, refresh, user: {id, username, email, first_name, last_name, role}}`.
- **Register** — `POST /api/auth/register/` creates the `User` *and*, in the
  same atomic transaction, the role-appropriate profile (`Donor` or
  `Refugee`), then returns the same shape as login (`{user, access, refresh}`)
  so the client can log the user in immediately without a second request.
- **Refresh** — `POST /api/auth/refresh/` with `{refresh}` returns a new
  `{access}`.
- **Me** — `GET /api/auth/me/` (authenticated) returns the current user.

Every other endpoint expects `Authorization: Bearer <access>` unless noted as
public below.

## Roles & permissions

Three roles, stored on `User.role`: `manager`, `donor`, `refugee`. There is no
staff/superuser distinction beyond this — `is_staff` is only set on the demo
manager account so it can also log into `/admin/`.

| Action | Manager | Donor | Refugee | Anonymous |
|---|---|---|---|---|
| Read camps | ✅ | ✅ | ✅ | ✅ |
| Write camps | ✅ | ❌ | ❌ | ❌ |
| List all refugees | ✅ | ❌ | ❌ | ❌ |
| View/edit own refugee profile | ✅ (any) | ❌ | ✅ (own only, no delete) | ❌ |
| Register a refugee record | ✅ | ❌ | ❌ | ❌ |
| Read/write resources, allocate | ✅ | ❌ | ❌ | ❌ |
| Create a donation | ✅ | ✅ | ✅ | ✅ (anonymous donations allowed) |
| List donations | ✅ (all) | ✅ (own only) | ❌ (empty list) | ❌ |
| Process a donation | ✅ | ❌ | ❌ | ❌ |
| Register a donor profile | ✅ | ✅ | ✅ | ✅ |
| Create an assistance request | ❌ | ❌ | ✅ (own, requires linked profile) | ❌ |
| List assistance requests | ✅ (all) | ❌ | ✅ (own only) | ❌ |
| Change a request's status | ✅ | ❌ | ❌ | ❌ |

Notes on enforcement:

- A refugee can `PATCH` their own request's `item`/`description`, but the
  view (`AssistanceRequestViewSet.perform_update`) rejects any other field —
  including `status` — with a `PermissionDenied` unless the caller is a
  manager. A request's `status` is always forced to `pending` server-side on
  creation regardless of what the client sends.
- A refugee can never `DELETE` their own profile (`RefugeeViewSet`'s
  `IsManagerOrOwnProfile.has_object_permission` returns `False` for `DELETE`
  from non-managers), only a manager can.
- Donation list/retrieve requires *any* authenticated user (not just
  managers) — the queryset itself is what scopes a donor to their own
  donations; a refugee account gets an empty list.

## Data model

### `accounts.User` (extends `AbstractUser`)
| Field | Type | Notes |
|---|---|---|
| `role` | `CharField` (`manager`/`donor`/`refugee`) | default `donor` |

Plus all standard `AbstractUser` fields (`username`, `email`, `first_name`,
`last_name`, `password`, `is_staff`, `is_active`, `date_joined`, ...).

### `camps.Camp`
| Field | Type | Notes |
|---|---|---|
| `name` | `CharField(200)` | |
| `location` | `CharField(200)` | |
| `description` | `TextField` | blank ok |
| `image` | `URLField` | blank ok |
| `created_at` | `DateTimeField` | auto |

### `camps.CampNeed`
| Field | Type | Notes |
|---|---|---|
| `camp` | FK → `Camp` | `related_name="needs"`, cascade delete |
| `item` | `CharField(200)` | |
| `qty` | `PositiveIntegerField` | default `0` |

### `refugees.Refugee`
| Field | Type | Notes |
|---|---|---|
| `user` | OneToOne → `User`, nullable | `related_name="refugee_profile"`, `SET_NULL` |
| `name` | `CharField(200)` | |
| `age` | `PositiveIntegerField` | required |
| `gender` | `CharField` (`male`/`female`) | |
| `camp_location` | `CharField(200)` | free text, not a FK to `Camp` |
| `registration_date` | `DateField` | auto on create |

### `resources.Resource`
| Field | Type | Notes |
|---|---|---|
| `name` | `CharField(200)` | |
| `quantity` | `PositiveIntegerField` | default `0` |
| `unit` | `CharField(50)` | blank ok |
| `updated_at` | `DateTimeField` | auto on save |

### `resources.Allocation`
| Field | Type | Notes |
|---|---|---|
| `resource` | FK → `Resource` | `related_name="allocations"`, cascade delete |
| `camp` | FK → `camps.Camp` | `related_name="allocations"`, cascade delete |
| `quantity` | `PositiveIntegerField` | required |
| `allocated_by` | FK → `User`, nullable | `SET_NULL`, `related_name="allocations"` |
| `created_at` | `DateTimeField` | auto |

### `donations.Donor`
| Field | Type | Notes |
|---|---|---|
| `user` | OneToOne → `User`, nullable | `related_name="donor_profile"`, `SET_NULL` |
| `name` | `CharField(200)` | |
| `email` | `EmailField` | blank ok |
| `phone` | `CharField(50)` | blank ok |
| `created_at` | `DateTimeField` | auto |

### `donations.Donation`
| Field | Type | Notes |
|---|---|---|
| `donor` | FK → `Donor`, nullable | `SET_NULL`, `related_name="donations"` |
| `name` | `CharField(200)` | blank ok (anonymous) |
| `email` | `EmailField` | blank ok |
| `amount` | `DecimalField(12,2)` | required |
| `currency` | `CharField(10)` | default `USD` |
| `camp` | `CharField(200)` | free text, **not** a FK |
| `note` | `TextField` | blank ok |
| `source` | `CharField(50)` | blank ok |
| `saved_as_draft` | `BooleanField` | default `False` |
| `status` | `CharField` (`pending`/`processed`) | default `pending` |
| `created_at` | `DateTimeField` | auto |

### `assistance.AssistanceRequest`
| Field | Type | Notes |
|---|---|---|
| `refugee` | FK → `Refugee` | required, `related_name="requests"`, cascade delete |
| `item` | `CharField(200)` | |
| `description` | `TextField` | blank ok |
| `status` | `CharField` (`pending`/`approved`/`rejected`/`fulfilled`) | default `pending`, only a manager can change it |
| `created_at` / `updated_at` | `DateTimeField` | auto |

## API reference

All request/response bodies are JSON. All list/detail routes use trailing
slashes. `🔒` = requires `Authorization: Bearer <token>`.

### Auth (`/api/auth/`)

| Method | Path | Auth | Body | Notes |
|---|---|---|---|---|
| POST | `/api/auth/login/` | public | `{username, password}` | → `{access, refresh, user}` |
| POST | `/api/auth/register/` | public | `{username, password, email?, role, phone?, age?, gender?, camp_location?}` | `age`/`gender`/`camp_location` **required** when `role="refugee"`. → `{user, access, refresh}` |
| POST | `/api/auth/refresh/` | public | `{refresh}` | → `{access}` |
| GET | `/api/auth/me/` | 🔒 any | — | → current user |

### Camps (`/api/camps/`)

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/api/camps/` | public | list, includes nested `needs` |
| POST | `/api/camps/` | 🔒 manager | body may include `needs: [{item, qty}]` |
| GET | `/api/camps/{id}/` | public | |
| PUT/PATCH | `/api/camps/{id}/` | 🔒 manager | sending `needs` **replaces** the full set (deletes existing, recreates) |
| DELETE | `/api/camps/{id}/` | 🔒 manager | |

### Refugees (`/api/refugees/`)

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/api/refugees/` | 🔒 any | manager → all; refugee → only their own (0 or 1 rows); donor → empty |
| GET | `/api/refugees/search/?q=` | 🔒 any | same scoping as above, filtered by `name`/`camp_location` icontains |
| POST | `/api/refugees/register/` | 🔒 manager | body: `{name, age, gender, camp_location}` — this is the admin "register a new arrival" flow, distinct from self-registration via `/api/auth/register/` |
| GET | `/api/refugees/{id}/` | 🔒 owner or manager | |
| PUT/PATCH | `/api/refugees/{id}/` | 🔒 owner or manager | |
| DELETE | `/api/refugees/{id}/` | 🔒 manager only | owners can never delete their own profile |

### Resources (`/api/resources/`) — manager only, all routes

| Method | Path | Notes |
|---|---|---|
| GET / POST | `/api/resources/` | |
| GET / PUT / PATCH / DELETE | `/api/resources/{id}/` | |
| POST | `/api/resources/allocate/` | body: `{resource_id, camp_id, quantity}`. Atomically decrements `Resource.quantity` and creates an `Allocation` row. Returns `400 {"message": "Not enough resource quantity available"}` if `quantity` exceeds stock. |

### Donations (`/api/donations/`)

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/donations/` | public | anonymous donations allowed. If the caller is an authenticated donor, the donation is auto-linked to their `Donor` profile via `donor__user` lookup |
| GET | `/api/donations/` | 🔒 any authenticated | manager → all; donor → only their own; refugee → empty |
| GET | `/api/donations/{id}/` | 🔒 any authenticated | only `GET` — no PUT/PATCH/DELETE on this route (405) |
| POST | `/api/donations/process/` | 🔒 manager | body: `{id}` → sets `status="processed"`, returns the updated donation |

### Donors (`/api/donors/`)

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/donors/register/` | public | body: `{name, email?, phone?}`. If called while authenticated, links `Donor.user` to the caller; otherwise creates a standalone `Donor` record (used by the offline queue's `register_donor` op) |

### Assistance requests (`/api/requests/`)

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/api/requests/` | 🔒 any | manager → all; refugee → only their own; donor → empty |
| POST | `/api/requests/` | 🔒 refugee | caller must be role `refugee` **and** have a linked `Refugee` profile, else `403`. `status` is always forced to `pending`, ignoring any client-supplied value |
| GET | `/api/requests/{id}/` | 🔒 owner or manager | |
| PATCH | `/api/requests/{id}/` | 🔒 owner or manager | non-managers may only change `item`/`description`; attempting to change `status` (or any other field) as a non-manager raises `403` |

Note: `PUT` and `DELETE` are not implemented on this route (405).

## Error format

DRF's default error shape, surfaced by the frontend's `fetchAPI` as
`Error(error.message || error.detail || "API Error: <status>")`:

```json
{ "detail": "Authentication credentials were not provided." }
```

Validation errors return a `400` with a field → message-list map, e.g.:

```json
{ "age": ["This field is required for refugees."] }
```

## Demo data (`seed_demo`)

`python manage.py seed_demo` is idempotent (`get_or_create` throughout) and
seeds:

- **3 camps** — same names/locations/needs as the frontend's original
  `lib/camps.ts` mock data, so `/camps` and `/camps/[id]` render identically
  to before the backend existed.
- **3 users**, password `password123` for all:

  | username | role | linked profile |
  |---|---|---|
  | `manager` | manager | — (`is_staff=True`, can use `/admin/`) |
  | `donor` | donor | `Donor(name="Demo Donor")` |
  | `refugee` | refugee | `Refugee(name="Demo Refugee", age=30, gender=male, camp_location=<first camp's location>)` |

- **3 resources** — ماء (5000 لتر), وجبات جاهزة (3000 وجبة), أدوية (1000 علبة).
- **1 assistance request** for the demo refugee (`بطانيات`, pending).

## Admin panel

`/admin/` — log in with the `manager` demo account (or any `is_staff=True`
user). Registered models: `User` (with `role` filter), `Camp` (with inline
`CampNeed` editing), `Refugee`, `Resource`, `Allocation`, `Donor`, `Donation`,
`AssistanceRequest`.

## Known limitations

This backend is configured for local development, not production:

- `DEBUG = True` and a checked-in dev `SECRET_KEY` — rotate and externalize
  both before deploying.
- SQLite — fine for a demo; swap `DATABASES` for Postgres for concurrent
  writes / real deployment.
- `CORS_ALLOWED_ORIGINS` is hardcoded to localhost — update for any deployed
  frontend origin.
- No rate limiting, no email verification on register, no password-reset
  flow.
- `camp_location` (on `Refugee`) and `camp` (on `Donation`) are free-text
  strings rather than FKs to `Camp` — matches the frontend's original form
  fields, but means there's no DB-level guarantee they match a real camp.
