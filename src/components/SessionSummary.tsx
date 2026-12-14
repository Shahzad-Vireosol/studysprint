import Link from "next/link";
import type { Answer } from "@/lib/leitner";
import { button } from "./ui";

export type SessionResult = { cardId: string; front: string; answer: Answer; from: number; to: number };

function cards(n: number): string {
  return `${n} ${n === 1 ? "card" : "cards"}`;
}

type Props = { deckId: string; round: number; results: SessionResult[] };

export function SessionSummary({ deckId, round, results }: Props) {
  const correct = results.filter((r) => r.answer === "correct");
  const missed = results.filter((r) => r.answer === "wrong");

  return (
    <div className="index-card mx-auto max-w-2xl overflow-hidden">
      <div className="flex h-14 items-center border-b-2 border-margin px-6">
        <h2 className="font-bold">Session complete</h2>
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-4xl font-extrabold tracking-tight sm:text-5xl" role="status">
          You got {correct.length} of {results.length}
        </p>
        <p className="mt-3 text-lg text-ink-soft">
          {cards(correct.length)} moved up a box. {cards(missed.length)} went back to box 1.
        </p>

        {missed.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold">Back in box 1, first up next time</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft">
              {missed.map((r) => (
                <li key={r.cardId} className="break-words">
                  {r.front}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/decks/${deckId}/study?round=${round + 1}`} className={button.primary}>
            Study again
          </Link>
          <Link href={`/decks/${deckId}`} className={button.secondary}>
            Back to deck
          </Link>
        </div>
      </div>
    </div>
  );
}
