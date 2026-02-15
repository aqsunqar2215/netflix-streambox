# AGENTS.md

## Project Goal
Build and maintain an end-to-end Netflix-like web app with:
- cinematic frontend UX/UI
- Supabase-backed persistence and auth RPCs
- registration/login/logout flow
- protected catalog and watch experience
- deterministic Playwright E2E coverage

## Active Stack
- `Next.js 16` (App Router, TypeScript)
- `Supabase Postgres` (`nf_*` tables + RPC functions)
- `jose` for signed HTTP-only session cookies
- `Playwright` for E2E automation

## Mandatory Workflow
Follow `autonomous-feedback-loop` principles:
1. Verify commands by running them.
2. Document only proven workflows.
3. Keep a reproducible debug/test loop in `DEBUG.md`.

## Runtime Commands
- Install deps: `npm install`
- Dev server: `npm run dev`
- Lint: `npm run lint`
- Production build: `npm run build`
- E2E suite: `npm run e2e`
- Install browser for E2E: `npx playwright install chromium`

## Required Environment Variables
Set in `.env.local`:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SESSION_SECRET`

## Engineering Rules
- Do not claim success without executed evidence.
- Keep auth and debug-only utilities safe for development only.
- Prefer deterministic scripts over manual steps.

## Deliverables
- Running fullstack app (frontend + backend on Supabase)
- `DEBUG.md` with verified run/test/debug commands
- E2E tests passing locally
