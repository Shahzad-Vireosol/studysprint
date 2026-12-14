/** Cards per Leitner box, drawn as five compartments of a card-file box. Darker = better known. */

const SHADES = ["bg-pen/30", "bg-pen/45", "bg-pen/60", "bg-pen/80", "bg-pen"];

function describe(counts: number[]): string {
  return counts.map((n, i) => `Box ${i + 1}: ${n}`).join(", ");
}

type Props = { counts: number[]; size?: "compact" | "full" };

export function BoxMeter({ counts, size = "full" }: Props) {
  const max = Math.max(1, ...counts);
  const compact = size === "compact";

  return (
    <figure aria-label={`Cards per box. ${describe(counts)}`} className={compact ? "w-28" : "w-full max-w-sm"}>
      <div className={`grid grid-cols-5 items-end ${compact ? "h-7 gap-1" : "h-24 gap-2"}`} aria-hidden="true">
        {counts.map((n, i) => (
          <div key={i} className="flex h-full flex-col items-center justify-end gap-1">
            {!compact && <span className="text-sm font-semibold tabular-nums">{n}</span>}
            <div
              className={`w-full rounded-t-sm ${n === 0 ? "bg-edge" : SHADES[i]}`}
              style={{ height: n === 0 ? "3px" : `${Math.max(12, (n / max) * 100)}%` }}
            />
          </div>
        ))}
      </div>
      <div
        className={`grid grid-cols-5 border-t border-ink/20 text-center text-ink-soft ${compact ? "gap-1 pt-0.5 text-[0.7rem]" : "gap-2 pt-1.5 text-sm"}`}
        aria-hidden="true"
      >
        {counts.map((_, i) => (
          <span key={i}>{compact ? i + 1 : `Box ${i + 1}`}</span>
        ))}
      </div>
    </figure>
  );
}
