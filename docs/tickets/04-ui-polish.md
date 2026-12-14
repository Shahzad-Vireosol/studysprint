# 04 — Polished, mobile-friendly UI

**Status:** Todo
**Depends on:** 03
**PRD:** story 8, criteria S5

## Goal
Make StudySprint feel like a calm study app rather than a form demo, built with the frontend-design skill.

## Visual direction
- Warm off-white paper background, deep ink text, **one** strong accent colour (persimmon orange) used only for primary actions and progress.
- Editorial serif for headings, clean sans for body text.
- Study mode: one big readable card in the centre that **flips** to show the answer, with clear **Got it** / **Missed it** buttons underneath.
- Leitner boxes visualised as five small stacked bars so you can see a deck's progress at a glance.

## Components
`SiteHeader`, `CreateDeckForm`, `DeckTile`, `BoxMeter`, `AddCardForm` (with live character counters), `CardList`, `FlipCard`, `StudySession`, `SessionSummary`, `SubmitButton`.

## Acceptance criteria
- [ ] Usable at 375px wide: no horizontal scroll, buttons at least 44px tall.
- [ ] Flip animation respects `prefers-reduced-motion`.
- [ ] Keyboard: Space flips the card, `1` = Missed it, `2` = Got it.
- [ ] Visible focus styles on every interactive element; colour contrast meets WCAG AA.
- [ ] No behaviour changes: all existing tests still pass.

## Out of scope
Dark mode, theming, animations beyond the flip and small transitions.
