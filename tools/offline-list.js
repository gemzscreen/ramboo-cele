// Writes the app version and the list of app files into sw.js.
// Run it with `npm run offline-list` after changing the version or adding files.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Everything index.html needs: the files it names, the fonts and icons, and
// every module reached from js/main.js.
export function offlineFiles(root) {
  const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
  const files = new Set(['./', 'index.html', 'privacy.html']);
  const follow = (file) => {
    if (files.has(file)) return;
    files.add(file);
    for (const [, ref] of read(file).matchAll(/^\s*(?:import|export)\b[^'"]*?from\s*['"](\.[^'"]+)['"]/gm)) follow(path.posix.join(path.posix.dirname(file), ref));
  };
  for (const [, ref] of read('index.html').matchAll(/<(?:link|script|img)\b[^>]*?\b(?:href|src)="([^"#:]+)"/g)) {
    if (ref.endsWith('.js')) follow(ref); else files.add(ref);
  }
  for (const icon of JSON.parse(read('manifest.webmanifest')).icons) files.add(icon.src);
  for (const [, ref] of read('css/fonts.css').matchAll(/url\(['"]?([^'")]+)/g)) files.add(path.posix.join('css', ref));
  return [...files].sort();
}

export function offlineScript(root) {
  const version = fs.readFileSync(path.join(root, 'js/version.js'), 'utf8').match(/'([\d.]+)'/)[1];
  return fs.readFileSync(path.join(root, 'sw.js'), 'utf8')
    .replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
    .replace(/const FILES = \[\n[^\]]*\];/, `const FILES = [\n${offlineFiles(root).map((f) => `  '${f}',\n`).join('')}];`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  fs.writeFileSync(path.join(root, 'sw.js'), offlineScript(root));
}
