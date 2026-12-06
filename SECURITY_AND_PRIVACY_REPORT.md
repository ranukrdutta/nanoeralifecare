# Security and privacy report

Based on reading the code and earlier authors' logs. No security test was run in this session.

## Checked statically
- No service-role key in `src/` or `.env.example`; only public `VITE_*` variables. No `.env` file is included.
- Row Level Security is enabled on tables in the foundation and providers migrations (per README/SECURITY docs; not re-audited line by line).
- Documents are in a private bucket and upload UI is disabled.
- Test and demo data in the repo is synthetic.

## Recorded by earlier authors (not reproduced)
Owners cannot self-verify; column-level grants and restrictive policies stop verifiers editing arbitrary columns; vehicles cannot be moved between operators; key edits return records to review.

## Open risks (do not use real patient data until closed)
1. Phase 1.1 hardening is not applied: no MFA enforcement for admins, no controlled admin RPCs with transition rules, no audit-log immutability triggers, no vehicle/operator verification dependency, direct INSERT privileges remain, consent is not transactional with registration.
2. No malware scanning or quarantine workflow for uploaded documents.
3. No rate limiting or CAPTCHA.
4. No data retention or deletion workflow.
5. Patient, appointment and transport-request data models are not built, so their privacy rules do not exist yet.
6. Privacy Policy and Terms are drafts; DPDP Act 2023 and healthcare/ambulance regulation review is needed.
7. Mobile: no secure-storage, biometric, or offline-privacy design has been implemented.

## Required before real patient data
Run all migrations and DB tests on a scratch database; apply and validate Phase 1.1; independent security review; legal review; backups; staging test with MFA-enrolled admins.
