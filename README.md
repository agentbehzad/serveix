# SERVEIX | سرویکس

**بازارگاه هوشمند خدمات نظافت خانگی — تهران**
AI-native home-services marketplace (Persian RTL)

SERVEIX یک پلتفرم فول‌استک برای مدیریت چرخهٔ کامل کسب‌وکار خدمات نظافت است:

> جذب مشتری ← ثبت سفارش مکالمه‌ای با AI ← قیمت‌گذاری شفاف ← پرداخت ← تخصیص متصدی ← اجرا ← کنترل کیفیت با بینایی ماشین ← تأیید مشتری ← تسویه ← بازخورد

این مخزن **وب‌سایت معرفی نیست** — یک Marketplace عملیاتی است با دیتابیس واقعی، ماشین وضعیت سفارش، دفتر مالی تغییرناپذیر، احراز هویت OTP، کنترل دسترسی نقش‌محور و هشت ایجنت هوش مصنوعی.

## وضعیت کیفیت

| بررسی | نتیجه |
|---|---|
| تست دود چرخهٔ کسب‌وکار (۴۳ گام) | ✅ ۴۳/۴۳ |
| تست‌های واحد (Vitest) | ✅ ۵۰/۵۰ |
| TypeScript strict | ✅ ۰ خطا |
| ESLint (next/core-web-vitals) | ✅ ۰ خطا و هشدار |

## معماری

- **Modular Monolith** — Next.js 14 (App Router) + TypeScript strict: ۵۹ API route و ۱۵ صفحه
- **دیتابیس** — Prisma + SQLite (توسعه/پیش‌نمایش) ↔ PostgreSQL (پروداکشن)
- **AI** — ۸ ایجنت روی Z.AI GLM با fallback قطعی برای هر ایجنت
- **احراز هویت** — OTP (SMS console در توسعه) + JWT (jose) در کوکی httpOnly + RBAC
- **پرداخت** — Provider registry + درگاه Mock (زرین‌پال/نت‌پی در مسیر اداپتر)
- **ذخیره‌سازی** — درایور local با URL های امضاشده HMAC + درایور S3/MinIO

## هشت ایجنت هوش مصنوعی

| ایجنت | مدل | وظیفه |
|---|---|---|
| Intake | GLM | فهم پیام فارسی مشتری، استخراج ساختاریافته، پرسش برای اطلاعات ناقص |
| Pricing | GLM | توضیح شفاف قیمت (اعداد همیشه از موتور قطعی) |
| Assignment | قطعی | رتبه‌بندی متصدیان: rating×10 + min(jobs,100)×0.2 −50(بی‌مهارت) −20(خارج منطقه) |
| Quality Control | GLM Flash | مقایسه عکس قبل/بعد؛ NEEDS_HUMAN در شواهد ناکافی |
| Support | چندوجهی | پاسخ فارسی + تشخیص ارجاع به انسان |
| Feedback | GLM | تحلیل نظرات (هرگز امتیاز متصدی را مستقیم تغییر نمی‌دهد) |
| Growth | GLM | تولید محتوای بازاریابی — انتشار منوط به تأیید انسانی |
| Admin Assistant | GLM | گزارش روزانه از متریک‌های واقعی + پیشنهاد اقدام |

هر فراخوانی: JSON mode → اعتبارسنجی Zod → retry/timeout → ثبت در AiLog (تأخیر، توکن، هزینه). بدون کلید AI → حالت قطعی جایگزین با برچسب FALLBACK.

## چرخه سفارش (ماشین وضعیت)

```
DRAFT → PRICED → AWAITING_PAYMENT → PAID → ASSIGNING → ASSIGNED →
IN_PROGRESS → QUALITY_CHECK → AWAITING_CUSTOMER_APPROVAL → COMPLETED
                ↘ CANCELLED / DISPUTED → RESOLVED
```

- هر گذار سمت سرور اعتبارسنجی و در OrderEvent ثبت می‌شود
- تسویه دقیقاً یک‌بار به‌ازای سفارش (قید یکتا در دیتابیس)

## راه‌اندازی محلی

```bash
npm install
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run dev               # http://localhost:3000
```

### حساب‌های آزمایشی (seed)

| نقش | شماره | OTP |
|---|---|---|
| مدیر | 09120000000 | 1234 |
| مشتری | 09121111111 | 1234 |
| متصدی | 09122222222 | 1234 |

> کد ثابت OTP فقط در حالت توسعه و SMS_PROVIDER=console فعال است.

## تست

```bash
npm test                                        # ۵۰ تست واحد
npx prisma migrate reset --force && npm run smoke   # ۴۳ گام چرخهٔ کامل
```

## استقرار (Docker)

```bash
docker compose up -d --build
 docker compose exec app npx prisma migrate deploy
```

- `docker-compose.yml`: PostgreSQL + MinIO + اپلیکیشن
- `Dockerfile`: بیلد standalone چندمرحله‌ای
- کرون روزانه (گزارش + انقضای آفرها): `npm run cron:daily`

## امنیت

- RBAC سمت سرور در هر endpoint + middleware لبه
- OTP با rate-limit (۵/ساعت به‌ازای شماره) + انقضای ۵ دقیقه
- کوکی httpOnly + SameSite=Lax
- Zod روی همه ورودی‌ها + `Idempotency-Key` برای عملیات مالی
- URL های ذخیره‌سازی امضاشده HMAC با انقضای ۱۵ دقیقه + کنترل IDOR
- AuditLog برای تصمیمات ادمین و تسویه‌ها

## متغیرهای محیطی

`.env.example` را ببینید. کلیدهای اصلی: `DATABASE_URL`, `ZAI_API_KEY`, `ZAI_BASE_URL`, `ZAI_MODEL_REASONING`, `ZAI_MODEL_MULTIMODAL`, `NEXTAUTH_SECRET`. بدون `ZAI_API_KEY` در محیط مدیریت‌شده از `z-ai-web-dev-sdk` استفاده می‌شود؛ نبود هر دو → fallback قطعی.

## English Quickstart

SERVEIX is an AI-native home-cleaning marketplace for Tehran (Persian RTL) built with Next.js 14 (App Router), TypeScript strict, Prisma (SQLite/PostgreSQL), 8 AI agents (Z.AI GLM, deterministic fallbacks), OTP auth + JWT httpOnly cookies, server-side RBAC, mock payment provider, and HMAC-signed local/S3 storage. Quality: 43/43 smoke steps, 50/50 unit tests, 0 TS/ESLint errors. Run: `npm install && cp .env.example .env && npm run db:migrate && npm run db:seed && npm run dev`. Deploy: `docker compose up -d --build`.

## وضعیت این مخزن (bootstrap)

درخت کامل سورس (۱۷۶ فایل) هنوز به‌صورت خودکار تزریق نشده است — راهنمای یک‌قدمی در [`BOOTSTRAP.md`](BOOTSTRAP.md) آمده است.
