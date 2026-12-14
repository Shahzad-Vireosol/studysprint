import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-2xl font-semibold">Deck not found</h1>
      <p className="mt-2 text-stone-600">It may have been deleted, or the link is wrong.</p>
      <Link href="/" className="mt-6 inline-block underline">
        Back to your decks
      </Link>
    </section>
  );
}
