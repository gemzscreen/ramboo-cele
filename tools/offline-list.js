// Writes the files that visitors download: dist/app.js, which is every module
// reached from js/main.js put into one file, and in sw.js the app version, a
// mark of the contents, and the list of files to keep for use offline.
// Run it with `npm run offline-list` after any change to the app.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

export const BUNDLE = 'dist/app.js';

export function bundle(root) {
  const { outputFiles } = buildSync({
    absWorkingDir: root, entryPoints: ['js/main.js'], bundle: true, minify: true, write: false, format: 'esm', target: 'es2020', charset: 'utf8', legalComments: 'none',
    banner: { js: '// Written by "npm run offline-list" from js/ and content/. Edit those files, not this one.' },
  });
  return outputFiles[0].text;
}

// Everything index.html needs: the files it names, the fonts and the icons.
export function offlineFiles(root) {
  const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
  const files = new Set(['./', 'index.html', 'privacy.html']);
  for (const [, ref] of read('index.html').matchAll(/<(?:link|script|img)\b[^>]*?\b(?:href|src)="([^"#:]+)"/g)) files.add(ref);
  for (const icon of JSON.parse(read('manifest.webmanifest')).icons) files.add(icon.src);
  for (const [, ref] of read('css/fonts.css').matchAll(/url\(['"]?([^'")]+)/g)) files.add(path.posix.join('css', ref));
  return [...files].sort();
}

export function offlineScript(root, app = bundle(root)) {
  const version = fs.readFileSync(path.join(root, 'js/version.js'), 'utf8').match(/'([\d.]+)'/)[1];
  const files = offlineFiles(root); const hash = createHash('sha256');
  for (const f of files) if (f !== './') hash.update(f).update(f === BUNDLE ? app : fs.readFileSync(path.join(root, f)));
  return fs.readFileSync(path.join(root, 'sw.js'), 'utf8')
    .replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
    .replace(/const CONTENTS = '[^']*';/, `const CONTENTS = '${hash.digest('hex').slice(0, 12)}';`)
    .replace(/const FILES = \[\n[^\]]*\];/, `const FILES = [\n${files.map((f) => `  '${f}',\n`).join('')}];`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  const app = bundle(root);
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, BUNDLE), app);
  fs.writeFileSync(path.join(root, 'sw.js'), offlineScript(root, app));
}
