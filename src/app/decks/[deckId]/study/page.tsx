import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudySession } from "@/components/StudySession";
import { button } from "@/components/ui";
import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ deckId: string }>;
  searchParams: Promise<{ round?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const deck = await getStore().getDeck((await params).deckId);
  return { title: deck ? `Study ${deck.name}` : "Deck not found" };
}

export default async function StudyPage({ params, searchParams }: Props) {
  const { deckId } = await params;
  const round = Number((await searchParams).round) || 1;
  const store = getStore();
  const deck = await store.getDeck(deckId);
  if (!deck) notFound();
  const cards = await store.listCards(deck.id);

  return (
    <>
      <div className="mx-auto max-w-2xl">
        <Link href={`/decks/${deck.id}`} className={button.link}>
          Back to {deck.name}
        </Link>
        <h1 className="mt-3 break-words text-3xl font-extrabold tracking-tight">{deck.name}</h1>
      </div>

      <div className="mt-8">
        {cards.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-md border border-dashed border-edge px-6 py-12 text-center">
            <p className="text-xl font-bold">This deck has no cards yet</p>
            <p className="mt-2 text-ink-soft">Add a few question and answer cards, then come back to study.</p>
            <Link href={`/decks/${deck.id}`} className={`${button.primary} mt-6`}>
              Add your first card
            </Link>
          </div>
        ) : (
          <StudySession key={round} deckId={deck.id} cards={cards} round={round} />
        )}
      </div>
    </>
  );
}
