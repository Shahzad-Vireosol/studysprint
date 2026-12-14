import { MAX_BOX } from "@/lib/leitner";
import type { Card } from "@/lib/types";

/** Newest card first, so the one you just added is at the top. */
export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-edge px-5 py-8 text-center text-ink-soft">
        No cards yet. Your first card will appear here.
      </p>
    );
  }

  return (
    <ol className="index-card divide-y divide-edge">
      {[...cards].reverse().map((card) => (
        <li key={card.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 px-5 py-4">
          <div className="min-w-0">
            <p className="break-words font-semibold">{card.front}</p>
            <p className="mt-1 break-words text-ink-soft">{card.back}</p>
          </div>
          <BoxBadge box={card.box} />
        </li>
      ))}
    </ol>
  );
}

function BoxBadge({ box }: { box: number }) {
  return (
    <div className="flex flex-col items-end gap-1.5 pt-0.5" aria-label={`Box ${box} of ${MAX_BOX}`}>
      <span className="text-sm font-semibold" aria-hidden="true">
        Box {box}
      </span>
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span key={i} className={`h-1.5 w-3 rounded-full ${i < box ? "bg-pen" : "bg-edge"}`} />
        ))}
      </span>
    </div>
  );
}
