// npm run new -- original    (or: collected, workshop)
// Creates a ready-to-fill draft file with the next free id.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const kind = process.argv[2];
const kinds = {
  original: { dir: 'content/clues/original', prefix: 'clue' },
  collected: { dir: 'content/clues/collected', prefix: 'collected' },
  workshop: { dir: 'content/workshop', prefix: 'note' },
};
if (!kinds[kind]) {
  console.log('Usage: npm run new -- original | collected | workshop');
  process.exit(1);
}
const { dir, prefix } = kinds[kind];
mkdirSync(dir, { recursive: true });
let max = 0;
for (const file of readdirSync(dir, { recursive: true })) {
  if (!String(file).endsWith('.md')) continue;
  const found = readFileSync(join(dir, String(file)), 'utf8').match(new RegExp(`^id:\\s*${prefix}-(\\d+)`, 'm'));
  if (found) max = Math.max(max, Number(found[1]));
}
const id = `${prefix}-${String(max + 1).padStart(3, '0')}`;
const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

const clueFields = `answer: CHANGE
enumeration: 6            # use quotes for several words: "3,4"
date_created: ${today}
techniques:
  - anagram
difficulty: medium        # easy | medium | hard | fiendish
favourite: false
minute_cryptic_url:       # optional: paste your Minute Cryptic link here
rating:
  # overall: 8            # optional; otherwise averaged from the four below
  surface:
  wordplay:
  fairness:
  originality:
  assessment: ""
parsing:
  definition: ""
  wordplay: ""
  components:
    - text: ""            # words exactly as they appear in the clue
      role: fodder        # definition | fodder | indicator | link | other
      explanation: ""
  operations:
    - type: anagram
      input: ""
      output: ""
      explanation: ""
  link_words: []
  explanation: ""
  surface: ""`;

const templates = {
  original: `---
id: ${id}
type: original
status: draft             # change to "published" when ready
clue: "Your clue here (6)"
${clueFields}
drafts:
  - version: 1
    date: ${today}
    clue: "Your first wording (6)"
    note: ""
---

## Inspiration

## Initial idea

## Choice of answer

## Why this mechanism

## Alternative constructions

## Difficulties

## Reflections

## What I might improve
`,
  collected: `---
id: ${id}
type: collected
status: draft
clue: ""                  # leave empty unless you may reproduce it
${clueFields}
source:
  setter: "Setter's exact name"
  publication: ""
  url:
  date_encountered: ${today}
  permission: ""          # why you may show the wording
  show_clue: false        # true only with a clue and a permission
why_admired: ""
lessons: ""
private_notes: ""         # never published
---

## Personal notes
`,
  workshop: `---
id: ${id}
title: "A working title"
kind: in-progress         # in-progress | idea | alternative | abandoned | experiment
status: draft
date: ${today}
wordings:
  - text: ""
    note: ""
---
`,
};
const path = join(dir, `${id}.md`);
writeFileSync(path, templates[kind], { flag: 'wx' });
console.log(`Created ${path}`);
