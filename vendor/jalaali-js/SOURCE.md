# Source & license — jalaali-js

| | |
|---|---|
| Upstream repository | https://github.com/jalaali/jalaali-js |
| Commit (SHA) | `7ff10a0a4145c84a6911e87bfacf40ddf51a2adc` (committed 2026-08-09) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Persian/Jalali calendar (تقویم جلالی): UTC ⇄ Jalali conversion, leap years, month lengths |
| Copied | `src/`, `test/index.test.ts`, `LICENSE`, `tsconfig.json`, `vitest.config.ts` |

## Changes made by Serveix
`package.json` trimmed (build/release tooling removed, `private`, `main` → `src/index.ts`); upstream build-output tests (`build.*.test.ts`) and `tsdown` config removed; tsconfig `include` narrowed. Source files unmodified.

## Verification (when vendored, 2026-12-07)
`npm install && npm run typecheck && npm test` → 142 tests pass.

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
