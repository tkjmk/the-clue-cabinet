// The taxonomy. To add a technique, add one line: 'slug': 'Label'.
export const TECHNIQUES = {
  anagram: 'Anagram',
  reversal: 'Reversal',
  'hidden-word': 'Hidden word',
  charade: 'Charade',
  container: 'Container',
  homophone: 'Homophone',
  'double-definition': 'Double definition',
  deletion: 'Deletion',
  insertion: 'Insertion',
  'alternate-letters': 'Alternate letters',
  acrostic: 'Acrostic',
  'initial-letters': 'Initial letters',
  'final-letters': 'Final letters',
  rebus: 'Rebus',
  'cryptic-definition': 'Cryptic definition',
  spoonerism: 'Spoonerism',
  hybrid: 'Combination/hybrid',
  other: 'Other',
  selection: 'Selection',
  homoglyph: 'Homoglyph',
  andlit: '&lit'
} as const;

export type Technique = keyof typeof TECHNIQUES;
export const TECHNIQUE_SLUGS = Object.keys(TECHNIQUES) as [Technique, ...Technique[]];
export const label = (slug: string) =>
  (TECHNIQUES as Record<string, string>)[slug] ?? slug;
