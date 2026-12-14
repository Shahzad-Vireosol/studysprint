import Link from "next/link";
import { formatCardCount } from "@/lib/format";
import type { DeckSummary } from "@/lib/types";
import { BoxMeter } from "./BoxMeter";
import { button } from "./ui";

export function DeckTile({ deck }: { deck: DeckSummary }) {
  const hasCards = deck.cardCount > 0;

  return (
    <li className="index-card ruled flex flex-col [--gap:1.75rem] [--head:4.25rem]">
      <div className="flex h-[4.25rem] items-center px-5">
        <h3 className="truncate text-xl font-bold">
          <Link href={`/decks/${deck.id}`} className="rounded-sm hover:text-pen">
            {deck.name}
          </Link>
        </h3>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 px-5 pb-5 pt-[0.45rem]">
        <div className="flex items-start justify-between gap-4">
          <p className="leading-7 text-ink-soft">{formatCardCount(deck.cardCount)}</p>
          {hasCards && <BoxMeter counts={deck.boxCounts} size="compact" />}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {hasCards ? (
            <Link href={`/decks/${deck.id}/study`} className={button.primary}>
              Study
            </Link>
          ) : (
            <Link href={`/decks/${deck.id}`} className={button.primary}>
              Add cards
            </Link>
          )}
          {hasCards && (
            <Link href={`/decks/${deck.id}`} className={button.secondary}>
              Open deck
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}
