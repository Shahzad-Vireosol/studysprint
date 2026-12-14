"use client";

import { button } from "@/components/ui";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto max-w-xl py-12 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">StudySprint can&apos;t reach its database</h1>
      <p className="mt-3 text-lg text-ink-soft">
        Check that SUPABASE_URL and SUPABASE_SECRET_KEY are set for this deployment, then try again.
      </p>
      <button type="button" onClick={reset} className={`${button.primary} mt-8`}>
        Try again
      </button>
    </section>
  );
}
