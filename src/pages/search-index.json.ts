// The "deep" search text (answers and notes). Fetched only when a visitor asks
// to search it. Built from published clues only; private_notes is never included.
import { getClues } from '../utils/data';

export async function GET() {
  const clues = await getClues();
  const index = Object.fromEntries(
    clues.map((c) => {
      const d = c.data, p = d.parsing;
      return [c.id, [
        d.answer, d.why_admired, d.lessons, d.rating?.assessment,
        p?.definition, p?.wordplay, p?.explanation, p?.surface,
        c.entry.body?.replace(/<!--[\s\S]*?-->/g, ''),
      ].filter(Boolean).join(' ').toLowerCase()];
    }),
  );
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
