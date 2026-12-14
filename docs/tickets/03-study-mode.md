# 03 — Study mode with Leitner boxes

**Status:** Done
**Depends on:** 02
**PRD:** stories 5–7, criteria S1–S8, Leitner rules §4

## Goal
Study a deck one card at a time. Correct answers move a card up a box, wrong answers send it back to box 1, and lower boxes come first.

## Scope
- Pure functions in `src/lib/leitner.ts`: `nextBox`, `studyOrder`, `nextCard`.
- `answerCard` service: reads the current box from the store, computes the new box on the server, saves it.
- Page `/decks/[deckId]/study`: shows the front, "Show answer" reveals the back, then Got it / Missed it.
- End-of-session summary: `You got X of Y`, plus how many cards moved up or reset.
- Empty deck → `This deck has no cards yet` with a link back to add cards.

## Acceptance criteria
- [x] S1 Box 2 + correct → box 3.
- [x] S2 Box 5 + correct → stays 5.
- [x] S3 Box 4 + wrong → box 1.
- [x] S4 Boxes 3, 1, 2 → next card is the box-1 card.
- [x] S5 Answer and grading buttons only after the reveal.
- [x] S6 Summary after the last card.
- [x] S7 Empty-deck message.
- [x] S8 New box visible on the deck page after a refresh.

## Tests to write first
- the four required rules above, plus box 1 + wrong stays 1, invalid box throws
- ordering ties by `created_at`, then `id`; input array is not mutated
- service: answer is computed from the stored box, not from the client

## Out of scope
Due dates, scheduling, keyboard-only grading beyond simple shortcuts.
