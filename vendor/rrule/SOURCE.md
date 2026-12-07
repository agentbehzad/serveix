# Source & license — rrule (rrule.js)

| | |
|---|---|
| Upstream repository | https://github.com/jkbrzt/rrule |
| Commit (SHA) | `1626fd86ea6c47cbe181cd3ed8b7ecde6f250b5a` (committed 2026-11-23) |
| License | BSD-3-Clause (plus python-dateutil BSD notice, kept in LICENCE) — see `LICENCE` in this folder (kept unchanged) |
| Serveix module | Recurring orders / periodic cleaning schedules (RFC 5545 RRULE) — "سفارش دوره‌ای" (Phase B3) |
| Copied | `src/`, `test/`, `LICENCE`, `tsconfig.json`, `jest.config.js` |

## Changes made by Serveix
`package.json` trimmed (webpack/lint/release scripts removed); tsconfig adds `skipLibCheck`, `include` narrowed to src+test. Source files unmodified.

## Verification (when vendored, 2026-12-07)
`npm install && npm run typecheck && npm test` → 381 passed, 9 skipped.

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
