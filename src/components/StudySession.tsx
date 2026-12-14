"use client";

import { useEffect, useEffectEvent, useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { nextBox, nextCard, type Answer } from "@/lib/leitner";
import type { Card } from "@/lib/types";
import { FlipCard } from "./FlipCard";
import { SessionSummary, type SessionResult } from "./SessionSummary";
import { button, errorText } from "./ui";

type Props = { deckId: string; cards: Card[]; round: number };

export function StudySession({ deckId, cards, round }: Props) {
  // Snapshot the deck when the session starts: answering a card must not re-queue it.
  const [deck] = useState(cards);
  const [results, setResults] = useState<SessionResult[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  const answered = new Set(results.map((r) => r.cardId));
  const card = nextCard(deck, answered);

  function grade(answer: Answer) {
    if (!card || !flipped || saving) return;
    setError(null);
    startSaving(async () => {
      const response = await answerCardAction(card.id, answer);
      if (!response.ok) {
        setError(response.message);
        return;
      }
      setResults((prev) => [
        ...prev,
        { cardId: card.id, front: card.front, answer, from: response.from, to: response.to },
      ]);
      setFlipped(false);
    });
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (!card || event.metaKey || event.ctrlKey || event.altKey) return;
    // Let focused buttons and links handle Space/Enter themselves.
    if (event.target instanceof Element && event.target.closest("button, a, input, textarea")) {
      if (event.key === " " || event.key === "Enter") return;
    }
    if (event.key === " ") {
      event.preventDefault();
      setFlipped((f) => !f);
    } else if (event.key === "1") {
      grade("wrong");
    } else if (event.key === "2") {
      grade("correct");
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!card) return <SessionSummary deckId={deckId} round={round} results={results} />;

  const progress = (results.length / deck.length) * 100;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-baseline justify-between text-ink-soft">
        <p>
          Card <span className="font-semibold text-ink">{results.length + 1}</span> of {deck.length}
        </p>
        <p>{results.filter((r) => r.answer === "correct").length} right so far</p>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-edge" role="progressbar" aria-label="Session progress" aria-valuenow={results.length} aria-valuemin={0} aria-valuemax={deck.length}>
        <div className="h-full rounded-full bg-pen transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-6">
        <FlipCard key={card.id} front={card.front} back={card.back} box={card.box} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      </div>

      <div className="mt-6 min-h-[4.5rem]">
        {flipped ? (
          <div className="grid grid-cols-2 gap-3">
            <button type="button" disabled={saving} onClick={() => grade("wrong")} className={`${button.secondary} min-h-[4.5rem] flex-col gap-0 text-lg`}>
              Missed it
              <span className="text-sm font-normal text-ink-soft">Back to box 1</span>
            </button>
            <button type="button" disabled={saving} onClick={() => grade("correct")} className={`${button.primary} min-h-[4.5rem] flex-col gap-0 text-lg`}>
              Got it
              <span className="text-sm font-normal text-white/85">
                {card.box === nextBox(card.box, "correct") ? `Stays in box ${card.box}` : `Up to box ${nextBox(card.box, "correct")}`}
              </span>
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setFlipped(true)} className={`${button.primary} min-h-[4.5rem] w-full text-lg`}>
            Show answer
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className={`${errorText} mt-3 text-center`}>
          {error}
        </p>
      )}
      <p className="mt-6 hidden text-center text-sm text-ink-soft sm:block">
        Keyboard: <Kbd>Space</Kbd> flips the card, <Kbd>1</Kbd> Missed it, <Kbd>2</Kbd> Got it
      </p>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="rounded border border-edge bg-stock px-1.5 py-0.5 font-sans text-xs font-semibold text-ink">{children}</kbd>;
}
