# Source & license — pgledger

| | |
|---|---|
| Upstream repository | https://github.com/pgr0ss/pgledger |
| Commit (SHA) | `4db4417f9d88f29f9430c5fe2b2cf4f1c1447f13` (committed 2026-11-20) |
| License | MIT — see `LICENSE` in this folder (kept unchanged) |
| Serveix module | Wallet & immutable double-entry financial ledger on PostgreSQL (accounts, transfers, entries, idempotency keys, balance checks, reconciliation) — maps to master prompt Ledger accounts (ESCROW, WORKER_PAYABLE, PLATFORM_REVENUE, …) |
| Copied | `pgledger.sql`, `README.md`, `LICENSE`, `examples/`, and its bundled helper `vendor/scoville-pgsql-ulid/` (BSD-3-Clause, Copyright (c) 2021 Scoville — its own LICENSE is kept; source https://github.com/scoville/pgsql-ulid) |

## Changes made by Serveix
None (Go client, docker-compose and CI files not copied). Load order: `vendor/scoville-pgsql-ulid/ulid-to-uuid.sql`, `vendor/scoville-pgsql-ulid/uuid-to-ulid.sql`, then `pgledger.sql`. Amounts are `NUMERIC`; Serveix uses integer Toman, so create accounts with a currency such as `IRT` and only pass integer amounts (enforce in the service layer / a CHECK in the app migration).

## Verification (when vendored, 2026-12-07)
Loaded into an in-process PostgreSQL (PGlite, PG 17 semantics): schema creates; smoke test (gateway→wallet→escrow→platform revenue) balances sum to 0; overdraft on `allow_negative_balance => false` account is rejected. Not run against a full PostgreSQL server (none on this box).

---
مستندات فارسی: این پوشه کپی مستقیم کد متن‌باز بالا (با حفظ مجوز و نام نویسندگان) است و بخشی از پروژه‌ی سرویکس محسوب می‌شود. هرگونه تغییر محلی باید در همین فایل ثبت شود.
