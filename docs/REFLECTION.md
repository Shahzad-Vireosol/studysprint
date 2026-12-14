# Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**

It recommended giving each box a review date (box 1 every day, box 2 every two days, and so on). I said no, because dates add a "nothing due today" state and make the app impossible to demo or grade in one sitting; instead every session goes through the whole deck, lowest box first. I also turned down random order inside a box in favour of oldest-first, so `nextCard` is deterministic and can be tested without mocking randomness.

**2. What did you cut from scope, and why?**

I cut login, editing cards, images and rich text, statistics and streaks, and date-based scheduling. None of them is needed to prove the core loop (create a deck, add cards, study with boxes), and each would have eaten the 2-hour budget; deleting a deck only came back as a stretch goal after the MVP was working.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**

The emoji test failed on my first implementation: I measured length with JavaScript's `.length`, which counts `🧠` as 2, while Postgres `char_length` counts it as 1, so the app would have rejected text the database accepts. I switched to counting code points (`Array.from(text).length`). In the browser I also hit `store.getCard is not a function`: the dev server kept an old store object across hot reloads. I fixed the root cause (cache the data, rebuild the methods) and added a regression test for it.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**

CLAUDE.md is context about *this* project that loads in every session: the stack, the commands, and constraints like "secret key is server-only" and "max 200 characters". A skill like tdd is a reusable *procedure* that loads only when the task calls for it and works in any repo: it says how to work (failing test, then code, then refactor), not what this project is.

**5. Why must .env.local never be committed, and where do the keys live in production?**

The secret key bypasses row level security, so anyone who sees it can read, change or delete every row, and git history keeps it even after the file is deleted (the only fix is rotating the key). In production the keys live in Vercel → Project → Settings → Environment Variables, which are injected into server code at runtime and never sent to the browser.
