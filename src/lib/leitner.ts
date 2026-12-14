/**
 * Leitner box rules. Pure functions only: no database, no React.
 * The exact rules are in docs/PRD.md §4.
 */

export const MIN_BOX = 1;
export const MAX_BOX = 5;

export type Answer = "correct" | "wrong";

/** The fields study mode needs to order cards. */
export type StudyCard = { id: string; box: number; createdAt: string };

export function isAnswer(value: unknown): value is Answer {
  return value === "correct" || value === "wrong";
}

function assertBox(box: number): void {
  if (!Number.isInteger(box) || box < MIN_BOX || box > MAX_BOX) {
    throw new RangeError(`Invalid Leitner box: ${box}. Expected an integer from ${MIN_BOX} to ${MAX_BOX}.`);
  }
}

/** Correct: up one box, capped at 5. Wrong: back to box 1. */
export function nextBox(box: number, answer: Answer): number {
  assertBox(box);
  return answer === "correct" ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

function compare(a: StudyCard, b: StudyCard): number {
  if (a.box !== b.box) return a.box - b.box;
  if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

/** Lowest box first, then oldest card, then id. Returns a new array. */
export function studyOrder<T extends StudyCard>(cards: readonly T[]): T[] {
  return [...cards].sort(compare);
}

/** The first card in study order that hasn't been answered this session, or null when done. */
export function nextCard<T extends StudyCard>(
  cards: readonly T[],
  answered: ReadonlySet<string> = new Set(),
): T | null {
  return studyOrder(cards).find((card) => !answered.has(card.id)) ?? null;
}

/** How many cards sit in each box: index 0 is box 1, index 4 is box 5. */
export function countByBox(cards: readonly { box: number }[]): number[] {
  const counts = Array.from({ length: MAX_BOX }, () => 0);
  for (const card of cards) {
    assertBox(card.box);
    counts[card.box - 1] += 1;
  }
  return counts;
}
