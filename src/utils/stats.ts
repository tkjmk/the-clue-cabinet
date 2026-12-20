// Pure calculations: no Astro imports, so they can be tested on their own.
export interface StatClue {
  id: string;
  type: 'original' | 'collected';
  created: Date;
  techniques: string[];
  overall: number | null;
  indicators: string[];
  operations: number;
  drafts: number;
}

export interface Dimensions {
  overall?: number | null;
  surface?: number | null;
  wordplay?: number | null;
  fairness?: number | null;
  originality?: number | null;
}

/** A manual overall wins; otherwise the mean of whichever dimensions exist. */
export function overallRating(r?: Dimensions): number | null {
  if (!r) return null;
  if (r.overall != null) return r.overall;
  const parts = [r.surface, r.wordplay, r.fairness, r.originality].filter(
    (n): n is number => n != null,
  );
  return parts.length ? round(mean(parts)!) : null;
}

export const round = (n: number) => Math.round(n * 10) / 10;
export const mean = (ns: number[]) =>
  ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null;

function tally(keys: string[]): [string, number][] {
  const map = new Map<string, number>();
  for (const k of keys) map.set(k, (map.get(k) ?? 0) + 1);
  return [...map].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** Every month from the first clue to the last, including empty ones. */
function byMonth(clues: StatClue[]) {
  if (!clues.length) return [];
  const index = (d: Date) => d.getUTCFullYear() * 12 + d.getUTCMonth();
  const all = clues.map((c) => index(c.created));
  const months: { month: string; count: number; total: number }[] = [];
  let total = 0;
  for (let i = Math.min(...all); i <= Math.max(...all); i++) {
    const count = all.filter((x) => x === i).length;
    total += count;
    const month = `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`;
    months.push({ month, count, total });
  }
  return months;
}

/** `clues` must already be published only. Collected clues are only counted, never analysed. */
export function computeStats(clues: StatClue[]) {
  const originals = clues.filter((c) => c.type === 'original');
  const rated = originals.filter((c) => c.overall != null);
  const techniques = tally(originals.flatMap((c) => [...new Set(c.techniques)]));
  const revised = originals.filter((c) => c.drafts > 1);
  const revisions = originals.map((c) => Math.max(0, c.drafts - 1));

  return {
    originals: originals.length,
    collected: clues.length - originals.length,
    published: clues.length,
    averageRating: rated.length ? round(mean(rated.map((c) => c.overall!))!) : null,
    highest: [...rated].sort((a, b) => b.overall! - a.overall!).slice(0, 5),
    techniques,
    revised: revised.length,
    indicators: tally(
      originals.flatMap((c) => c.indicators.map((i) => i.trim().toLowerCase())),
    ).slice(0, 10),
    combinations: tally(
      originals
        .map((c) => [...new Set(c.techniques)].filter((t) => t !== 'hybrid').sort())
        .filter((t) => t.length > 1)
        .map((t) => t.join('+')),
    ),
    ratingByTechnique: techniques
      .map(([t]) => {
        const scores = rated.filter((c) => c.techniques.includes(t)).map((c) => c.overall!);
        return [t, scores.length ? round(mean(scores)!) : null, scores.length] as const;
      })
      .filter((r): r is [string, number, number] => r[1] != null)
      .sort((a, b) => b[1] - a[1]),
    multiOperation: originals.filter((c) => c.operations > 1).length,
    months: byMonth(originals),
    years: tally(originals.map((c) => String(c.created.getUTCFullYear()))).sort((a, b) =>
      a[0].localeCompare(b[0]),
    ),
    averageRevisions: originals.length ? round(mean(revisions)!) : null,
    mostRevised: [...revised].sort((a, b) => b.drafts - a.drafts).slice(0, 5),
  };
}
