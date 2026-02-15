# Streambox (Netflix-like Demo)

Fullstack streaming demo with:
- Next.js App Router frontend
- Supabase Postgres backend
- registration/login/logout
- protected browse/watch pages
- Playwright E2E flow

## Stack
- Next.js 16 + TypeScript
- Supabase (`nf_*` tables + RPC auth functions)
- `jose` for signed HTTP-only session cookies
- Playwright for E2E

## Environment
Create `.env.local`:

```env
SUPABASE_URL=...
SUPABASE_ANON_KEY=...
SESSION_SECRET=...
```

## Run

```bash
npm install
npm run dev
```

App routes:
- `/` landing
- `/signup` registration
- `/login` login
- `/browse` protected catalog
- `/watch/[slug]` protected player page

## Quality checks

```bash
npm run lint
npm run build
npx playwright install chromium
npm run e2e
```

## Supabase SQL artifacts
- Schema migration: `supabase/migrations/20260215_netflix_core_schema.sql`
- Seed script: `supabase/seed_netflix_titles.sql`

## Verified debug workflow
See `DEBUG.md` for executed and verified commands/results.
