import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards that bring back the cards you keep missing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto max-w-2xl px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
