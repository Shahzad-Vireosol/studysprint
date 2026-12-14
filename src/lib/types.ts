export interface Deck {
  id: string;
  name: string;
  createdAt: string;
}

export interface DeckSummary extends Deck {
  cardCount: number;
  /** Cards per Leitner box: index 0 is box 1. */
  boxCounts: number[];
}

export interface Card {
  id: string;
  deckId: string;
  front: string;
  back: string;
  /** Leitner box, 1–5. New cards start in box 1. */
  box: number;
  createdAt: string;
}
