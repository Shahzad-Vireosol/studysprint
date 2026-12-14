# StudySprint

[![CI](https://github.com/Shahzad-Vireosol/studysprint/actions/workflows/ci.yml/badge.svg)](https://github.com/Shahzad-Vireosol/studysprint/actions/workflows/ci.yml)

Flashcards that bring back the cards you keep missing.

Create a deck, add question/answer cards, and study them with the **Leitner box** method: a card you get right moves up a box (max 5) and waits longer; a card you miss drops back to box 1 and comes back first.

**Stack:** Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Supabase Postgres · Vitest · Vercel

## Features

- **Decks**: create a deck, see every deck with its card count and how many cards sit in each box.
- **Cards**: add a front (question) and back (answer); validated on the server, max 200 characters each, with live counters.
- **Study mode**: a 3×5 index card flips to show the answer; *Got it* moves it up a box, *Missed it* sends it to box 1. Lowest box first, oldest card first within a box. Keyboard: `Space` flip, `1` missed, `2` got it.
- **Session summary**: score, how many cards moved, and which cards are first up next time.
- **Delete a deck** with an "Are you sure?" step (cards are removed with it).
- Works on a 375px phone screen, respects reduced motion, visible focus states, WCAG AA contrast.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Without Supabase keys, `npm run dev` uses a temporary in-memory store so you can click around (a banner says so, and data resets when the server restarts). To use the real database, create `.env.local`:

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

## How it's built

```
Browser ──▶ server actions (src/app/actions.ts) ──▶ services (src/lib/services.ts) ──▶ DataStore
                                                        │                               ├─ Supabase (production)
                                         pure logic ◀───┘                               └─ in-memory (tests, local demo)
                          src/lib/leitner.ts · src/lib/validation.ts
```

- **Pure logic** has no database or React: `nextBox`, `studyOrder`, `nextCard`, `countByBox`, `validateCard`, `validateDeckName`.
- **Services** take the store as an argument, so every use case is tested against the in-memory store with no network.
- **The server decides the box.** The browser only sends "correct" or "wrong"; the new box is computed from the box stored in the database.
- **Defence in depth:** server-side validation, Postgres `check` constraints, and row level security with no public policies.

## Tests

`npm test` runs 55 tests in 5 files:

| File | Covers |
| --- | --- |
| `src/lib/leitner.test.ts` | Box moves (2→3, 5 stays 5, 4→1 on wrong), study order and tie-breaks, `nextCard`, `countByBox` |
| `src/lib/validation.test.ts` | Required fields, 200/201 boundaries, trimming, emoji length, deck names |
| `src/lib/services.test.ts` | Create deck, add card, answer card (server-side box), delete deck, per-box counts |
| `src/lib/db/memory-store.test.ts` | Data survives a hot reload; stored cards can't be mutated by callers |
| `src/lib/format.test.ts` | `0 cards` / `1 card` / `12 cards` |

CI (`.github/workflows/ci.yml`) runs lint, tests and a production build on every push and pull request.

## Deploy

1. **Database:** Supabase → SQL Editor → paste `supabase/schema.sql` → Run. It creates `decks` and `cards` with check constraints and turns on row level security with no public policies.
2. **Code:** push `main` to GitHub.
3. **Vercel:** Add New → Project → import the repo (preset: Next.js).
4. **Environment variables** (Production and Preview): `SUPABASE_URL`, `SUPABASE_SECRET_KEY`.
5. **Deploy.** Every later push to `main` redeploys automatically.

If saving fails on Vercel but works locally, the environment variables are missing or misspelled. Fix them, then redeploy (existing deployments don't pick up new variables).

## Project docs

| Document | |
| --- | --- |
| [PRD](docs/PRD.md) | Problem, user stories, testable acceptance criteria, exact Leitner rules, data model, out of scope |
| [Tickets](docs/tickets/) | Six vertical slices, each with dependencies and acceptance criteria |
| [Reflection](docs/REFLECTION.md) | Answers to the five reflection questions |
| [Workflow](docs/workflow.md) | Branch-per-ticket process and commit conventions |
