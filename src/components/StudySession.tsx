"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { nextCard, type Answer } from "@/lib/leitner";
import type { Card } from "@/lib/types";

type Result = { cardId: string; answer: Answer; from: number; to: number };

type Props = { deckId: string; cards: Card[]; round: number };

export function StudySession({ deckId, cards, round }: Props) {
  // Snapshot the deck when the session starts: answering a card must not re-queue it.
  const [deck] = useState(cards);
  const [results, setResults] = useState<Result[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  const answered = new Set(results.map((r) => r.cardId));
  const card = nextCard(deck, answered);

  function grade(answer: Answer) {
    if (!card) return;
    setError(null);
    startSaving(async () => {
      const response = await answerCardAction(card.id, answer);
      if (!response.ok) {
        setError(response.message);
        return;
      }
      setResults((prev) => [...prev, { cardId: card.id, answer, from: response.from, to: response.to }]);
      setRevealed(false);
    });
  }

  if (!card) {
    const correct = results.filter((r) => r.answer === "correct").length;
    return (
      <div className="mt-8 rounded border border-stone-200 bg-white p-6 text-center">
        <p className="text-2xl font-semibold">
          You got {correct} of {results.length}
        </p>
        <p className="mt-2 text-stone-600">
          {correct} moved up a box · {results.length - correct} back to box 1
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href={`/decks/${deckId}/study?round=${round + 1}`} className="rounded bg-stone-900 px-4 py-2 text-white">
            Study again
          </Link>
          <Link href={`/decks/${deckId}`} className="rounded border border-stone-300 px-4 py-2">
            Back to deck
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="text-sm text-stone-600">
        Card {results.length + 1} of {deck.length} · Box {card.box}
      </p>
      <div className="mt-3 rounded border border-stone-200 bg-white p-8 text-center">
        <p className="text-xl font-medium">{card.front}</p>
        {revealed && <p className="mt-6 border-t border-stone-200 pt-6 text-lg text-stone-700">{card.back}</p>}
      </div>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      <div className="mt-4 flex justify-center gap-3">
        {!revealed ? (
          <button type="button" onClick={() => setRevealed(true)} className="rounded bg-stone-900 px-4 py-2 text-white">
            Show answer
          </button>
        ) : (
          <>
            <button type="button" disabled={saving} onClick={() => grade("wrong")} className="rounded border border-stone-300 px-4 py-2">
              Missed it
            </button>
            <button type="button" disabled={saving} onClick={() => grade("correct")} className="rounded bg-stone-900 px-4 py-2 text-white">
              Got it
            </button>
          </>
        )}
      </div>
    </div>
  );
}
