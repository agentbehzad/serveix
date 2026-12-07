# Source & license — next-shadcn-admin-dashboard (Studio Admin)

| | |
|---|---|
| Upstream repository | https://github.com/arhamkhnz/next-shadcn-admin-dashboard |
| Commit (SHA) | `7fd66dfb97b4bd5974640dac3081841c56991e84` (committed 2026-12-06) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Admin / Finance / Ops console starter (Next.js App Router, Tailwind, shadcn/ui, TanStack Table, charts, kanban, users/roles) — base for the admin panel and Command Center |
| Copied | all source/config except upstream repo meta (`.github`, `.husky`, `AGENTS.md`, `CONTRIBUTING.md`, `vercel.json`, `dashboard.png`, og/twitter images); `package-lock.json` kept for reproducible install |

## Changes made by Serveix
`package.json`: `private`, husky `prepare`/`deploy` scripts and `lint-staged` removed, `typecheck` script added. Source files unmodified.

**Important:** this is an English/LTR template with demo data. Before use in Serveix it must be localised to Persian/RTL and ALL demo/sample data (charts, KPIs, users, products) replaced with real data or removed — the master prompt forbids fabricated KPIs/charts.

## Verification (when vendored, 2026-12-07)
`npm ci && npx next build && npm run typecheck` → build succeeds, typecheck clean. (`next-env.d.ts` is git-ignored upstream; run `next build` or `next typegen` once before `tsc`.)

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
