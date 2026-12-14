import { describe, expect, it } from "vitest";
import { nextBox, nextCard, studyOrder, type StudyCard } from "./leitner";

function card(id: string, box: number, createdAt = "2026-01-01T00:00:00.000Z"): StudyCard {
  return { id, box, createdAt };
}

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, "correct")).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, "correct")).toBe(5);
  });

  it("sends a card in box 4 answered wrong back to box 1", () => {
    expect(nextBox(4, "wrong")).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(nextBox(1, "wrong")).toBe(1);
  });

  it("moves a new card (box 1) answered correctly to box 2", () => {
    expect(nextBox(1, "correct")).toBe(2);
  });

  it.each([0, 6, -1, 2.5, Number.NaN])("throws for an invalid box (%s)", (box) => {
    expect(() => nextBox(box, "correct")).toThrow(/box/i);
  });
});

describe("nextCard", () => {
  it("given cards in boxes 3, 1, 2, the next card is the box-1 card", () => {
    const cards = [card("c3", 3), card("c1", 1), card("c2", 2)];
    expect(nextCard(cards)?.id).toBe("c1");
  });

  it("skips cards already answered in this session", () => {
    const cards = [card("c3", 3), card("c1", 1), card("c2", 2)];
    expect(nextCard(cards, new Set(["c1"]))?.id).toBe("c2");
  });

  it("returns null when every card has been answered", () => {
    const cards = [card("a", 1), card("b", 2)];
    expect(nextCard(cards, new Set(["a", "b"]))).toBeNull();
  });

  it("returns null for an empty deck", () => {
    expect(nextCard([])).toBeNull();
  });
});

describe("studyOrder", () => {
  it("puts lower boxes first", () => {
    const cards = [card("b5", 5), card("b2", 2), card("b4", 4), card("b1", 1), card("b3", 3)];
    expect(studyOrder(cards).map((c) => c.box)).toEqual([1, 2, 3, 4, 5]);
  });

  it("shows the oldest card first inside the same box", () => {
    const cards = [
      card("newer", 2, "2026-03-02T10:00:00.000Z"),
      card("older", 2, "2026-03-01T10:00:00.000Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("falls back to id when box and age are equal, so the order is deterministic", () => {
    const cards = [card("b", 1), card("a", 1)];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["a", "b"]);
  });

  it("does not change the array it was given", () => {
    const cards = [card("x", 3), card("y", 1)];
    studyOrder(cards);
    expect(cards.map((c) => c.id)).toEqual(["x", "y"]);
  });
});
