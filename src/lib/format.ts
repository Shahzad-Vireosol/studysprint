export function formatCardCount(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}
