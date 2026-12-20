// Removes <!-- HTML comments --> from the built pages, so that a note-to-self
// left inside a Markdown file is never published.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function walk(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) await walk(path);
    else if (path.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      // Scripts and styles are left exactly as they are.
      const clean = html.replace(
        /(<(script|style)\b[\s\S]*?<\/\2>)|<!--[\s\S]*?-->/gi,
        (_match, block) => block ?? '',
      );
      if (clean !== html) await writeFile(path, clean);
    }
  }
}

export default function stripComments() {
  return {
    name: 'strip-comments',
    hooks: { 'astro:build:done': ({ dir }) => walk(fileURLToPath(dir)) },
  };
}
