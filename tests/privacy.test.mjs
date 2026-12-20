// Run after `npm run build`: checks that nothing unpublished reached dist/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const files = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => `${f.parentPath}/${f.name}`)
    : [];

test('drafts and private notes are absent from the built site', { skip: !existsSync('dist') && 'build first' }, () => {
  const output = files('dist')
    .filter((f) => /\.(html|json|xml|js|txt)$/.test(f))
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n');
  for (const file of files('content').filter((f) => f.endsWith('.md') && !f.includes('/pages/'))) {
    const source = readFileSync(file, 'utf8');
    const id = source.match(/^id:\s*([a-z0-9-]+)/m)?.[1];
    if (!/^status:\s*published\b/m.test(source)) {
      assert.ok(!output.includes(`/clues/${id}/`), `${file}: draft has a public link`);
      assert.ok(!existsSync(`dist/clues/${id}`), `${file}: draft has a public page`);
      for (const marker of source.match(/PRIVACY-SENTINEL-[A-Z]+/g) ?? [])
        assert.ok(!output.includes(marker), `${file}: draft text was published`);
    }
    const note = source.match(/^private_notes:\s*"(.{12,})"/m)?.[1];
    if (note) assert.ok(!output.includes(note), `${file}: private_notes was published`);
  }
});
