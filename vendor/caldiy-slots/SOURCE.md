# Source & license — Cal.diy — availability & slots engine (subset)

| | |
|---|---|
| Upstream repository | https://github.com/calcom/cal.diy |
| Commit (SHA) | `ae027bb70e694e2d2c44569f398d6cbcee0389b1` (committed 2026-11-13) |
| License | MIT (Cal.diy is the 100% MIT community edition; the AGPL Cal.com codebase was NOT used) — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Booking/scheduling: working-hours → date ranges (timezone/DST/overrides/OOO) and bookable slot generation |
| Copied | From `packages/features/schedules/lib/`: `date-ranges.ts`, `slots.ts` and their tests; from `packages/dayjs/index.ts` (→ `src/dayjs.ts`); root `LICENSE` |

## Changes made by Serveix
Only import lines changed: `@calcom/dayjs` → `./dayjs`; Cal.diy-internal types/helpers replaced by `src/shims.ts` (new, Serveix-authored: `Availability`, `IOutOfOfficeData`, `getTimeZone`, no-op `withReporting` instead of Sentry). In `src/dayjs.ts` the unused `BusinessDaysPlugin` import was dropped. Tests import `./date-ranges` instead of the `@calcom/...` path.

## Verification (when vendored, 2026-12-07)
`npm install && npm run typecheck && npm test` (runs with `TZ=UTC` like upstream) → 93 passed, 2 skipped.

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
