/**
 * Small, pure helpers used to DERIVE displayed totals from fixtures, so no count on a V2 page is a hand-typed number
 * that can drift from the data beneath it. Deterministic: no clock, no randomness, no locale-dependent formatting.
 */

/** Count items per key. */
export function countBy<T, K extends string>(items: readonly T[], key: (item: T) => K): Partial<Record<K, number>> {
  const out: Partial<Record<K, number>> = {};
  for (const item of items) {
    const k = key(item);
    out[k] = (out[k] ?? 0) + 1;
  }
  return out;
}

/** Number of items matching a predicate. */
export function countWhere<T>(items: readonly T[], predicate: (item: T) => boolean): number {
  let n = 0;
  for (const item of items) if (predicate(item)) n += 1;
  return n;
}

/** Largest value of `pick` across items, or `undefined` when empty. */
export function maxOf<T>(items: readonly T[], pick: (item: T) => number): number | undefined {
  let best: number | undefined;
  for (const item of items) {
    const v = pick(item);
    if (best === undefined || v > best) best = v;
  }
  return best;
}

/** "Today", "1 day", "6 days". `undefined` renders as an em dash (nothing to age). */
export function formatAgeDays(days: number | undefined): string {
  if (days === undefined) return "—";
  if (days <= 0) return "Today";
  return days === 1 ? "1 day" : `${days} days`;
}

/** "1 item" / "3 items". */
export function pluralise(n: number, singular: string, plural = `${singular}s`): string {
  return `${n} ${n === 1 ? singular : plural}`;
}
