# THIRD_PARTY_NOTICES

Serveix includes the following third-party open-source code, copied directly into this repository under `vendor/` (not git submodules). Each project keeps its original license file, and each folder has a `SOURCE.md` with upstream URL, commit SHA, license, exact files copied and any local modification.

سرویکس شامل کدهای متن‌باز زیر است که مستقیماً داخل همین مخزن (پوشه‌ی `vendor/`) کپی شده‌اند. مجوز اصلی هر پروژه حفظ شده است.

| Project | Upstream | License | Commit | Location | Serveix module |
|---|---|---|---|---|---|
| jalaali-js | https://github.com/jalaali/jalaali-js | MIT | `7ff10a0a4145` | `vendor/jalaali-js/` | Jalali calendar (تقویم جلالی) |
| rrule (rrule.js) | https://github.com/jkbrzt/rrule | BSD-3-Clause | `1626fd86ea6c` | `vendor/rrule/` | Recurring orders (سفارش دوره‌ای) |
| geolib | https://github.com/manuelbieh/geolib | MIT | `d77a2e7db347` | `vendor/geolib/` | Dispatch / provider matching |
| monopay | https://github.com/alitnk/monopay | MIT | `ba8881ba08c1` | `vendor/monopay/` | Payments (Iranian gateways) |
| pgledger | https://github.com/pgr0ss/pgledger | MIT | `4db4417f9d88` | `vendor/pgledger/` | Wallet & double-entry ledger (PostgreSQL) |
| OpenAI Guardrails (TypeScript) | https://github.com/openai/openai-guardrails-js | MIT | `db61838fe125` | `vendor/openai-guardrails-js/` | AI agent guardrails & evals |
| react-multi-date-picker | https://github.com/shahabyazdi/react-multi-date-picker | MIT | `ad739ff1a5e3` | `vendor/react-multi-date-picker/` | Jalali date picker (booking UI) |
| next-shadcn-admin-dashboard (Studio Admin) | https://github.com/arhamkhnz/next-shadcn-admin-dashboard | MIT | `7fd66dfb97b4` | `vendor/next-shadcn-admin-dashboard/` | Admin / finance console starter |
| Cal.diy — availability & slots engine (subset) | https://github.com/calcom/cal.diy | MIT | `ae027bb70e69` | `vendor/caldiy-slots/` | Booking availability & slots |
| pgsql-ulid (bundled inside pgledger) | https://github.com/scoville/pgsql-ulid | BSD-3-Clause | as bundled in pgledger `4db4417f9d88` | `vendor/pgledger/vendor/scoville-pgsql-ulid/` | ULID/UUID helpers required by the ledger SQL |

Only permissive licenses (MIT, BSD-3-Clause) are included. See `vendor/README.md` for usage and for candidates that were evaluated and rejected.

The full license text of each project is in `vendor/<project>/LICENSE` (rrule: `LICENCE`; pgsql-ulid: `vendor/pgledger/vendor/scoville-pgsql-ulid/LICENSE`).
