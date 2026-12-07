# vendor/ — open-source code copied into Serveix

این پوشه شامل کد متن‌باز با مجوز آزاد (MIT / BSD-3) است که **مستقیماً در پروژه کپی شده** (نه submodule) تا با انتشار پروژه، همه‌ی آن‌ها هم منتشر شوند.
This folder holds permissively licensed open-source code copied **directly into the repo** (no submodules), so it ships with the project.

Full list, URLs, licenses, commits: [`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md). Each subfolder has a `SOURCE.md` (upstream URL, commit SHA, license, local changes) and the original LICENSE file.

| Folder | Serveix module | Language |
|---|---|---|
| `caldiy-slots/` | Booking availability + slot generation (from Cal.diy, MIT) | TS |
| `jalaali-js/` | Jalali calendar conversion | TS |
| `react-multi-date-picker/` | Persian/RTL Jalali date & time picker | JS/React |
| `rrule/` | Recurring orders (RFC 5545) | TS |
| `geolib/` | Dispatch / nearest-provider geo math | TS |
| `monopay/` | Iranian payment gateway adapters (Zarinpal, IDPay, NextPay, …) | TS |
| `pgledger/` | PostgreSQL double-entry ledger / wallet | SQL |
| `openai-guardrails-js/` | AI guardrails + evals | TS |
| `next-shadcn-admin-dashboard/` | Admin / finance console starter (Next.js) | TS/React |

## Using it
Each TS/JS package is self-contained with its own trimmed `package.json` (marked `private`). To work on / verify one:

```bash
cd vendor/<name> && npm install && npm run typecheck && npm test   # caldiy-slots runs with TZ=UTC
```

The application source (Next.js 14 + Prisma, see root README) is injected into this repo separately (see `BOOTSTRAP.md`), so nothing under `vendor/` is imported by app code yet and the app's `package.json` is untouched on purpose (to avoid conflicts with that injection). Once the app tree is on `main`, extend `vendor/tsconfig.paths.json` from the app `tsconfig.json` to import via aliases (`@vendor/jalaali-js`, `@vendor/rrule`, `@vendor/geolib`, `@vendor/monopay`, `@vendor/guardrails`, `@vendor/slots`, `@vendor/date-ranges`), and add each package's `dependencies` (see its `package.json`) to the app's `package.json`. `node_modules` are git-ignored.

SQL ledger load order: `pgledger/vendor/scoville-pgsql-ulid/ulid-to-uuid.sql`, `.../uuid-to-ulid.sql`, then `pgledger/pgledger.sql` (copy into a Prisma migration when the DB layer is created).

## Notes / caveats
- `next-shadcn-admin-dashboard` is a standalone Next 16 / React 19 app (Tailwind v4 + shadcn) — the Serveix app is Next 14, so treat it as a source of components/pages to port, not a drop-in. It contains English/LTR demo data: localise to Persian/RTL and remove all sample data before use (master prompt forbids fabricated KPIs).
- `pgledger` is PostgreSQL-only; the app currently uses SQLite for local dev (Prisma) and PostgreSQL for production, so use it in the PostgreSQL environment (or via Docker Compose).
- `monopay` upstream is stale (last commit 2024-09): re-verify each gateway driver against the gateway's current docs before enabling with real keys.
- AI/payment/SMS integrations stay behind Feature Flags and `Mock` providers as required by the master prompt.

## Evaluated but NOT included
| Candidate | Reason |
|---|---|
| Cal.com (`calcom/cal.com`, AGPL core) | AGPL — excluded; only the MIT-licensed Cal.diy edition (`calcom/cal.diy`) was used, and only the slots engine |
| `persian-tools/persian-tools` | GitHub repo returned 404 at vendoring time, so license/commit could not be verified from source (npm package declares MIT) — can be added later as an npm dependency |
| Vazirmatn font (`rastikerdar/vazirmatn`) | SIL OFL 1.1 — not in the MIT/Apache/BSD/ISC allow-list; consider adding after explicit approval |
| `date-fns-jalali` | MIT but ~9 MB (all locales/functions); `jalaali-js` covers conversions — consider as npm dependency |
| `zarinpal-checkout` | MIT but redundant with `monopay`'s Zarinpal driver |
| `KaveNegar/kavenegar-node` | No LICENSE file in repo (only `package.json` field) — attribution terms not verifiable |
| `formancehq/ledger`, `blnkfinance/blnk` | Go services (≈200 MB / 14 MB), not a fit for a Next.js/PostgreSQL codebase; `pgledger` chosen instead |
| `pg-boss`, `zod`, `react-day-picker`, `dayjs` | Used as normal npm dependencies by the app/vendored packages rather than copied |
