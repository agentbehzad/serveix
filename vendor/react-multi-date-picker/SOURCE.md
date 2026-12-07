# Source & license — react-multi-date-picker

| | |
|---|---|
| Upstream repository | https://github.com/shahabyazdi/react-multi-date-picker |
| Commit (SHA) | `ad739ff1a5e3a3da42abb6a0c611533a4c327f73` (committed 2024-09-03) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Persian-first, RTL, mobile-friendly Jalali date/time picker for the booking flow (uses npm deps `react-date-object`, `react-element-popper`, MIT) |
| Copied | `src/`, `styles/`, `index.d.ts`, `README.md`, `LICENSE`, `test/`, `babel.config.js`, `jest.config.js` |

## Changes made by Serveix
`package.json` trimmed (rollup build tooling removed, `private`, `main` → `src/index.js`). Upstream tests import the rollup build (`../build`); changed to `../src` with a CSS stub (`test/style_stub.js`, `jest.config.js` moduleNameMapper). Source files unmodified.

## Verification (when vendored, 2026-12-07)
`npm install && npm test` → 46 tests pass.

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
