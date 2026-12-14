import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "./globals.css";
import { storageMode, type StorageMode } from "@/lib/db";

export const metadata: Metadata = {
  title: { default: "StudySprint", template: "%s | StudySprint" },
  description: "Flashcards with Leitner boxes. The cards you miss come back first.",
};

export const viewport: Viewport = {
  themeColor: "#eeebe3",
};

function currentStorage(): StorageMode | "missing" {
  try {
    return storageMode();
  } catch {
    return "missing";
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const storage = currentStorage();

  return (
    <html lang="en">
      <body className="min-h-dvh">
        {storage === "memory" && (
          <p className="bg-ink px-4 py-2 text-center text-sm text-white">
            Demo storage: data resets when the dev server restarts. Add <code>.env.local</code> to use Supabase.
          </p>
        )}
        <header className="mx-auto flex max-w-5xl items-center px-5 pt-6 sm:px-8">
          <Link href="/" className="group inline-flex items-center gap-2.5 rounded-md text-lg font-extrabold tracking-tight">
            <svg aria-hidden="true" viewBox="0 0 28 20" className="h-5 w-7">
              <rect x="0.75" y="0.75" width="26.5" height="18.5" rx="2.5" fill="#fffefa" stroke="#1d2233" strokeWidth="1.5" />
              <path d="M1.5 6.5h25" stroke="#e06b63" strokeWidth="1.5" />
              <path d="M4 11h20M4 15h14" stroke="#2340c8" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            StudySprint
          </Link>
        </header>
        <main className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">{children}</main>
      </body>
    </html>
  );
}
