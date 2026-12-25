# DIEFI — Fitness & Nutrition Platform

A frontend + backend starter for the DIEFI fitness application.

## Project structure

```text
DIEFI/
├── frontend/                  # Next.js App Router + TypeScript
│   └── src/
│       ├── app/                # login, register and separate dashboard routes
│       ├── components/         # shared auth and dashboard UI
│       ├── services/           # Axios API and feature services
│       ├── schemas/            # Zod schemas
│       ├── lib/                # browser storage helpers
│       └── types/
├── backend/                   # Express + TypeScript API
│   ├── prisma/
│   │   ├── schema.prisma       # generator + PostgreSQL datasource
│   │   └── models/             # split Prisma SQL models
│   └── src/
│       ├── config/             # env + Prisma client
│       ├── middleware/         # auth, validation, rate limit, errors
│       ├── modules/            # auth, diet and chat modules
│       │   └── <module>/       # routes → controller → service → validation
│       ├── app.ts              # Express application and middleware wiring
│       └── serve.ts            # HTTP server entry point
├── package.json               # npm workspaces + convenience scripts
└── .gitignore
```

## Requirements

- Node.js 20.9 or newer.
- PostgreSQL 14+ (local PostgreSQL, Neon or another PostgreSQL provider).
- npm 10+ recommended.

## 1. Install dependencies

Run from the `DIEFI` root folder:

```powershell
npm.cmd install
```

## 2. Configure backend environment

```powershell
Copy-Item backend/.env.example backend/.env
```

Edit `backend/.env` and set a real PostgreSQL connection string for `DATABASE_URL`, plus strong random JWT secrets. Example URL shape:

```text
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/diefi?schema=public"
```

Do not commit `.env` files or share production secrets.

## 3. Generate Prisma Client and migrate SQL database

```powershell
npm.cmd run db:generate
npm.cmd run db:migrate
```

The Prisma schema is split into `backend/prisma/schema.prisma` and files under `backend/prisma/models/`. Prisma multi-file schemas are supported in the pinned Prisma 6.19 toolchain; the CLI is configured to use the `backend/prisma` schema directory.

## 4. Configure frontend environment

```powershell
Copy-Item frontend/.env.example frontend/.env.local
```

The sample uses `NEXT_PUBLIC_DEMO_MODE=true` so the UI and auth screens can be explored without a running API/database. For real API authentication, set it to `false` and keep `NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1`.

## 5. Run both applications

From the project root:

```powershell
npm.cmd run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- Health: http://localhost:4000/health

Or start separately:

```powershell
npm.cmd run dev:frontend
npm.cmd run dev:backend
```

## Authentication and security

- Registration and login use Zod validation, bcrypt password hashing and JWT access tokens.
- Refresh tokens are stored as SHA-256 hashes in PostgreSQL and delivered through an HttpOnly cookie.
- Helmet, CORS allowlisting, global and auth-specific rate limits, JSON size limits and centralized error handling are enabled.
- Never put JWT signing secrets or database credentials in `NEXT_PUBLIC_*` variables.
- Set `CORS_ORIGINS` to the exact trusted frontend origins in production and use HTTPS.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | API health |
| POST | `/api/v1/auth/register` | Register user |
| POST | `/api/v1/auth/login` | Login |
| POST | `/api/v1/auth/refresh` | Rotate refresh token |
| POST | `/api/v1/auth/logout` | Revoke refresh token |
| GET | `/api/v1/auth/me` | Current account |
| GET/PUT | `/api/v1/diet/profile` | Read/update diet profile |
| POST | `/api/v1/diet/plans` | Create demo structured plan |
| GET | `/api/v1/diet/plans/:planId` | Read owned plan |
| POST | `/api/v1/chat/sessions` | Create chat session |
| GET/POST | `/api/v1/chat/sessions/:sessionId/messages` | Read/send chat messages |

All protected routes derive the user ID from the verified access token. The client cannot choose another user's owner ID.

## Important product note

The diet plan generator and AI assistant in this starter are deterministic demo implementations, not a medical or AI service. Nutrition estimates are illustrative. Add your selected AI provider and licensed nutrition data source on the server before production. Do not use the starter for medical diagnosis, disease treatment or supplement dosing.
 iussthsi readmd apsl add cs stuy look goofd
