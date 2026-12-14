"use client";

import { charCount } from "@/lib/validation";

/** Short prompts get big type; long ones step down so 200 characters still fit on a phone. */
function sizeFor(text: string): string {
  const length = charCount(text);
  if (length <= 40) return "text-3xl sm:text-4xl";
  if (length <= 110) return "text-2xl sm:text-3xl";
  return "text-xl sm:text-2xl";
}

type Props = {
  front: string;
  back: string;
  box: number;
  flipped: boolean;
  onFlip: () => void;
};

const face = "flip-face index-card flex min-h-[18rem] flex-col sm:aspect-[5/3] sm:min-h-0";
const body = "flex flex-1 items-center justify-center px-6 py-6 text-center leading-snug text-balance break-words sm:px-12";
// The hint sits on a small patch of card stock so the ruled lines never strike through it.
const hint = "mx-auto mb-4 rounded bg-stock px-2 text-center text-sm text-ink-soft";

export function FlipCard({ front, back, box, flipped, onFlip }: Props) {
  return (
    <div className="flip-scene">
      <button type="button" onClick={onFlip} data-flipped={flipped} className="flip-card rounded-md text-ink">
        <span aria-hidden={flipped} className={`${face} ruled [--gap:2.25rem] [--head:3.5rem]`}>
          <span className="flex h-14 items-center justify-between px-6 text-sm font-semibold text-ink-soft">
            <span>Question</span>
            <span>Box {box}</span>
          </span>
          <span className={`${body} font-bold ${sizeFor(front)}`}>{front}</span>
          <span className={hint}>
            <span className="sm:hidden">Tap the card to see the answer</span>
            <span className="hidden sm:inline">Click the card or press Space to see the answer</span>
          </span>
        </span>

        <span aria-hidden={!flipped} className={`${face} flip-face-back`}>
          <span className="flex h-14 items-center px-6 text-sm font-semibold text-pen">Answer</span>
          <span className={`${body} ${sizeFor(back)}`}>{back}</span>
          <span className={hint}>Flip back to see the question</span>
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {flipped ? `Answer: ${back}` : ""}
      </p>
    </div>
  );
}
