# 04 — Polished, mobile-friendly UI

**Status:** Todo
**Depends on:** 03
**PRD:** story 8, criteria S5

## Goal
Make StudySprint feel like a calm study app rather than a form demo, built with the frontend-design skill.

## Visual direction
- Warm off-white paper background, deep ink text, **one** strong accent colour (ballpoint-ink blue) used only for primary actions and progress.
- The study card is a real 3×5 index card: faint blue rules and a red header line on the question side, a blank back for the answer, 5:3 proportions on wide screens.
- One typeface, Atkinson Hyperlegible Next (designed for legibility), at a clear scale. New package: `@fontsource-variable/atkinson-hyperlegible-next` (self-hosted, no Google Fonts call at build time).
- Study mode: one big readable card in the centre that **flips** to show the answer, with clear **Got it** / **Missed it** buttons underneath.
- Every grading button says what it will do (`Back to box 1`, `Up to box 3`), so the Leitner rule is visible while studying.

## Components
`SiteHeader`, `CreateDeckForm`, `DeckTile`, `AddCardForm` (with live character counters), `CardList`, `FlipCard`, `StudySession`, `SessionSummary`.

## Acceptance criteria
- [ ] Usable at 375px wide: no horizontal scroll, buttons at least 44px tall.
- [ ] Flip animation respects `prefers-reduced-motion`.
- [ ] Keyboard: Space flips the card, `1` = Missed it, `2` = Got it.
- [ ] Visible focus styles on every interactive element; colour contrast meets WCAG AA.
- [ ] No behaviour changes: all existing tests still pass.

## Out of scope
Dark mode, theming, animations beyond the flip and small transitions.
