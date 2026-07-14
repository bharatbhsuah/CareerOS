# CareerOS

CareerOS is a production-ready career development platform with an Angular frontend and a Node.js/Express backend. It is designed for students, working professionals, colleges, training institutions, career counsellors, and administrators.

## Technology Stack

- Frontend: Angular 21, Angular Material, Bootstrap, HttpClient, ngx-toastr
- Backend: Node.js, Express, Sequelize, SQLite
- Authentication: JWT with bcrypt password hashing
- Configuration: Environment-based `.env` settings

## Folder Structure

```text
CareerOS/
├── frontend/
│   └── career-os-ui/
├── backend/
│   └── career-os-api/
├── README.md
└── .gitignore
```

## Installation

```bash
cd CareerOS/frontend/career-os-ui
npm install

cd ../../backend/career-os-api
npm install
```

## Environment Configuration

```bash
cd backend/career-os-api
cp .env.example .env
```

Update these values in `.env`:

- `JWT_SECRET`
- `SUPER_ADMIN_PASSWORD_HASH`
- `FRONTEND_URL`

## Database Setup

- SQLite is used for local development.
- The database file is created automatically at `backend/career-os-api/database/careeros.sqlite`.
- Sequelize sync runs automatically in development when the API starts.

## Running The Backend

```bash
cd CareerOS/backend/career-os-api
cp .env.example .env
npm run dev
```

Backend URL: `http://localhost:5000`

## Running The Frontend

```bash
cd CareerOS/frontend/career-os-ui
ng serve --proxy-config proxy.conf.json
```

Frontend URL: `http://localhost:4200`

## API Base URL

`http://localhost:5000/api`

## Default User Setup

- Default roles are seeded automatically on startup.
- A Super Admin account is created only when `SUPER_ADMIN_PASSWORD_HASH` or a secure password value is supplied via environment variables.
- Do not commit the real `.env` file.

## Development Guidelines

- Keep backend logic layered as Route -> Controller -> Service -> Repository -> Model.
- Use standard API response envelopes for success and error cases.
- Prefer environment variables for secrets and integration settings.
- Run `npm run lint` in the backend before major merges.
