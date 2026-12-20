import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeStats, overallRating } from '../src/utils/stats.ts';
import { annotate, enumerationTotal } from '../src/utils/text.ts';

const clue = (over) => ({
  id: 'x', type: 'original', created: new Date('2026-01-15'), techniques: ['anagram'],
  overall: 8, indicators: [], operations: 1, drafts: 1, ...over,
});

test('manual overall rating wins, otherwise the mean of what exists', () => {
  assert.equal(overallRating({ overall: 9, surface: 1 }), 9);
  assert.equal(overallRating({ surface: 7, wordplay: 8 }), 7.5);
  assert.equal(overallRating({}), null);
  assert.equal(overallRating({ overall: 0 }), 0);
});

test('collected clues are left out of construction statistics', () => {
  const s = computeStats([
    clue({ id: 'a', techniques: ['anagram', 'reversal'], overall: 6, drafts: 3, operations: 2, indicators: ['Broken'] }),
    clue({ id: 'b', overall: 9, created: new Date('2026-03-02'), indicators: ['broken'] }),
    clue({ id: 'c', type: 'collected', techniques: ['charade'], overall: 1, drafts: 9 }),
  ]);
  assert.equal(s.originals, 2);
  assert.equal(s.collected, 1);
  assert.equal(s.averageRating, 7.5);
  assert.deepEqual(s.techniques, [['anagram', 2], ['reversal', 1]]);
  assert.deepEqual(s.combinations, [['anagram+reversal', 1]]);
  assert.deepEqual(s.indicators, [['broken', 2]]);
  assert.equal(s.revised, 1);
  assert.equal(s.averageRevisions, 1);
  assert.equal(s.multiOperation, 1);
  assert.deepEqual(s.months.map((m) => [m.month, m.count, m.total]),
    [['2026-01', 1, 1], ['2026-02', 0, 1], ['2026-03', 1, 2]]);
});

test('an empty cabinet produces no invented figures', () => {
  const s = computeStats([]);
  assert.equal(s.averageRating, null);
  assert.equal(s.averageRevisions, null);
  assert.deepEqual(s.months, []);
});

test('enumerations and clue annotation', () => {
  assert.equal(enumerationTotal('3,4-2'), 9);
  const runs = annotate('Bird seen in bowler (3)', [{ text: 'bowler', role: 'fodder' }, { text: 'Bird', role: 'definition' }]);
  assert.deepEqual(runs.filter((r) => r.role).map((r) => r.text), ['Bird', 'bowler']);
});
