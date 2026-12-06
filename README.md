# NanoEra Lifecare (consolidated final project)

> **Status: not tested after consolidation.** This is Stage 1 (database-tested by its author) + design refresh. Phase 1.1 security work is staged but unvalidated. Read FINAL_INTEGRATION_REPORT.md, FUNCTIONALITY_REPORT.md and SECURITY_AND_PRIVACY_REPORT.md first. Not for real patients. Not an emergency service: call 112.

Stack: React 18, TypeScript, Vite, Tailwind 4, Supabase (Auth, PostgreSQL + PostGIS). Commands: `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:db`.

---
# NanoEra Lifecare

**Anytime. Anywhere. A Lifeline Whenever You Need It.**
Healthcare that finds you, wherever you are. A platform of NanoEra Medicare Pvt. Ltd.

This repository is **Phase 1 – Production-quality foundation** of the NanoEra Lifecare master plan: project structure, brand design system, public website, database schema, authentication and deployment configuration, plus provider/transport registration, which the schema supports from day one.

> **Safety position.** NanoEra Lifecare is not an emergency medical response service. India's emergency number **112** is shown on every page. This release does **not** dispatch vehicles, simulate dispatch, or display any provider, rating, bed count or arrival time that has not been verified. See [`docs/STATUS.md`](docs/STATUS.md) for exactly what is and isn't working.

## What you get

| Area | Contents |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS 4 + Lucide, responsive, accessible, installable PWA |
| Design system | Tokens in `src/index.css` (`@theme`), primitives in `src/components/ui/ui.tsx` |
| Public site | Home, Find Healthcare + 10 category pages, Emergency, Ambulance & transport types, About, Contact, Privacy/Terms/Disclaimer (drafts) |
| Accounts | Supabase Auth (sign up, sign in, reset), account page showing registration status, role-aware route guard |
| Registration | Provider and transport-partner forms, validated client-side (zod) and server-side (constraints + RLS + triggers) |
| Discovery | `search_providers()` PostGIS function; returns **verified providers only**; location, city, state, category, text, radius |
| Database | 2 migrations: enums, country config, RBAC, consents, audit log, providers, operators, vehicles, documents, private storage bucket |
| Security | RLS everywhere, least-privilege grants, anti-self-verification triggers, append-only audit log, security headers/CSP |
| Tests | 20 unit/UI tests (Vitest) + database security suites in `supabase/tests/` (`rls_test.sql`, `stage1_transport_test.sql`) |
| Deploy | `vercel.json`, `netlify.toml`, GitHub Actions CI |

## Quick start (about 10 minutes)

**Prerequisites:** Node.js 20+, a free [Supabase](https://supabase.com) project, Git.

```bash
npm install
cp .env.example .env.local        # then fill in the two Supabase values
npm run dev                        # http://localhost:5173
```

Without Supabase values the site still runs as a public information site and says plainly that accounts, registration and the directory are not connected.

### Connect the backend

1. In Supabase, create a project. Copy **Project URL** and the **anon public** key (Settings → API) into `.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Never use the `service_role` key in the frontend.
2. Apply the schema, either way:
   - **CLI (recommended):** `npm i -g supabase`, then `supabase link --project-ref <ref>` and `supabase db push`.
   - **Dashboard:** SQL Editor → run `supabase/migrations/20260101000001_foundation.sql`, then `…000002_providers_transport.sql`, in order.
3. Authentication → URL Configuration: set **Site URL** to your site and add `<site>/account` to Redirect URLs. Keep email confirmation **on**. Set minimum password length to 10.
4. Create your first administrator (see below).

### Create the first super administrator

Sign up through the site and confirm the email. Then in the Supabase SQL Editor (runs as the database owner):

```sql
insert into public.user_roles (user_id, role)
select id, 'super_admin' from auth.users where email = 'you@example.com';
```

**Approving registrations (temporary console path).** Until the admin dashboard arrives in Stage 5, approvals are made in the Supabase SQL Editor (database owner). API users, including verifiers, can no longer change verification status directly. You must name the approving verifier or admin; the database rejects anyone who does not hold that role:

```sql
-- provider (location is required for a verified provider)
update public.providers
set status = 'verified',
    verified_by = '<uuid of a user holding verifier/admin/super_admin>',
    location = coalesce(location, extensions.st_setsrid(extensions.st_makepoint(<lng>, <lat>), 4326)::extensions.geography)
where id = '<provider uuid>';

-- operator, then vehicle
update public.transport_operators set status = 'verified', verified_by = '<verifier uuid>' where id = '<operator uuid>';
update public.vehicles            set status = 'verified', verified_by = '<verifier uuid>' where id = '<vehicle uuid>';
```
Every status change is written to `audit_logs`. If an owner later edits key details of a verified record, it automatically returns to **Pending review** and disappears from search until re-verified.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm test` | Unit and UI tests |
| `npm run typecheck` | TypeScript only |
| `npm run test:db` | Database migrations and security tests in a throwaway local database (see `docs/TESTING.md`) |

## Project layout

```
src/
  config/        country.ts (per-country settings), categories.ts (providers + transport types)
  components/    ui/ (design system), layout/, Search.tsx, RoleGuard.tsx
  context/       AuthContext.tsx
  lib/           supabase.ts, validation.ts, search.ts, status.ts, useForm.ts
  pages/         Home, Find, Info (Emergency/Ambulance/About/Contact/legal), Register, Auth
supabase/
  migrations/    SQL schema, RLS, triggers, search function
  tests/         rls_test.sql
docs/            DEPLOYMENT.md, SECURITY.md, TESTING.md, EXTERNAL_SERVICES.md, STATUS.md
```

## Further reading
[Deployment](docs/DEPLOYMENT.md) · [Security](docs/SECURITY.md) · [Testing](docs/TESTING.md) · [External services & keys](docs/EXTERNAL_SERVICES.md) · [Status & roadmap](docs/STATUS.md)

## Before public launch
Legal and regulatory review is required in India (DPDP Act 2023, clinical establishments and professional registration rules, ambulance/transport permits, insurance). The Privacy Policy and Terms in this repo are **drafts**. Do not claim ABDM, ABHA, HFR, HPR, UHI or NABL integration; none exists.
