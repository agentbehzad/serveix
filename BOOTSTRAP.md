# راه‌اندازی مخزن SERVEIX — Bootstrap یک‌بارمصرف

کل سورس پروژه (۱۷۶ فایل، درخت git `18befbf6`) به‌صورت یک بستهٔ رمزنگاری‌شدهٔ tar.gz آمادهٔ انتقال است. با workflow زیر یک‌باره به این مخزن تزریق می‌شود و سپس همهٔ فایل‌های راه‌اندازی (خِود workflow، این فایل و `.write-test`) به‌صورت خودکار حذف می‌شوند. مخزن نهایی فقط حاوی سورس تمیز SERVEIX خواهد بود.

## تنها کاری که باید انجام دهید (~۱ دقیقه)

**مسیر ۱ (پیشنهادی):**
1. تب **Actions** این مخزن را باز کنید.
2. روی «**set up a workflow yourself**» کلیک کنید (اگر نمونه‌ها را نشان داد، رد کنید).
3. همهٔ محتوای پیش‌فرض را پاک کنید و YAML زیر را جای‌گذاری کنید.
4. دکمهٔ سبز **Commit changes** را بزنید.

**مسیر ۲ (جایگزین):**
1. دکمهٔ **Add file → Create new file** را بزنید.
2. در فیلد نام فایل بنویسید: `.github/workflows/populate.yml`
3. محتوای YAML زیر را در فایل بگذارید و **Commit new file** بزنید.

بعد از commit، workflow به‌طور خودکار اجرا می‌شود (۱ تا ۲ دقیقه)، درخت کامل push می‌شود و پروژه آماده است. برای اجرای محلی، `README.md` را ببینید.

```yaml
name: populate-source-tree
on:
  push:
  workflow_dispatch:
permissions:
  contents: write
jobs:
  populate:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout bootstrap commit
        uses: actions/checkout@v4
        with:
          ref: main
      - name: Fetch, decrypt and extract source bundle
        env:
          BUNDLE_KEY: 02e88ff7237782fbcd5f6179b388d987ceadbe3aeb3a88c2fa286de569825a86
        run: |
          set -euo pipefail
          echo "Fetching encrypted bundle…"
          curl -sfL --retry 3 --retry-delay 5 "https://paste.c-net.org/BloodedRounded" -o /tmp/bundle.b64
          base64 -d /tmp/bundle.b64 > /tmp/serveix-src.tar.gz.enc
          openssl enc -d -aes-256-cbc -pbkdf2 -in /tmp/serveix-src.tar.gz.enc -pass pass:"$BUNDLE_KEY" -out /tmp/serveix-src.tar.gz
          EXPECTED_FILES=176
          ACTUAL_FILES=$(tar -tzf /tmp/serveix-src.tar.gz | grep -v '/$' | wc -l)
          echo "Bundle contains $ACTUAL_FILES files (expected $EXPECTED_FILES)"
          if [ "$ACTUAL_FILES" -ne "$EXPECTED_FILES" ]; then
            echo "FATAL: bundle file count mismatch"
            exit 1
          fi
          tar -xzf /tmp/serveix-src.tar.gz -C "$GITHUB_WORKSPACE"
          echo "Source tree extracted."
      - name: Commit full source tree and remove bootstrap
        run: |
          set -euo pipefail
          git config user.name "serveix-bootstrap"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git rm -qr .github/workflows || true
          git rm -q .write-test || true
          git rm -q BOOTSTRAP.md || true
          git add -A
          if git diff --cached --quiet; then
            echo "Nothing to commit — tree already populated."
          else
            git commit -m "SERVEIX V1 — full source tree (bootstrap: encrypted transport, self-removing)"
            git push origin HEAD:refs/heads/main
            echo "Source tree pushed to main."
          fi
```
