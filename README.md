# HumanityCare

A platform for managing refugee camps, resources, donations, and assistance
requests. Arabic (RTL) UI built with Next.js, backed by a Django REST
Framework API.

This is a monorepo:

- **`/` (repo root)** — the Next.js frontend (`reliefhub-frontend`)
- **`/backend`** — the Django REST API (see [`backend/README.md`](backend/README.md)
  for the full API reference: data model, endpoints, permissions)

## Prerequisites

- **Node.js** 20+ and npm
- **Python** 3.12+ (developed against 3.13)

## Quick start

You need two terminals — one for the backend, one for the frontend.

### 1. Backend (Django API) — terminal 1

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo      # creates demo camps, resources, and one login per role
python manage.py runserver 8000
```

Leave this running. The API is now at `http://localhost:8000/api`.

### 2. Frontend (Next.js) — terminal 2

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

The frontend reads the API URL from `.env.local` at the repo root:

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

This file is already created; only change it if you move the backend to a
different host/port.

## Demo accounts

Created by `python manage.py seed_demo` (safe to re-run — it's idempotent):

| username | password    | role     | dashboard |
|----------|-------------|----------|---|
| `manager`  | `password123` | manager  | `/dashboard/manager` |
| `donor`    | `password123` | donor    | `/dashboard/donor` |
| `refugee`  | `password123` | refugee  | `/dashboard/refugee` |

Log in at `/login`. You'll be redirected to the dashboard matching your role
automatically; visiting a section for a different role bounces you back to
your own.

New accounts can also self-register at `/register` (pick a role — donor and
refugee registration create the matching profile automatically).

## Project structure

```
humanity-care/
├── app/                     # Next.js App Router pages
│   ├── page.tsx             # home
│   ├── about/, camps/, login/, register/
│   └── dashboard/           # role-gated: manager/, donor/, refugee/
├── components/              # shared UI + feature components
├── lib/                     # api.ts (backend client), auth.ts, camps.ts, offlineQueue.ts
├── .env.local                # NEXT_PUBLIC_API_URL
├── backend/
│   ├── accounts/            # custom User model, JWT auth
│   ├── camps/, refugees/, resources/, donations/, assistance/
│   ├── config/               # Django settings/urls
│   ├── manage.py
│   └── README.md             # full backend/API documentation
└── README.md                 # this file
```

## Common tasks

| Task | Command |
|---|---|
| Reset backend database | delete `backend/db.sqlite3`, then `python manage.py migrate && python manage.py seed_demo` |
| Django admin panel | `http://localhost:8000/admin/` (log in with `manager` / `password123`) |
| Type-check frontend | `npx tsc --noEmit` |
| Production build (frontend) | `npm run build` |
| Lint (frontend) | `npm run lint` |
| Create a Django superuser | `cd backend && source venv/bin/activate && python manage.py createsuperuser` |

## Troubleshooting

- **"Port 3000 is in use"** — Next.js will auto-pick the next free port (e.g.
  3001); if so, either use that URL or stop whatever else is on 3000.
- **Frontend requests fail / CORS errors** — make sure the Django server is
  actually running on port 8000 and `.env.local` points at it. The backend's
  `CORS_ALLOWED_ORIGINS` (in `backend/config/settings.py`) only allows
  `localhost:3000`/`3001` by default.
- **401s after a while** — access tokens expire after 1 hour; the frontend
  auto-refreshes using the stored refresh token (7-day lifetime). If both are
  gone, just log in again.
- **`ModuleNotFoundError` running Django commands** — you likely forgot to
  activate the virtualenv: `cd backend && source venv/bin/activate`.

## Full API documentation

See [`backend/README.md`](backend/README.md) for the complete backend
reference: data model, every endpoint with request/response shapes, the
roles & permissions matrix, and error format.
