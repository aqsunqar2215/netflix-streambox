# DEBUG.md

Verified on: **2026-02-15**
Project path: `c:\Users\Nitro\Desktop\netflix`

This file contains only methods that were executed and observed to work.

## Runtime: Next.js App (Node.js)

### 1) Lint
- Command:
```bash
npm run lint
```
- Observed output:
```text
> netflix@0.1.0 lint
> eslint
```
- Result: Passed with zero errors/warnings.

### 2) Production build
- Command:
```bash
npm run build
```
- Observed output (excerpt):
```text
✓ Compiled successfully
✓ Generating static pages ... (13/13)
Route (app): /, /login, /signup, /browse, /watch/[slug], /api/*
ƒ Proxy (Middleware)
```
- Result: Build succeeded.

### 3) Automated start/stop loop via Playwright webServer
- Command:
```bash
npm run e2e
```
- Observed output:
```text
Running 1 test using 1 worker
ok 1 [chromium] › e2e\auth-and-watch.spec.ts
1 passed
```
- Result: Playwright started app server, executed test, and completed successfully.

## Runtime: Supabase (remote project `ipjaknxiaczkwqibdzfg`)

### 1) Apply DB schema
- Tool call: `apply_migration` with migration name `netflix_core_schema`
- Observed output:
```json
{"success":true}
```
- Result: `nf_users`, `nf_profiles`, `nf_titles`, `nf_my_list`, policies, and RPC functions created.

### 2) Seed catalog data
- Tool call: SQL `insert ... on conflict` into `public.nf_titles`
- Verification query:
```sql
select count(*) as title_count from public.nf_titles;
```
- Observed output:
```json
[{"title_count":8}]
```
- Result: Seed succeeded (8 titles).

### 3) Verify auth RPC functions
- Verification query:
```sql
select public.nf_register('diagnostic.user2@example.com', 'StrongPass123!', 'Diagnostic User');
select public.nf_login('diagnostic.user2@example.com', 'StrongPass123!');
```
- Observed output (excerpt):
```json
{"id":"f0b98e71-28a5-407b-ac65-5d5510009f85","email":"diagnostic.user2@example.com","full_name":"Diagnostic User"}
```
- Result: Registration and login RPCs work.

## Runtime: Playwright E2E

### 1) Browser install
- Command:
```bash
npx playwright install chromium
```
- Result: Completed successfully.

### 2) Critical user flow test
- Command:
```bash
npm run e2e
```
- Scenario verified:
1. Signup
2. Browse catalog
3. Open watch page
4. Logout
5. Login
- Observed output:
```text
Running 2 tests using 1 worker
ok e2e\auth-and-watch.spec.ts
ok e2e\internal-services.spec.ts
2 passed
```

### 3) Internal services smoke test
- File: `e2e/internal-services.spec.ts`
- Verified endpoints:
  - `GET /api/auth/me` (unauthorized/authorized)
  - `POST /api/auth/register`
  - `POST /api/auth/login` (wrong + correct password)
  - `POST /api/auth/logout`
  - `GET /api/titles`
  - `GET|POST|DELETE /api/my-list`
- Result: Passed.

## Notes
- Port cleanup method verified when needed:
```bash
npx kill-port 3000 3001 3002
```
- Lock cleanup method verified:
```bash
npx rimraf .next/dev/lock
```

## Supabase health checks
- Advisors queried:
  - `get_advisors(type=security)`
  - `get_advisors(type=performance)`
- Result:
  - No immediate runtime-breaking issues for current app flow.
  - Several warnings remain (mostly inherited from pre-existing tables/functions in the shared project), and one relevant security warning for permissive RLS on `nf_my_list`.
