export interface Deck {
  id: string;
  name: string;
  createdAt: string;
}

export interface DeckSummary extends Deck {
  cardCount: number;
}
