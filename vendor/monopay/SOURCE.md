# Source & license — monopay

| | |
|---|---|
| Upstream repository | https://github.com/alitnk/monopay |
| Commit (SHA) | `ba8881ba08c1524f549ee301c34acd442b5ec8af` (committed 2024-09-13) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Payments: Iranian IPG adapters (Zarinpal, IDPay, NextPay, Zibal, Pay.ir, PayPing, Vandar, Saman, Parsian, Pasargad, Sadad, Behpardakht, Payfa) behind one Driver interface — the real adapters for `lib/payments/providers/*` (master prompt §Payments: Zarinpal/NextPay/IDPay) |
| Copied | `packages/monopay/{src,package.json,tsconfig*.json,jest.config.ts}` and root `LICENSE` |

## Changes made by Serveix
`package.json` trimmed (lint/np/prettier/eslint-config-custom/`global`/runtime `rimraf` removed, `private`, `main` → `src/index.ts`, `typecheck` script added). Source files unmodified. NOTE: upstream has had no commits since 2024-09; review each driver against the provider's current API before enabling with real keys (master prompt: activation only with real keys).

## Verification (when vendored, 2026-12-07)
`npm install && npm run typecheck && npm test` → 62 tests pass (14 suites).

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
