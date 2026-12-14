import Link from "next/link";
import { notFound } from "next/navigation";
import { StudySession } from "@/components/StudySession";
import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ deckId: string }>;
  searchParams: Promise<{ round?: string }>;
};

export default async function StudyPage({ params, searchParams }: Props) {
  const { deckId } = await params;
  const { round = "1" } = await searchParams;
  const store = getStore();
  const deck = await store.getDeck(deckId);
  if (!deck) notFound();
  const cards = await store.listCards(deck.id);

  return (
    <section>
      <Link href={`/decks/${deck.id}`} className="text-sm text-stone-600 underline">
        ← {deck.name}
      </Link>
      <h1 className="mt-2 text-2xl font-bold">Studying {deck.name}</h1>
      {cards.length === 0 ? (
        <div className="mt-8 rounded border border-dashed border-stone-300 p-8 text-center">
          <p className="font-medium">This deck has no cards yet</p>
          <Link href={`/decks/${deck.id}`} className="mt-2 inline-block underline">
            Add your first card
          </Link>
        </div>
      ) : (
        <StudySession key={round} deckId={deck.id} cards={cards} round={Number(round) || 1} />
      )}
    </section>
  );
}
