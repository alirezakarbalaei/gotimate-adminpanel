# Gotimate Admin Panel

Admin dashboard for Gotimate, built with Next.js (App Router), TypeScript, React, Redux Toolkit / RTK Query, Tailwind CSS, Formik and Yup.

> **Demo / portfolio mode:** all external Gotimate API calls have been disconnected. Authentication and dashboard data now run entirely on local mock data, so the project works without a backend.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev      # start the development server
npm run build    # production build
npm run start    # run the production build
npm run lint     # run ESLint
```

## Demo accounts

| Account | Email | Password | Notes |
| --- | --- | --- | --- |
| Standard user | `demo@gotimate.com` | `Demo@1234` | Logs straight into the dashboard |
| 2FA user | `2fa@gotimate.com` | `Demo@1234` | Requires a 6-digit code on `/2fa` (any 6 digits) |

You can also create a new account on `/signup`. New accounts must be verified on `/emailverification` — any 6-digit code works in mock mode. Password recovery on `/recoverypassword` likewise accepts any 6-digit code after entering a registered email address.

## Mock mode

- **Auth & users:** `lib/mockAuth.ts` implements register, login, 2FA, email verification and password recovery using `localStorage`. Registered users and the current session are persisted on the client, and the session is stored in the `access_token` cookie.
- **Dashboard data:** `lib/mockData.ts` provides sample wallets, projects, plans and questionnaires. The RTK Query APIs in `redux/api/` return this data with a short artificial delay instead of calling a network backend.
- **Route protection:** `proxy.ts` (Next.js 16's proxy convention) redirects unauthenticated visitors to `/login` and signed-in visitors away from auth pages.
- **Create project form:** submits locally with a success toast and navigates to the projects list.

## Project structure

- `app/` — App Router pages and layouts (`/dashboard`, `/login`, `/signup`, `/2fa`, `/emailverification`, `/recoverypassword`, `/projects/*`, `/financial/*`, `/profile`)
- `components/` — layout, header, sidebar, charts, wallet and project widgets
- `redux/` — store, slices and mock RTK Query APIs
- `hooks/` — auth, local storage and helper hooks
- `lib/` — mock auth, mock data, shared types and formatting helpers
- `public/locales/` — English and Persian translation files
