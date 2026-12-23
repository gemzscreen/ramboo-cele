// Harness Stage 4, run on one's own computer only: looks for long verbatim
// overlaps between our problems and private past-board texts.
//
//   node tools/originality.js FOLDER
//
// FOLDER holds the private sources as plain text (.txt, one file per paper; for
// a PDF use pdftotext, for a scan any OCR tool). It must lie outside this
// repo, which is public. Only our own words are printed, never the source.
// Fails when a problem shares a run of 8 or more words with any source.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEMPLATES } from '../js/engine/bank.js';
import { buildInstance } from '../js/engine/generator.js';
import { createRng } from '../js/engine/rng.js';
import { TERMS } from '../content/terms/index.js';
import { LECTURES } from '../content/lectures/index.js';

const RUN = 8;
const INSTANCES = 5;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = process.argv[2] && path.resolve(process.argv[2]);
if (!folder || !fs.existsSync(folder)) { console.error('usage: node tools/originality.js FOLDER'); process.exit(2); }
if (folder === root || folder.startsWith(root + path.sep)) { console.error('The private sources must lie outside this public repo.'); process.exit(2); }

const words = (text) => text.replace(/<[^>]+>/g, '').toLowerCase().match(/[a-z]+|\d+(?:\.\d+)?/g) || [];
const runs = (list) => Array.from({ length: Math.max(0, list.length - RUN + 1) }, (_, i) => list.slice(i, i + RUN).join(' '));

const sources = fs.readdirSync(folder).filter((f) => f.endsWith('.txt'));
if (!sources.length) { console.error('No .txt files in that folder.'); process.exit(2); }
const seen = new Set();
let total = 0;
for (const file of sources) {
  const list = words(fs.readFileSync(path.join(folder, file), 'utf8'));
  total += list.length;
  for (const r of runs(list)) seen.add(r);
}

let failed = 0;
const compare = (id, texts) => {
  const hits = new Set(texts.flatMap((text) => runs(words(text))).filter((r) => seen.has(r)));
  if (hits.size) { failed++; console.log(`✗ ${id}: ${[...hits].map((h) => `"${h}"`).join(', ')}`); }
};
for (const t of TEMPLATES) {
  if (t.situations) t.situations.forEach(([stem], i) => compare(`${t.id} situation ${i + 1}`, [stem]));
  if (t.questions) { t.questions.forEach(([q, right, wrong, why], i) => compare(`${t.id} question ${i + 1}`, [q, right, ...wrong, why])); continue; }
  compare(t.id, Array.from({ length: INSTANCES }, (_, i) => {
    const x = buildInstance(t, createRng(17 * (i + 1)));
    return [x.stem, ...x.items.map((item) => item.ask), ...x.solution];
  }).flat());
}
for (const t of TERMS) compare(t.id, [t.def]);
for (const l of LECTURES) compare(l.topic_id, [...l.idea, ...l.formulas.flat(), ...l.code, ...l.watch]);
console.log(`${failed ? 'FAIL' : 'PASS'}  Stage 4 — Originality (${TEMPLATES.length} problem types, ${TERMS.length} terms and ${LECTURES.length} lectures against ${sources.length} papers, ${total} words)`);
process.exit(failed ? 1 : 0);
