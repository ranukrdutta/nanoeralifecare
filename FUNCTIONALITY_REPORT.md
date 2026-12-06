# Functionality report

Status key: BUILT = code exists; TESTED = a test was actually run (see source). Nothing was run in this session.

| Feature | Built | Tested | Notes |
|---|---|---|---|
| Public site (home, find + 10 categories, emergency info, ambulance types, about, contact, legal drafts) | Yes | Stage 1 author log: 20 frontend tests passed, build OK. Not reproduced. | Design refresh not built or viewed |
| Sign up, sign in, password reset, account page | Yes | Not independently tested | Needs a Supabase project |
| Provider and transport-partner registration | Yes | DB-level tests per Stage 1 log | Registration is stored as pending |
| Verified-provider search (text, category, city, radius) | Yes | DB tests per Stage 1 log | Directory is empty until real providers are verified |
| Role-based route guard, 8 roles | Yes | Partly | Authorization is enforced in the database, not only the UI |
| Transport/vehicle edits and re-review (Stage 1 fix) | Yes (migration) | Stage 1 log: pass, with mutation checks | Not re-run |
| PWA manifest, icons, service worker | Yes | No | Not a native app |
| SEO files | robots.txt and sitemap.xml (placeholder domain) | No | Canonical tags and per-page metadata checks not done |
| Mobile: Capacitor config | Config only | No | No Android/iOS project generated |

## Not built
Patient profile and appointment requests; provider dashboard; admin dashboard and audit-trail screens (approval is via SQL); document upload (disabled: no malware scanning); transport request creation, assignment and partner dashboard; emergency request/dispatch; driver profiles and availability; push notifications; interactive map and provider detail pages; mobile camera, location, push and deep-link code.

## Emergency
No emergency request or dispatch is operational. The site only shows 112 and says it is not an emergency service.

## Known issues
- Phase 1.1 security hardening is unvalidated and not merged.
- Canonical URLs and structured data are not implemented.
- Dependencies were not installed here, so type errors or test failures may exist.
