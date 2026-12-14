# How work is tracked

Issue tracker: **local markdown files** in this repo. No Jira, no GitHub Issues.

| What | Where |
| --- | --- |
| Product requirements | `docs/PRD.md` |
| Tickets | `docs/tickets/NN-short-name.md` |
| Reflection | `docs/REFLECTION.md` |

## Ticket lifecycle

1. `Status: Todo` → pick the lowest-numbered ticket whose dependencies are done.
2. Create a branch named after it: `git checkout -b ticket-N`.
3. Plan → tests first (red) → code (green) → run the app by hand.
4. Review `git diff`, commit with a conventional prefix (`feat:`, `fix:`, `test:`, `docs:`, `chore:`, `ci:`).
5. Set `Status: Done`, merge into `main`, push. Vercel redeploys `main` automatically.
