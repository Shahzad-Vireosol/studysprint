import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddCardForm } from "@/components/AddCardForm";
import { BoxMeter } from "@/components/BoxMeter";
import { CardList } from "@/components/CardList";
import { DeleteDeckButton } from "@/components/DeleteDeckButton";
import { button } from "@/components/ui";
import { getStore } from "@/lib/db";
import { formatCardCount } from "@/lib/format";
import { countByBox } from "@/lib/leitner";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ deckId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const deck = await getStore().getDeck((await params).deckId);
  return { title: deck?.name ?? "Deck not found" };
}

export default async function DeckPage({ params }: Props) {
  const { deckId } = await params;
  const store = getStore();
  const deck = await store.getDeck(deckId);
  if (!deck) notFound();
  const cards = await store.listCards(deck.id);

  return (
    <>
      <Link href="/" className={button.link}>
        All decks
      </Link>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="break-words text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{deck.name}</h1>
          <p className="mt-2 text-lg text-ink-soft">{formatCardCount(cards.length)}</p>
        </div>
        {cards.length > 0 && (
          <Link href={`/decks/${deck.id}/study`} className={`${button.primary} min-h-13 shrink-0 text-lg`}>
            Study this deck
          </Link>
        )}
      </div>

      {cards.length > 0 && (
        <section aria-labelledby="boxes-heading" className="mt-8">
          <h2 id="boxes-heading" className="mb-3 font-bold">
            Where your cards are
          </h2>
          <BoxMeter counts={countByBox(cards)} />
        </section>
      )}

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-labelledby="add-heading">
          <h2 id="add-heading" className="mb-4 text-2xl font-bold">
            Add a card
          </h2>
          <AddCardForm deckId={deck.id} />
        </section>
        <section aria-labelledby="cards-heading">
          <h2 id="cards-heading" className="mb-4 text-2xl font-bold">
            Cards
          </h2>
          <CardList cards={cards} />
        </section>
      </div>

      <section aria-labelledby="delete-heading" className="mt-16 border-t border-edge pt-6">
        <h2 id="delete-heading" className="font-bold">
          Delete this deck
        </h2>
        <p className="mb-4 mt-1 text-ink-soft">Deleting a deck also deletes every card in it.</p>
        <DeleteDeckButton deckId={deck.id} deckName={deck.name} cardCount={cards.length} />
      </section>
    </>
  );
}
