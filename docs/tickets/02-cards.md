# 02 — Add cards to a deck, with validation

**Status:** Done
**Depends on:** 01
**PRD:** stories 3–4, criteria C1–C7

## Goal
Open a deck, add question/answer cards, and see them listed. Bad input is rejected by the server with exact messages.

## Scope
- `validateCard({ front, back })` returning trimmed values or field errors.
- `addCard` service + server action; the action re-validates even though the form also limits length.
- Deck page `/decks/[deckId]`: deck name, add-card form, list of cards with their box.
- Unknown or malformed deck id → 404 page.

## Acceptance criteria
- [x] C1 Empty front → `Front is required`.
- [x] C2 Empty back → `Back is required`.
- [x] C3 201-character back → `Back must be 200 characters or fewer`; 200 accepted (same for front).
- [x] C4 Spaces are trimmed; `"   "` is empty.
- [x] C5 An emoji counts as one character.
- [x] C6 Form clears on success, keeps text on failure; new card shows in box 1.
- [x] C7 Posting invalid data straight to the action saves nothing.

## Tests to write first
- every message above, the 200/201 boundary for both sides, trimming, emoji length
- service: card saved in box 1 with trimmed text; card for a missing deck is rejected

## Out of scope
Editing or deleting cards, rich text, images.
