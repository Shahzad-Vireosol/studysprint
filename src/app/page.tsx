import Link from "next/link";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { getStore } from "@/lib/db";
import { formatCardCount } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const decks = await getStore().listDecks();

  return (
    <section>
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <p className="mt-2 text-stone-600">Make a deck, add cards, study the ones you keep missing.</p>

      <CreateDeckForm />

      <h2 className="mt-10 text-xl font-semibold">Your decks</h2>
      {decks.length === 0 ? (
        <p className="mt-2 text-stone-600">No decks yet. Create your first one above.</p>
      ) : (
        <ul className="mt-3 divide-y divide-stone-200 rounded border border-stone-200 bg-white">
          {decks.map((deck) => (
            <li key={deck.id} className="flex items-center justify-between px-4 py-3">
              <Link href={`/decks/${deck.id}`} className="font-medium underline-offset-2 hover:underline">
                {deck.name}
              </Link>
              <span className="text-sm text-stone-500">{formatCardCount(deck.cardCount)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
