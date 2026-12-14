# StudySprint

Flashcards that bring back the cards you keep missing.

Create a deck, add question/answer cards, and study them with the **Leitner box** method: a card you get right moves up a box (max 5) and waits longer; a card you miss drops back to box 1 and comes back first.

**Stack:** Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Supabase Postgres · Vitest · Vercel

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Without Supabase keys, `npm run dev` uses a temporary in-memory store so you can click around (data resets when the server restarts). To use the real database, create `.env.local`:

```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SECRET_KEY=sb_secret_...
```

`.env.local` is git-ignored. The secret key is only read in server-only modules (`src/lib/db`), never in the browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm test` | Vitest unit and service tests |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run build` | Production build |

## Deploy

1. **Database:** Supabase → SQL Editor → paste `supabase/schema.sql` → Run. It creates `decks` and `cards` with check constraints and turns on row level security with no public policies.
2. **Code:** push `main` to GitHub.
3. **Vercel:** Add New → Project → import the repo (preset: Next.js).
4. **Environment variables** (Production and Preview): `SUPABASE_URL`, `SUPABASE_SECRET_KEY`.
5. **Deploy.** Every later push to `main` redeploys automatically.

If saving fails on Vercel but works locally, the environment variables are missing or misspelled. Fix them, then redeploy (existing deployments don't pick up new variables).
