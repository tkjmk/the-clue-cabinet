/** "3,4" → [[3, ''], [4, ',']]; used to draw the empty crossword squares. */
export function parseEnumeration(e: string) {
  const out: { length: number; before: string }[] = [];
  for (const m of e.matchAll(/([,\-\s]*)(\d+)/g))
    out.push({ before: m[1].trim() || (out.length ? ' ' : ''), length: Number(m[2]) });
  return out;
}

export const letters = (s: string) =>
  s.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();

export const enumerationTotal = (e: string) =>
  parseEnumeration(e).reduce((n, p) => n + p.length, 0);

/** Split a clue into runs, tagging the words that the parsing components refer to. */
export function annotate(clue: string, parts: { text: string; role: string }[]) {
  const body = clue.replace(/\s*\([\d,\-\s]+\)\s*$/, '');
  const marks: { start: number; end: number; role: string }[] = [];
  for (const p of parts) {
    const escaped = p.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?<![\\p{L}])${escaped}(?![\\p{L}])`, 'giu');
    for (const m of body.matchAll(re)) {
      const start = m.index;
      const end = start + m[0].length;
      if (!marks.some((x) => start < x.end && end > x.start)) {
        marks.push({ start, end, role: p.role });
        break;
      }
    }
  }
  marks.sort((a, b) => a.start - b.start);
  const runs: { text: string; role?: string }[] = [];
  let at = 0;
  for (const m of marks) {
    if (m.start > at) runs.push({ text: body.slice(at, m.start) });
    runs.push({ text: body.slice(m.start, m.end), role: m.role });
    at = m.end;
  }
  if (at < body.length) runs.push({ text: body.slice(at) });
  return runs;
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
