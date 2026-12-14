import { CreateDeckForm } from "@/components/CreateDeckForm";
import { DeckTile } from "@/components/DeckTile";
import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const decks = await getStore().listDecks();

  return (
    <>
      <section className="max-w-2xl">
        <h1 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
          What are you studying?
        </h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Make a deck for each subject. The cards you miss come back first; the ones you know wait in higher boxes.
        </p>
        <CreateDeckForm />
      </section>

      <section className="mt-12" aria-labelledby="decks-heading">
        <h2 id="decks-heading" className="text-2xl font-bold">
          Your decks
        </h2>
        {decks.length === 0 ? (
          <p className="mt-3 max-w-xl text-ink-soft">
            Nothing here yet. Name your first deck above, then add a few cards to it.
          </p>
        ) : (
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {decks.map((deck) => (
              <DeckTile key={deck.id} deck={deck} />
            ))}
          </ul>
        )}
      </section>

      <aside className="mt-16 max-w-2xl border-t border-edge pt-6 text-ink-soft">
        <h2 className="font-bold text-ink">How the boxes work</h2>
        <p className="mt-2">
          Every new card starts in box 1. <strong className="text-ink">Got it</strong> moves a card up one box, up to
          box 5. <strong className="text-ink">Missed it</strong> sends it straight back to box 1. Each session goes
          through the whole deck, lowest box first.
        </p>
      </aside>
    </>
  );
}
