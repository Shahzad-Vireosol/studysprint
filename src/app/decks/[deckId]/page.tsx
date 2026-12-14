import Link from "next/link";
import { notFound } from "next/navigation";
import { AddCardForm } from "@/components/AddCardForm";
import { getStore } from "@/lib/db";
import { formatCardCount } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function DeckPage({ params }: { params: Promise<{ deckId: string }> }) {
  const { deckId } = await params;
  const store = getStore();
  const deck = await store.getDeck(deckId);
  if (!deck) notFound();
  const cards = await store.listCards(deck.id);

  return (
    <section>
      <Link href="/" className="text-sm text-stone-600 underline">
        ← All decks
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{deck.name}</h1>
      <p className="text-stone-600">{formatCardCount(cards.length)}</p>
      {cards.length > 0 && (
        <Link href={`/decks/${deck.id}/study`} className="mt-4 inline-block rounded bg-stone-900 px-4 py-2 text-white">
          Study this deck
        </Link>
      )}

      <h2 className="mt-8 text-xl font-semibold">Add a card</h2>
      <AddCardForm deckId={deck.id} />

      <h2 className="mt-10 text-xl font-semibold">Cards</h2>
      {cards.length === 0 ? (
        <p className="mt-2 text-stone-600">No cards yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-stone-200 rounded border border-stone-200 bg-white">
          {[...cards].reverse().map((card) => (
            <li key={card.id} className="px-4 py-3">
              <p className="font-medium">{card.front}</p>
              <p className="text-stone-600">{card.back}</p>
              <p className="text-xs text-stone-500">Box {card.box}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
