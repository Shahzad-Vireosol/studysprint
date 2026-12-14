# 06 — Stretch: delete deck, box counts, CI

**Status:** Done
**Depends on:** 04
**PRD:** §10 stretch goals

## Scope
1. **Delete a deck** with an "Are you sure?" step. The first click asks; only the second, explicit click deletes. Cards go with it (`on delete cascade`).
2. **Box counts per deck**: the deck list and deck page show how many cards sit in each of boxes 1–5.
3. **CI**: a GitHub Action that runs `npm ci`, `npm run lint`, `npm test` and `npm run build` on every push and pull request.

## Acceptance criteria
- [x] Clicking Delete shows `Are you sure?` with Cancel and Yes, delete; Cancel changes nothing.
- [x] After deleting, the deck and its cards are gone (service test with the in-memory store).
- [x] `countByBox` returns five numbers that add up to the card count (unit test).
- [x] The Actions tab on GitHub shows a green run for the latest push.
