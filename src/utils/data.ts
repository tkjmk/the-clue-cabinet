// The single gateway to content. Pages must load clues through here,
// so that drafts cannot slip onto the public site.
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site.config';
import { overallRating, type StatClue } from './stats';

/** True only under `npm run dev` on your own computer. Never true in a build. */
export const PREVIEWING = import.meta.env.DEV;

export type Clue = ReturnType<typeof shape>;

function shape(entry: CollectionEntry<'clues'>) {
  const d = entry.data;
  const original = d.type === 'original';
  const showClue = original || !!d.source?.show_clue;
  return {
    entry,
    data: d,
    id: d.id,
    url: `/clues/${d.id}/`,
    original,
    /** null when a collected clue's wording may not be reproduced */
    wording: showClue ? d.clue! : null,
    setter: original ? d.setter || SITE.author : d.source!.setter!,
    overall: overallRating(d.rating ?? undefined),
    // Collected clues are numbered C1, C2… so they never share a number with yours.
    number: (original ? '' : 'C') + (d.id.replace(/^\D+0*/, '') || d.id),
  };
}

function unique(ids: string[], what: string) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`Two ${what} files share the id "${id}". Ids must be unique.`);
    seen.add(id);
  }
}

async function everything() {
  const all = await getCollection('clues');
  unique(all.map((e) => e.data.id), 'clue');
  return all;
}

export async function getClues(): Promise<Clue[]> {
  return (await everything())
    .filter((e) => PREVIEWING || e.data.status === 'published')
    .map(shape)
    .sort((a, b) => +b.data.date_created - +a.data.date_created || b.id.localeCompare(a.id));
}

export async function getWorkshop() {
  const all = await getCollection('workshop');
  unique(all.map((e) => e.data.id), 'workshop');
  return all
    .filter((e) => PREVIEWING || e.data.status === 'published')
    .sort((a, b) => +(b.data.updated ?? b.data.date) - +(a.data.updated ?? a.data.date));
}

/** A bare count: nothing else about unpublished work leaves this function. */
export async function countDrafts() {
  const c = await everything();
  const w = await getCollection('workshop');
  return [...c, ...w].filter((e) => e.data.status !== 'published').length;
}

/**
 * Statistics ignore demonstration entries as soon as you publish a real
 * original clue, so invented figures never mix with yours.
 */
export function forStats(clues: Clue[]) {
  const published = clues.filter((c) => c.data.status === 'published');
  const real = published.some((c) => c.original && !c.data.demo);
  const used = real ? published.filter((c) => !c.data.demo) : published;
  const rows: (StatClue & { url: string; name: string })[] = used.map((c) => ({
    id: c.id,
    url: c.url,
    name: c.wording ?? `A clue by ${c.setter}`,
    type: c.data.type,
    created: c.data.date_created,
    techniques: c.data.techniques,
    overall: c.overall,
    indicators: c.data.parsing?.components.filter((p) => p.role === 'indicator').map((p) => p.text) ?? [],
    operations: c.data.parsing?.operations.length ?? 0,
    drafts: c.data.drafts.length,
  }));
  return { rows, demoOnly: !real && used.some((c) => c.data.demo) };
}
