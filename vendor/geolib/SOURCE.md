# Source & license — geolib

| | |
|---|---|
| Upstream repository | https://github.com/manuelbieh/geolib |
| Commit (SHA) | `d77a2e7db347bf5c86b0746cd8f8d4b85f1e775d` (committed 2026-11-07) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Dispatch / matching: distance, nearest provider (`findNearest`, `orderByDistance`), service-area polygons |
| Copied | `src/` (incl. tests), `LICENSE`, `tsconfig.json`, `vitest.config.mts` |

## Changes made by Serveix
`package.json` trimmed (release/lint tooling removed, `private`, `main` → `src/index.ts`). Source files unmodified.

## Verification (when vendored, 2026-12-07)
`npm install && npm run typecheck && npm test` → 153 tests pass, no type errors.

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
