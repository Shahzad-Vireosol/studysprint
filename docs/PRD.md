# StudySprint — Product Requirements

| | |
| --- | --- |
| Owner | Shahzad |
| Status | Shipped: MVP and all three stretch goals |
| Build budget | ~2 hours, one developer |
| Stack | Next.js (App Router) on Vercel, Supabase Postgres, Vitest |

## 1. Problem and users

Students preparing for quizzes and exams need a quick way to drill facts they keep forgetting. Paper flashcards work, but they don't remember which cards you already know, so you waste time re-reading easy cards. StudySprint is a single-user web app where a student creates a deck, adds question/answer cards, and studies them with the Leitner box method: cards you get right come back later, cards you miss come back first. There is no login. Whoever has the URL uses the same decks, which is acceptable for a personal study tool built as a class project.

**Primary user:** a university student revising on a laptop or phone, usually in short 5–10 minute sessions.

## 2. Goals and success measures

| Goal | How we know it's done |
| --- | --- |
| Create and organise material fast | A new user creates a deck and adds a card in under 30 seconds |
| Study the weakest cards first | Study mode always shows lower boxes before higher boxes |
| Trustworthy data | Invalid cards are rejected on the server, not only in the browser |
| Shipped, not just built | Live on Vercel, data in Supabase, `npm test` green |

## 3. User stories

1. As a student, I can create a deck with a name, so I can group cards by subject.
2. As a student, I can see all my decks with how many cards each one has.
3. As a student, I can add a card (front = question, back = answer) to a deck.
4. As a student, I get a clear message when a card is missing a side or is too long.
5. As a student, I can study a deck one card at a time: I see the question, reveal the answer, then mark it **Got it** or **Missed it**.
6. As a student, cards I miss come back before cards I know.
7. As a student, I see a short summary at the end of a session.
8. As a student, I can study comfortably on my phone.

## 4. Leitner rules (exact)

These rules are the contract for `src/lib/leitner.ts` and its tests.

1. There are exactly **5 boxes**, numbered 1 to 5. Every new card starts in **box 1**.
2. **Got it** (correct): the card moves up one box: `box → min(box + 1, 5)`. A card in box 5 stays in box 5.
3. **Missed it** (wrong): the card goes back to **box 1**, whatever box it was in.
4. **Study order:** lowest box first. Inside the same box, the oldest card (earliest `created_at`) comes first. If two cards share both, the lower `id` wins, so the order is always deterministic.
5. **The next card** is the first card in that order among the cards not yet answered in this session.
6. A **session** shows every card in the deck **exactly once**, in the order fixed when the session starts. Moving a card during the session does not re-queue it.
7. Each answer is **saved immediately**. The server reads the card's current box from the database and computes the new box itself; the browser never sends a box number.
8. A box value outside 1–5 is a programming error: the function throws instead of guessing.

## 5. Acceptance criteria

Each line is written so it can be checked by a test or by one click in the browser.

### Decks
- **D1** Creating a deck named `Biology` shows it at the top of the deck list, and it is still there after a page refresh.
- **D2** Saving a deck with an empty or spaces-only name shows `Name is required` and saves nothing.
- **D3** A name longer than 80 characters shows `Name must be 80 characters or fewer`.
- **D4** Each deck in the list shows its card count (`0 cards`, `1 card`, `12 cards`).

### Cards
- **C1** Saving a card with an empty front shows `Front is required`.
- **C2** Saving a card with an empty back shows `Back is required`.
- **C3** A back of 201 characters shows `Back must be 200 characters or fewer`; exactly 200 characters is accepted. Same rule for the front.
- **C4** Leading and trailing spaces are trimmed before checking and saving. `"   "` counts as empty.
- **C5** Length is counted in Unicode code points, the same unit as Postgres `char_length`. `🧠` counts as 1, even though JavaScript's `"🧠".length` is 2.
- **C6** After a successful save the form clears and the new card appears in the deck in box 1. After a failed save, the typed text stays in the form.
- **C7** Validation runs in a server action. Posting invalid data directly still saves nothing (database `check` constraints are a second line of defence).

### Study
- **S1** A card in box 2 answered correctly moves to box 3.
- **S2** A card in box 5 answered correctly stays in box 5.
- **S3** A card in box 4 answered wrong goes to box 1.
- **S4** Given cards in boxes 3, 1, 2, the first card shown is the box-1 card.
- **S5** The question is shown first. The answer appears only after the student flips the card, and the Got it / Missed it buttons appear only after the flip.
- **S6** After the last card, a summary shows `You got X of Y`.
- **S7** Studying a deck with no cards shows `This deck has no cards yet` and a link to add one.
- **S8** After answering, refreshing the deck page shows the card in its new box.

### Security
- **X1** `SUPABASE_SECRET_KEY` is only read in server-only modules; the client bundle never contains it.
- **X2** `.env.local` is git-ignored and never committed. Row level security is on for both tables with no public policies.

## 6. Data model

```sql
decks (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 80),
  created_at  timestamptz default now()
)

cards (
  id          uuid primary key default gen_random_uuid(),
  deck_id     uuid not null references decks(id) on delete cascade,
  front       text not null check (char_length(front) between 1 and 200),
  back        text not null check (char_length(back)  between 1 and 200),
  box         int  not null default 1 check (box between 1 and 5),
  created_at  timestamptz default now()
)
```

- One deck has many cards. Deleting a deck deletes its cards (`on delete cascade`).
- RLS is enabled on both tables with **no policies**, so the public anon key can read nothing. Only server code using the secret key can read or write.
- Full script: `supabase/schema.sql`.

## 7. Architecture and test seams

```
Browser (React)  ──form/server action──▶  src/app/actions.ts  ──▶  src/lib/services.ts  ──▶  DataStore
                                                                    │                       ├─ Supabase (prod)
                                                       pure logic ◀─┘                       └─ in-memory (tests, local demo)
                                          src/lib/leitner.ts   src/lib/validation.ts
```

All tests go through four small seams:

| Seam | Responsibility |
| --- | --- |
| `nextBox(box, result)` | Where a card moves after an answer |
| `studyOrder(cards)` / `nextCard(cards)` | Which card comes next |
| `validateCard(input)` / `validateDeckName(name)` | Trimmed values or field errors with exact messages |
| `services.*(store, ...)` | Use cases tested against an in-memory `DataStore`, no network |

## 8. Decision log

Decisions agreed while scoping (grill session). Rejected recommendations are marked.

| # | Question | Decision |
| --- | --- | --- |
| 1 | Should boxes have review dates (box 1 daily, box 2 every 2 days…)? | **Rejected the recommendation.** No dates. Every session shows all cards, lowest box first. Date scheduling needs a "nothing due today" state and makes the app impossible to demo in one sitting. |
| 2 | Random order inside a box? | **Rejected the recommendation.** Oldest card first. Deterministic order means `nextCard` can be tested without mocking randomness. |
| 3 | How does the student answer? | Self-grade: flip the card, then press Got it / Missed it. No typed answers. |
| 4 | When is a box change saved? | Immediately on each answer, so closing the tab mid-session loses nothing. |
| 5 | Field limits? | Deck name 1–80 characters, card sides 1–200, trimmed. |
| 6 | Edit cards or decks? | Out of scope. Delete deck is a stretch goal. |
| 7 | Login? | None. Single shared space. |
| 8 | Empty deck in study mode? | Friendly empty state with a link to add cards. |

## 9. Out of scope

- Login, accounts, or sharing between users
- Editing decks or cards; deleting cards (deleting a deck is a stretch goal)
- Images, rich text, Markdown, import/export
- Statistics pages, charts, streaks, reminders, notifications
- Spaced-repetition dates or due queues
- Any paid service or API key other than Supabase
- AI features of any kind

## 10. Stretch goals (only after the MVP is live)

- [x] Delete a deck with an "Are you sure?" step
- [x] Show how many cards are in each box, per deck
- [x] GitHub Action that runs `npm test` on every push

## 11. Milestones

| Ticket | Delivers | Depends on |
| --- | --- | --- |
| [01](tickets/01-decks.md) | App skeleton, create deck, list decks (Supabase) | — |
| [02](tickets/02-cards.md) | Add cards with validation | 01 |
| [03](tickets/03-study-mode.md) | Study mode with Leitner boxes | 02 |
| [04](tickets/04-ui-polish.md) | Calm, mobile-friendly UI | 03 |
| [05](tickets/05-deploy.md) | Live on Vercel | 01 |
| [06](tickets/06-stretch.md) | Delete deck, box counts, CI | 04 |
