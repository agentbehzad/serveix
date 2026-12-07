# Source & license — OpenAI Guardrails (TypeScript)

| | |
|---|---|
| Upstream repository | https://github.com/openai/openai-guardrails-js |
| Commit (SHA) | `db61838fe1254317981c43b2f0e8a7920eb8d9ce` (committed 2026-12-07) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | AI agents with guardrails & evals: PII, moderation, jailbreak, prompt-injection, secret-key, URL, keyword, topical-alignment checks + eval harness (master prompt: AI Systems, Guardrails, Evals) |
| Copied | `src/` (incl. unit tests), `LICENSE`, `tsconfig.json`, `vitest.config.ts` |

## Changes made by Serveix
`package.json` trimmed (changesets/docs/biome tooling removed, `private`, `main` → `src/index.ts`); vitest coverage config removed. Three upstream tests tied to upstream CI/publishing (`tests/publish-workflow.test.ts`, `src/__tests__/integration/sdk-compat.test.ts`, `sdk-migration-feedback.test.ts`) not copied. Source files unmodified. LLM-based checks use the OpenAI SDK; point it at the Z.ai OpenAI-compatible endpoint via `ZAI_BASE_URL`/`ZAI_API_KEY`.

## Verification (when vendored, 2026-12-07)
`npm install && npm run typecheck && npm test` → 868 tests pass (40 files).

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
