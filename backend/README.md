# HumanityCare backend

Django REST Framework API matching the contract expected by the frontend's
`lib/api.ts` and `lib/offlineQueue.ts` (base path `/api`, trailing slashes, JWT bearer auth).

## Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo   # creates demo camps, resources, and one user per role
python manage.py runserver 8000
```

The frontend reads `NEXT_PUBLIC_API_URL` (see `../.env.local`, defaults to
`http://localhost:8000/api`) to reach this server.

## Roles & permissions

Three roles, set via `User.role`: `manager`, `donor`, `refugee`.

- **Manager** — full read/write on camps, refugees, resources, allocations; can
  process donations and resolve assistance requests.
- **Donor** — can create donations (also allowed anonymously, matching the
  public donation form); can only list/view their own donations.
- **Refugee** — can view/update their own refugee profile (not delete), and
  create/view their own assistance requests. Only a manager can change a
  request's status.

## Demo accounts (from `seed_demo`)

| username | password    | role     |
|----------|-------------|----------|
| manager  | password123 | manager  |
| donor    | password123 | donor    |
| refugee  | password123 | refugee  |

## Endpoints

- `POST /api/auth/login/`, `/refresh/`, `/register/`, `GET /api/auth/me/`
- `GET/POST/PUT/DELETE /api/camps/` (manager writes, public reads)
- `GET/POST/PUT/DELETE /api/refugees/`, `GET /refugees/search/?q=`, `POST /refugees/register/`
- `GET /api/resources/`, `POST /resources/allocate/` (manager only)
- `GET/POST /api/donations/`, `POST /donations/process/` (manager only)
- `POST /api/donors/register/`
- `GET/POST/PATCH /api/requests/` (refugee assistance requests)
