import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TECHNIQUE_SLUGS } from './utils/techniques';
import { enumerationTotal, letters } from './utils/text';

const score = z.number().min(0).max(10);
const text = z.string().nullish();
const id = z
  .string()
  .regex(/^[a-z0-9-]+$/, 'use lower-case letters, numbers and hyphens only');
// Anything without "status: published" stays private.
const status = z.enum(['draft', 'published']).default('draft');

const clues = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './content/clues',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z
    .strictObject({
      id,
      type: z.enum(['original', 'collected']),
      status,
      demo: z.boolean().default(false),
      title: text,
      clue: text,
      answer: z.string().min(1),
      enumeration: z.coerce.string().regex(/^\d+([,\-\s]+\d+)*$/, 'e.g. 7 or "3,4"'),
      setter: text,
      date_created: z.coerce.date(),
      date_published: z.coerce.date().nullish(),
      techniques: z.array(z.enum(TECHNIQUE_SLUGS)).min(1),
      difficulty: z.enum(['easy', 'medium', 'hard', 'fiendish']).nullish(),
      favourite: z.boolean().default(false),
      featured: z.boolean().default(false),
      /** Optional link to the interactive version on Minute Cryptic. */
      minute_cryptic_url: z.url().nullish(),
      rating: z
        .strictObject({
          overall: score.nullish(),
          surface: score.nullish(),
          wordplay: score.nullish(),
          fairness: score.nullish(),
          originality: score.nullish(),
          assessment: text,
        })
        .nullish(),
      parsing: z
        .strictObject({
          definition: text,
          wordplay: text,
          components: z
            .array(
              z.strictObject({
                text: z.string(),
                role: z.enum(['definition', 'fodder', 'indicator', 'link', 'other']),
                explanation: text,
              }),
            )
            .default([])
            .transform((list) => list.filter((c) => c.text.trim())), // skip blank template rows
          operations: z
            .array(
              z.strictObject({
                type: z.enum(TECHNIQUE_SLUGS),
                input: text,
                output: text,
                explanation: text,
              }),
            )
            .default([])
            .transform((list) => list.filter((o) => o.input || o.output || o.explanation)),
          link_words: z.array(z.string()).default([]),
          explanation: text,
          surface: text,
        })
        .nullish(),
      source: z
        .strictObject({
          setter: text,
          publication: text,
          url: z.url().nullish(),
          date_encountered: z.coerce.date().nullish(),
          permission: text,
          /** Collected clues: the wording is published only if this is true. */
          show_clue: z.boolean().default(false),
        })
        .nullish(),
      why_admired: text,
      lessons: text,
      /** Never rendered anywhere. */
      private_notes: text,
      drafts: z
        .array(
          z.strictObject({
            version: z.number().int().positive(),
            date: z.coerce.date(),
            clue: z.string(),
            note: text,
            outcome: z.enum(['retained', 'abandoned']).nullish(),
          }),
        )
        .default([]),
    })
    .superRefine((c, ctx) => {
      const fail = (path: string[], message: string) =>
        ctx.addIssue({ code: 'custom', path, message });
      if (letters(c.answer).length !== enumerationTotal(c.enumeration))
        fail(['enumeration'], `"${c.enumeration}" does not match the number of letters in the answer`);
      if (c.type === 'original' && !c.clue) fail(['clue'], 'an original clue needs its wording');
      if (c.type === 'collected') {
        if (!c.source?.setter) fail(['source', 'setter'], 'name the setter of a collected clue');
        if (c.source?.show_clue && (!c.clue || !c.source.permission))
          fail(['source', 'show_clue'], 'to show the wording, give both "clue" and "permission"');
      }
    }),
});

const workshop = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './content/workshop',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.strictObject({
    id,
    title: z.string(),
    kind: z.enum(['in-progress', 'idea', 'alternative', 'abandoned', 'experiment']),
    status,
    demo: z.boolean().default(false),
    date: z.coerce.date(),
    updated: z.coerce.date().nullish(),
    wordings: z.array(z.strictObject({ text: z.string(), note: text })).default([]),
    private_notes: text,
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/pages' }),
  schema: z.object({ title: z.string(), intro: z.string().optional() }),
});

export const collections = { clues, workshop, pages };
