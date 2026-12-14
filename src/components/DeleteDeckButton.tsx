"use client";

import { useState, useTransition } from "react";
import { deleteDeckAction } from "@/app/actions";
import { formatCardCount } from "@/lib/format";
import { button, errorText } from "./ui";

type Props = { deckId: string; deckName: string; cardCount: number };

export function DeleteDeckButton({ deckId, deckName, cardCount }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startDeleting] = useTransition();

  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)} className={`${button.secondary} text-danger`}>
        Delete deck
      </button>
    );
  }

  function confirmDelete() {
    setError(null);
    startDeleting(async () => {
      const result = await deleteDeckAction(deckId);
      if (!result.ok) setError(result.message);
    });
  }

  return (
    <div role="group" aria-labelledby="delete-question" className="max-w-xl rounded-md border border-danger/40 bg-stock p-5">
      <p id="delete-question" className="text-lg font-bold">
        Are you sure?
      </p>
      <p className="mt-1 text-pretty text-ink-soft">
        This deletes <strong className="text-ink">{deckName}</strong> and its {formatCardCount(cardCount)}. You
        can&apos;t undo it.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" autoFocus onClick={() => setConfirming(false)} className={button.secondary}>
          Cancel
        </button>
        <button type="button" disabled={pending} onClick={confirmDelete} className={button.danger}>
          {pending ? "Deleting…" : "Yes, delete"}
        </button>
      </div>
      {error && <p className={`${errorText} mt-3`}>{error}</p>}
    </div>
  );
}
