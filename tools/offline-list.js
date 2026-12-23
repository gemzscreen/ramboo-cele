// Writes the files that visitors download: the files in dist/, which are the
// modules of the app put together, and in sw.js the app version, a
// mark of the contents, and the list of files to keep for use offline.
// Run it with `npm run offline-list` after any change to the app.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { TEMPLATES } from '../js/engine/bank.js';

export const BUNDLES = ['dist/app.js', 'dist/problems.js'];

// The screens need only the plain facts of a type until a problem is made.
const FACTS = ['id', 'subject', 'topic', 'topic_id', 'subtopic_id', 'archetype', 'format', 'kind', 'board_frequency', 'difficulty', 'status'];
const outlineOf = (template) => Object.fromEntries(FACTS.filter((k) => k in template).map((k) => [k, template[k]]));
const outlines = {
  name: 'outlines',
  setup(b) {
    b.onResolve({ filter: /engine\/bank\.js$/ }, () => ({ path: 'bank', namespace: 'outline' }));
    b.onLoad({ filter: /.*/, namespace: 'outline' }, () => ({ contents: `export const TEMPLATES = ${JSON.stringify(TEMPLATES.map(outlineOf))}; export const templateById = (id) => TEMPLATES.find((t) => t.id === id);` }));
  },
};

// Two files: the app with the outlines, and every whole problem. Each stands on
// its own, so a browser that still holds an older copy of one of them can use
// it with a newer copy of the other.
export async function bundle(root) {
  const make = async (entry, options) => (await build({
    absWorkingDir: root, entryPoints: [entry], bundle: true, minify: true, write: false, format: 'esm', target: 'es2020', charset: 'utf8', legalComments: 'none',
    banner: { js: '// Written by "npm run offline-list" from js/ and content/. Edit those files, not this one.' }, ...options,
  })).outputFiles[0].text;
  return {
    'dist/app.js': await make('js/start.js', { plugins: [outlines], external: ['./problems.js'] }),
    'dist/problems.js': await make('js/problems.js', {}),
  };
}

// Everything index.html needs: the files it names, the fonts and the icons.
export function offlineFiles(root) {
  const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
  const files = new Set(['./', 'index.html', 'privacy.html', ...BUNDLES]);
  for (const [, ref] of read('index.html').matchAll(/<(?:link|script|img)\b[^>]*?\b(?:href|src)="([^"#:]+)"/g)) files.add(ref);
  for (const icon of JSON.parse(read('manifest.webmanifest')).icons) files.add(icon.src);
  for (const [, ref] of read('css/fonts.css').matchAll(/url\(['"]?([^'")]+)/g)) files.add(path.posix.join('css', ref));
  return [...files].sort();
}

export function offlineScript(root, made) {
  const version = fs.readFileSync(path.join(root, 'js/version.js'), 'utf8').match(/'([\d.]+)'/)[1];
  const files = offlineFiles(root); const hash = createHash('sha256');
  for (const f of files) if (f !== './') hash.update(f).update(made[f] ?? fs.readFileSync(path.join(root, f)));
  return fs.readFileSync(path.join(root, 'sw.js'), 'utf8')
    .replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
    .replace(/const CONTENTS = '[^']*';/, `const CONTENTS = '${hash.digest('hex').slice(0, 12)}';`)
    .replace(/const FILES = \[\n[^\]]*\];/, `const FILES = [\n${files.map((f) => `  '${f}',\n`).join('')}];`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  const made = await bundle(root);
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  for (const [file, text] of Object.entries(made)) fs.writeFileSync(path.join(root, file), text);
  fs.writeFileSync(path.join(root, 'sw.js'), offlineScript(root, made));
}
