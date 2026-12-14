# 01 — App skeleton, create a deck, list decks

**Status:** Done
**Depends on:** nothing
**PRD:** stories 1–2, criteria D1–D4, X1–X2

## Goal
A running Next.js app where I can type a deck name, save it to Supabase, and see it in a list. This is the first vertical slice: screen → server action → database.

## Scope
- Next.js App Router + TypeScript + Tailwind + ESLint + Vitest scaffold.
- `supabase/schema.sql` with both tables and RLS enabled.
- Server-only Supabase client that reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`.
- A `DataStore` interface with a Supabase implementation and an in-memory one (used by tests and by `npm run dev` before keys exist).
- `validateDeckName` + `createDeck` service + server action.
- Home page: create-deck form and deck list (newest first) with card counts.

## Acceptance criteria
- [x] D1 Creating `Biology` shows it at the top of the list and it survives a refresh.
- [x] D2 Empty or spaces-only name → `Name is required`, nothing saved.
- [x] D3 81 characters → `Name must be 80 characters or fewer`.
- [x] D4 Each deck shows `0 cards` / `1 card` / `N cards`.
- [x] `npm test`, `npm run lint` and `npm run build` pass.

## Tests to write first
- deck name: empty, spaces-only, 80 accepted, 81 rejected, trimmed
- service: `createDeck` saves a trimmed name; invalid name saves nothing

## Out of scope
Cards, study mode, styling beyond readable defaults.
