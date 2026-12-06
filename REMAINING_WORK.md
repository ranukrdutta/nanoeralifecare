# Remaining work

## Next, in order
1. On your computer: `npm ci`, `npm run typecheck`, `npm test`, `npm run build`. Fix any errors.
2. Run `npm run test:db` against a local PostgreSQL 15+ with PostGIS.
3. View the design refresh in a browser and fix any visual issues.
4. Test Phase 1.1 files in `supabase/unvalidated-phase11/` on a scratch database, fix, then move the migration into `supabase/migrations/`.
5. Replace `YOUR-DOMAIN` in `public/robots.txt` and `public/sitemap.xml`.

## Features missing (see FUNCTIONALITY_REPORT.md)
Patient profile and appointment requests, provider and admin dashboards, document upload and review, transport request and assignment (port v0.1 `accept_transport_request` carefully), notifications, map, provider detail pages, canonical tags.

## Before public launch
Legal review; production Supabase project with backups; custom domain; monitoring.

## Before real healthcare operations
Close all risks in SECURITY_AND_PRIVACY_REPORT.md; operational, medical and legal validation for any transport or emergency feature.

## Native apps
See MOBILE_APP_GUIDE.md.
