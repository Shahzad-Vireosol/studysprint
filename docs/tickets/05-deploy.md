# 05 — Deploy to Vercel

**Status:** Todo
**Depends on:** 01 only (deploy early; every later push to `main` redeploys)

## Goal
StudySprint is live on a public `*.vercel.app` URL, reading and writing the Supabase database.

## Steps
1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Push `main` to GitHub (public repo `studysprint`).
3. Vercel → Add New → Project → import the repo; framework preset Next.js.
4. Add environment variables `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (Production + Preview).
5. Deploy, open the URL, create a deck and confirm it appears in Supabase → Table editor.

## Acceptance criteria
- [ ] Live URL loads and creating a deck persists across refreshes.
- [ ] `npm run build` passes locally before pushing.
- [ ] No secret in the repo: `git log -p | grep sb_secret_` finds nothing.
- [ ] README documents the deploy steps and the two environment variables.

## Out of scope
Custom domain, preview-environment databases.
