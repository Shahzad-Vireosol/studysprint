import Link from "next/link";
import { button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl py-12 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">This deck doesn&apos;t exist</h1>
      <p className="mt-3 text-lg text-ink-soft">It may have been deleted, or the link is incomplete.</p>
      <Link href="/" className={`${button.primary} mt-8`}>
        Go to your decks
      </Link>
    </section>
  );
}
