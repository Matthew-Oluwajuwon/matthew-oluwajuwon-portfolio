/**
 * Stops the build if published content still contains an editing note or a placeholder, so unfinished or
 * unverified text can never reach the live site, even if it is pushed by mistake.
 *
 * Checks case studies, published posts (drafts are skipped) and the data files in src/data/. That includes
 * the notes and the TODO title that docs/post-template.mdx starts with, and a draft's "Before publishing" list.
 * Code blocks and inline code are ignored, so a post can still show `TODO` in an example.
 * Runs before every `npm run build`; run it on its own with `npm run check:content`.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

const sources = [
  { dir: 'src/content/projects', extensions: ['.md', '.mdx'] },
  { dir: 'src/content/blog', extensions: ['.md', '.mdx'] },
  { dir: 'src/data', extensions: ['.ts'] },
];

const rules = [
  { pattern: /<!--/, reason: 'HTML comment: it would be published in the page source' },
  { pattern: /\b(TODO|TBD|FIXME)\b/, reason: 'placeholder' },
  { pattern: /\{\/\*/, reason: 'MDX comment: a note from docs/post-template.mdx that was not deleted' },
  { pattern: /^#+\s*Before publishing\b/i, reason: 'editing checklist from a draft' },
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

const isDraft = (text) => /^---\n[\s\S]*?^draft:\s*true\s*$[\s\S]*?^---$/m.test(text);

const problems = [];

for (const { dir, extensions } of sources) {
  for await (const file of walk(join(root, dir))) {
    if (!extensions.some((extension) => file.endsWith(extension))) continue;
    const text = await readFile(file, 'utf8');
    if (isDraft(text)) continue;

    let inFence = false;
    text.split('\n').forEach((raw, index) => {
      if (/^\s*(```|~~~)/.test(raw)) {
        inFence = !inFence;
        return;
      }
      if (inFence) return;
      const line = raw.replace(/`[^`]*`/g, '');
      for (const { pattern, reason } of rules) {
        if (pattern.test(line)) problems.push(`  ${relative(root, file)}:${index + 1}  ${reason}\n      ${raw.trim()}`);
      }
    });
  }
}

if (problems.length > 0) {
  console.error(`Content check failed: remove these before building.\n\n${problems.join('\n')}\n`);
  process.exit(1);
}

console.log('Content check passed: no editing notes or placeholders in published content.');
