// Stage 3 — Models and templates (ROADMAP §6).
//
// Models (js/models/*.js): each must have tests/models/<name>.check.js, which
// compares it against closed-form formulas over random inputs. A model with no
// check file fails the stage.
//
// Taxonomy (content/taxonomy.json): structure, unique ids that follow the
// subject.topic.subtopic pattern, weights summing to 100.
//
// Frequency table (content/frequency.json): counts only, every taxonomy topic
// listed once per subject, totals and per-sitting numbers add up, ranks follow
// the ordering, and no text fields (the file is public; see ROADMAP §3).
//
// Templates (content/templates/**/*.js): schema check (including board_frequency
// equal to the topic's count in the frequency table, topic_id and
// subtopic_id that exist in the taxonomy, under the template's own subject, and
// a `topic` label equal to the taxonomy's topic name), then RUNS random
// value sets (every allowed combination when the grid is small, else RUNS random) -> variables in range and on step, constraints respected, model
// values finite and positive, 4 distinct choices with exactly one correct and
// equal to the model value, deterministic for a seed; and the reference
// instance must reproduce its hand-solved answers.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { walk } from './util.js';

let SITUATION_ITEMS; // from js/engine/concept.js, set when the stage starts
let conceptCount;

const RUNS = 1000;
// Items whose known mistakes all fall in one pattern, so the answer keeps its rank.
const FIXED_RANK = new Set(['HGE-DYN-MODEL-001 1', 'HGE-DYN-MODEL-001 3', 'PSAD-PSC-STAGES-001 2']);
const FULL = Boolean(process.env.CI || process.env.FULL);
const LOCAL_SETS = 5000;
const MAX_FALLBACK_SHARE = 0.10; // an item may lean on the generic fallback choice in at most 10% of instances
const SEED = 20261114;
const SUBJECTS = ['PSAD', 'MSTE', 'HGE'];
const STATUSES = ['draft', 'verified', 'live'];
const load = (root, rel) => import(pathToFileURL(path.join(root, rel)).href);

function schemaProblems(t, file, tax) {
  const p = [];
  const need = (ok, msg) => { if (!ok) p.push(msg); };
  need(typeof t.id === 'string' && /^[A-Z]+(-[A-Z0-9]+)+-\d{3}$/.test(t.id), 'id missing or malformed');
  need(path.basename(file, '.js') === t.id, 'file name must equal the template id');
  need(SUBJECTS.includes(t.subject), `subject must be one of ${SUBJECTS.join('/')}`);
  need(file.split(path.sep).includes(String(t.subject).toLowerCase()), 'template is in the wrong subject folder');
  need(typeof t.topic === 'string' && t.topic, 'topic missing');
  const topic = tax.topics.get(t.topic_id);
  const sub = tax.subtopics.get(t.subtopic_id);
  need(topic, `topic_id "${t.topic_id}" is not in content/taxonomy.json`);
  need(sub, `subtopic_id "${t.subtopic_id}" is not in content/taxonomy.json`);
  if (topic) {
    need(topic.subject === t.subject, `topic_id belongs to ${topic.subject}, not ${t.subject}`);
    need(t.topic === topic.name, `topic "${t.topic}" must equal the taxonomy name "${topic.name}"`);
  }
  if (topic && sub) need(sub.topicId === t.topic_id, `subtopic_id is not under ${t.topic_id}`);
  need(typeof t.archetype === 'string' && t.archetype, 'archetype missing');
  need(['situation', 'single'].includes(t.format), 'format must be "situation" or "single"');
  need([1, 2, 3].includes(t.difficulty), 'difficulty must be 1-3');
  need(STATUSES.includes(t.status), `status must be one of ${STATUSES.join('/')}`);
  need(t.kind === undefined || t.kind === 'concept', 'kind must be "concept" or absent');
  if (t.kind === 'concept') return [...p, ...conceptProblems(t)];
  need(typeof t.stem === 'string' && t.stem.length > 40, 'stem missing');
  need(typeof t.model === 'function', 'model must be a function');
  need(typeof t.figure === 'function' || t.figure === null, 'figure must be a function or null');
  need(typeof t.solution === 'function', 'solution must be a function');
  need(Array.isArray(t.refs) && t.refs.length > 0, 'refs missing');
  need(t.vars && Object.keys(t.vars).length > 0, 'vars missing');
  for (const [name, s] of Object.entries(t.vars || {})) {
    need([s.min, s.max, s.step].every(Number.isFinite) && s.step > 0 && s.max >= s.min, `var ${name}: bad min/max/step`);
    need(typeof s.unit === 'string', `var ${name}: unit missing`);
    need(!String(t.stem).includes(`{${name}:pesos}`) || s.unit === 'thousand pesos', `var ${name}: the pesos format multiplies by 1000, so the unit must be thousand pesos`);
  }
  need(Array.isArray(t.constraints) && t.constraints.every((c) => typeof c.rule === 'string' && typeof c.test === 'function'), 'constraints must be {rule, test} pairs');
  need(Array.isArray(t.items) && t.items.length === (t.format === 'situation' ? 3 : 1), 'a situation needs 3 items, a single needs 1');
  for (const item of t.items || []) {
    need(typeof item.ask === 'string' && typeof item.pick === 'string' && typeof item.unit === 'string' && Number.isInteger(item.sig), `item "${item.ask}": ask/pick/unit/sig`);
    need(Array.isArray(item.distractors) && item.distractors.length >= 3 && item.distractors.every((d) => typeof d.name === 'string' && typeof d.value === 'function'), `item "${item.ask}": needs >= 3 named distractors`);
  }
  const ref = t.reference_instance;
  need(ref && ref.vars && Array.isArray(ref.answers) && ref.answers.length === (t.items || []).length, 'reference_instance needs vars and one hand-solved answer per item');
  need(!/actual board|official prc/i.test(t.stem || ''), 'stem must not claim to be an actual board question');
  return p;
}

// Concept types: each question has one right answer, three or more wrong ones and a reason.
function conceptProblems(t) {
  const p = [];
  if (!Array.isArray(t.questions) || t.questions.length < 8) return ['a concept type needs at least 8 questions'];
  if (!Array.isArray(t.refs) || !t.refs.length) p.push('refs missing');
  if ((t.subject === 'MSTE') === Boolean(t.situations)) p.push('MSTE takes single questions, PSAD and HGE take situations');
  (t.situations || []).forEach(([stem, three], i) => {
    if (typeof stem !== 'string' || !/[.]$/.test(stem) || stem.length < 25) p.push(`situation ${i + 1}: needs a stem that ends in a stop`);
    if (!Array.isArray(three) || three.length !== SITUATION_ITEMS) p.push(`situation ${i + 1}: needs ${SITUATION_ITEMS} questions`);
    if (/actual board|official prc/i.test(stem)) p.push(`situation ${i + 1}: must not claim to be an actual board question`);
  });
  t.questions.forEach((q, i) => {
    const bad = (msg) => p.push(`question ${i + 1}: ${msg}`);
    const [ask, right, wrong, why] = q;
    if (q.length !== 4 || typeof ask !== 'string' || !/[?]$/.test(ask) || ask.length < 25) { bad('needs a question that ends in "?"'); return; }
    if (!Array.isArray(wrong) || wrong.length < 3) { bad('needs three or more wrong answers'); return; }
    const texts = [right, ...wrong];
    if (texts.some((x) => typeof x !== 'string' || !x || /[.;]$/.test(x))) bad('an answer is empty or ends in a stop');
    if (new Set(texts.map((x) => x.toLowerCase())).size !== texts.length) bad('two answers are the same');
    if (texts.some((x) => /\b(all|none|both|any) of (the|these)\b/i.test(x))) bad('no "all of the above" kind of answer, since the order changes');
    if (typeof why !== 'string' || why.length < 40) bad('needs a reason');
    if (/actual board|official prc/i.test(q.flat().join(' '))) bad('must not claim to be an actual board question');
  });
  return p;
}

// Across all concept types: no question twice, and length must not give the answer away.
// tests/concept-key.json holds the answers an independent reader gave without seeing ours.
function conceptBankCheck(root, templates) {
  const problems = [];
  const all = templates.flatMap((t) => t.questions.map((q, i) => ({ id: `${t.id} question ${i + 1}`, q })));
  const asks = new Set();
  for (const { id, q } of all) { if (asks.has(q[0])) problems.push(`${id}: asked twice`); asks.add(q[0]); }
  const longest = all.filter(({ q }) => q[2].every((w) => w.length < q[1].length)).length;
  if (longest > all.length * 0.3) problems.push(`concept types: the right answer is the longest in ${longest} of ${all.length} questions (limit 30%)`);
  const file = path.join(root, 'tests/concept-key.json');
  const key = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  for (const { id, q } of all) if (key[q[0]] !== q[1]) problems.push(`${id}: the answer is not the one in tests/concept-key.json (new questions need an independent answer first)`);
  return { problems, count: all.length, longest };
}

// Reads content/taxonomy.json; returns lookup maps and the structural problems.
function loadTaxonomy(root) {
  const problems = [];
  const topics = new Map(); // topic id -> { name, subject }
  const subtopics = new Map(); // subtopic id -> { name, topicId }
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(path.join(root, 'content/taxonomy.json'), 'utf8'));
  } catch (err) {
    return { topics, subtopics, problems: [`content/taxonomy.json: ${err.message}`] };
  }
  const bad = (msg) => problems.push(`content/taxonomy.json: ${msg}`);
  const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const seen = new Set();
  const node = (n, id, where, origins) => {
    if (typeof n.name !== 'string' || !n.name.trim()) bad(`${where}: name missing`);
    if (!origins.includes(n.origin)) bad(`${where}: origin must be ${origins.join(' or ')}`);
    if (seen.has(id)) bad(`${where}: duplicate id`);
    seen.add(id);
  };
  if (!Array.isArray(doc.subjects)) { bad('subjects must be an array'); return { topics, subtopics, problems }; }
  if (JSON.stringify(doc.subjects.map((s) => s.id)) !== JSON.stringify(SUBJECTS)) bad(`subjects must be ${SUBJECTS.join(', ')} in that order`);
  if (doc.subjects.reduce((sum, s) => sum + s.weight_percent, 0) !== 100) bad('subject weights must add up to 100');
  for (const s of doc.subjects) {
    node(s, s.id, `subject ${s.id}`, ['prc']);
    if (!Array.isArray(s.topics) || s.topics.length === 0) { bad(`subject ${s.id}: no topics`); continue; }
    const topicNames = new Set();
    for (const t of s.topics) {
      node(t, t.id, `topic ${t.id}`, ['prc']);
      const [subj, tslug, ...rest] = String(t.id).split('.');
      if (subj !== s.id.toLowerCase() || !slug.test(tslug || '') || rest.length) bad(`topic ${t.id}: id must be "${s.id.toLowerCase()}.<slug>"`);
      if (topicNames.has(t.name)) bad(`topic ${t.id}: name repeated within ${s.id}`);
      topicNames.add(t.name);
      topics.set(t.id, { name: t.name, subject: s.id });
      if (!Array.isArray(t.subtopics) || t.subtopics.length === 0) { bad(`topic ${t.id}: no subtopics`); continue; }
      const subNames = new Set();
      for (const u of t.subtopics) {
        node(u, u.id, `subtopic ${u.id}`, ['prc', 'ramboo', 'draft']);
        const [, , uslug, ...more] = String(u.id).split('.');
        if (!String(u.id).startsWith(`${t.id}.`) || !slug.test(uslug || '') || more.length) bad(`subtopic ${u.id}: id must be "${t.id}.<slug>"`);
        if (subNames.has(u.name)) bad(`subtopic ${u.id}: name repeated within ${t.id}`);
        subNames.add(u.name);
        subtopics.set(u.id, { name: u.name, topicId: t.id });
      }
    }
  }
  return { topics, subtopics, problems, revision: doc.taxonomy_revision };
}

// Reads content/frequency.json (D4) and checks it against the taxonomy.
// Returns { problems, notes }. The file is optional until D4 closes, but if
// present it must be consistent.
function frequencyCheck(root, tax) {
  const problems = [];
  const notes = [];
  const file = path.join(root, 'content/frequency.json');
  if (!fs.existsSync(file)) return { problems, notes: ['content/frequency.json not present yet'] };
  const bad = (msg) => problems.push(`content/frequency.json: ${msg}`);
  let doc;
  try { doc = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (err) { bad(err.message); return { problems, notes }; }
  const SITTING = /^\d{4}-(0[1-9]|1[0-2])$/;
  const TOPIC_KEYS = ['id', 'rank', 'items', 'sets', 'definition_items', 'sittings_seen', 'board_frequency', 'mean_share_percent', 'by_sitting'];
  const UNMAPPED_KEYS = ['label', 'items', 'sets', 'by_sitting'];
  const sameKeys = (o, keys, where) => {
    const extra = Object.keys(o).filter((k) => !keys.includes(k));
    const missing = keys.filter((k) => !(k in o));
    if (extra.length || missing.length) bad(`${where}: keys must be exactly ${keys.join(', ')} (extra: ${extra.join(', ') || 'none'}; missing: ${missing.join(', ') || 'none'})`);
    return !extra.length && !missing.length;
  };
  const isCount = (n) => Number.isInteger(n) && n >= 0;
  if (!isCount(doc.frequency_revision)) bad('frequency_revision must be a whole number');
  if (!Array.isArray(doc.sittings) || doc.sittings.length === 0) { bad('sittings must be a non-empty array'); return { problems, notes }; }
  const allIds = doc.sittings.map((s) => s.id);
  if (allIds.some((id) => !SITTING.test(id)) || new Set(allIds).size !== allIds.length) bad('sittings: ids must be unique YYYY-MM');
  if (JSON.stringify([...allIds].sort()) !== JSON.stringify(allIds)) bad('sittings must be in date order');
  let sittingIds = []; // the sittings counted for the subject at hand
  const sumBy = (by) => Object.values(by).reduce((a, b) => a + b, 0);
  const byOk = (by, where) => {
    if (!by || JSON.stringify(Object.keys(by)) !== JSON.stringify(sittingIds) || !Object.values(by).every(isCount)) { bad(`${where}: by_sitting must hold a count for every sitting, in order`); return false; }
    return true;
  };
  if (!doc.subjects || JSON.stringify(Object.keys(doc.subjects)) !== JSON.stringify(SUBJECTS)) { bad(`subjects must be ${SUBJECTS.join(', ')} in that order`); return { problems, notes }; }
  if (!doc.board_items_per_sitting || !SUBJECTS.every((s) => isCount(doc.board_items_per_sitting[s]))) bad('board_items_per_sitting needs a count for each subject');
  if (doc.taxonomy_revision !== tax.revision) notes.push(`frequency.json was counted against taxonomy revision ${doc.taxonomy_revision}; taxonomy is now ${tax.revision}`);
  for (const subj of SUBJECTS) {
    const s = doc.subjects[subj];
    const where = `subject ${subj}`;
    sittingIds = s.sittings || [];
    if (!sittingIds.length || JSON.stringify(allIds.filter((id) => sittingIds.includes(id))) !== JSON.stringify(sittingIds)) { bad(`${where}: sittings must list the sittings counted, in date order`); continue; }
    if (JSON.stringify(Object.keys(s.per_sitting || {})) !== JSON.stringify(sittingIds)) bad(`${where}: per_sitting must hold the counted sittings`);
    const wanted = [...tax.topics].filter(([, t]) => t.subject === subj).map(([id]) => id);
    if (!Array.isArray(s.topics)) { bad(`${where}: topics must be an array`); continue; }
    const listed = s.topics.map((t) => t.id);
    for (const id of wanted) if (listed.filter((x) => x === id).length !== 1) bad(`${where}: topic ${id} must appear exactly once`);
    for (const id of listed) if (!wanted.includes(id)) bad(`${where}: topic ${id} is not a ${subj} topic in the taxonomy`);
    let topicItems = 0;
    let prev = null;
    const perSittingFromTopics = Object.fromEntries(sittingIds.map((id) => [id, 0]));
    for (const t of s.topics) {
      const tw = `${where}, ${t.id}`;
      if (!sameKeys(t, TOPIC_KEYS, tw)) continue;
      if (![t.rank, t.items, t.sets, t.definition_items, t.sittings_seen].every(isCount) || t.rank < 1) bad(`${tw}: rank, items, sets, definition_items and sittings_seen must be whole numbers (rank from 1)`);
      if (typeof t.mean_share_percent !== 'number' || t.mean_share_percent < 0 || t.mean_share_percent > 100) bad(`${tw}: mean_share_percent must be 0 to 100`);
      if (!byOk(t.by_sitting, tw)) continue;
      if (sumBy(t.by_sitting) !== t.items) bad(`${tw}: by_sitting adds up to ${sumBy(t.by_sitting)}, items says ${t.items}`);
      if (Object.values(t.by_sitting).filter((n) => n > 0).length !== t.sittings_seen) bad(`${tw}: sittings_seen does not match by_sitting`);
      if (t.board_frequency !== `${t.sittings_seen}/${sittingIds.length} sittings`) bad(`${tw}: board_frequency must read "${t.sittings_seen}/${sittingIds.length} sittings"`);
      if (t.sets > t.items || (t.items > 0 && t.sets === 0) || t.definition_items > t.items) bad(`${tw}: sets, items and definition_items disagree`);
      if (prev && (t.mean_share_percent > prev.mean_share_percent)) bad(`${tw}: topics must be listed from most to least frequent`);
      if (prev && t.rank < prev.rank) bad(`${tw}: rank goes backwards`);
      if (t.items === 0 && t.rank !== s.topics.filter((x) => x.items > 0).length + 1) bad(`${tw}: topics with no items share the last rank`);
      const mean = sittingIds.reduce((a, id) => a + (100 * t.by_sitting[id]) / s.per_sitting[id].items, 0) / sittingIds.length;
      if (Math.abs(mean - t.mean_share_percent) > 0.0501) bad(`${tw}: mean_share_percent says ${t.mean_share_percent}, the counts give ${mean.toFixed(2)}`);
      prev = t;
      topicItems += t.items;
      for (const id of sittingIds) perSittingFromTopics[id] += t.by_sitting[id];
    }
    let unmappedItems = 0;
    for (const u of s.unmapped || []) {
      if (!sameKeys(u, UNMAPPED_KEYS, `${where}, unmapped`)) continue;
      if (typeof u.label !== 'string' || u.label.length > 200) bad(`${where}, unmapped: label must be a short string`);
      if (!byOk(u.by_sitting, `${where}, unmapped`)) continue;
      if (sumBy(u.by_sitting) !== u.items) bad(`${where}, unmapped "${u.label}": by_sitting does not add up to items`);
      unmappedItems += u.items;
      for (const id of sittingIds) perSittingFromTopics[id] += u.by_sitting[id];
    }
    const tr = s.transcribed || {};
    if (tr.items !== topicItems + unmappedItems) bad(`${where}: transcribed.items is ${tr.items} but topics (${topicItems}) plus unmapped (${unmappedItems}) add up differently`);
    if (tr.mapped_items !== topicItems || tr.unmapped_items !== unmappedItems) bad(`${where}: mapped_items and unmapped_items do not match the lists`);
    for (const id of sittingIds) {
      const p = (s.per_sitting || {})[id];
      if (!p || p.items !== perSittingFromTopics[id]) bad(`${where}: per_sitting ${id} items do not match the topic counts`);
      else if (p.items > doc.board_items_per_sitting[subj]) bad(`${where}: per_sitting ${id} has more items than a board sitting`);
    }
    notes.push(`frequency ${subj}: ${tr.items} items in ${sittingIds.length} sittings, ${s.topics.filter((t) => t.items > 0).length}/${wanted.length} topics seen, ${unmappedItems} unmapped`);
  }
  return { problems, notes, byTopic: Object.fromEntries(SUBJECTS.flatMap((subj) => doc.subjects[subj].topics.map((t) => [t.id, t.board_frequency]))) };
}

export async function run(root) {
  const failures = [];
  const notes = [];
  let checked = 0;
  const { createRng } = await load(root, 'js/engine/rng.js');
  ({ SITUATION_ITEMS, conceptCount } = await load(root, 'js/engine/concept.js'));
  const { formatSig, nearRoundingBoundary } = await load(root, 'js/engine/format.js');

  // ---- Formatter ----
  checked++;
  for (const [x, sig, want] of [[26.666, 3, '26.7'], [40, 3, '40.0'], [1234, 3, '1230'], [90.24999999999999, 3, '90.3'], [72.25, 3, '72.3'], [1.005, 3, '1.01'], [0.09995, 3, '0.100'], [999.5, 3, '1000'], [3, 3, '3.00'], [-13.33, 3, '\u221213.3'], [19.2533, 3, '19.3'], [125, 3, '125'], [0.026304, 5, '0.026304']]) {
    const got = formatSig(x, sig);
    if (got !== want) failures.push(`formatSig(${x}, ${sig}) = "${got}", expected "${want}"`);
  }
  if (!nearRoundingBoundary(72.25, 3) || nearRoundingBoundary(72.31, 3)) failures.push('nearRoundingBoundary misjudges 72.25 / 72.31');
  const { buildInstance, sampleVars, allVarSets, isUsable, gridOf, CHOICES_PER_ITEM } = await load(root, 'js/engine/generator.js');
  const { TEMPLATES } = await load(root, 'js/engine/bank.js');

  // ---- Models ----
  for (const file of walk(root, 'js/models', /\.js$/)) {
    checked++;
    const checkFile = path.join('tests/models', `${path.basename(file, '.js')}.check.js`);
    if (!fs.existsSync(path.join(root, checkFile))) {
      failures.push(`${file}: no ${checkFile} — every model needs closed-form checks`);
      continue;
    }
    const { check } = await load(root, checkFile);
    for (const f of check(createRng(SEED), RUNS)) failures.push(`${file}: ${f}`);
  }

  // ---- Engine (tests/engine/*.check.js) ----
  for (const file of walk(root, 'tests/engine', /\.check\.js$/)) {
    checked++;
    try {
      const { check } = await load(root, file);
      for (const f of check(createRng(SEED), RUNS)) failures.push(`${file}: ${f}`);
    } catch (err) { failures.push(`${file}: crashed: ${err.stack || err}`); }
  }

  // ---- Taxonomy ----
  checked++;
  const tax = loadTaxonomy(root);
  failures.push(...tax.problems);
  const freq = frequencyCheck(root, tax);
  // The app's copy of the shares (js/engine/trend.js) must match the table.
  const { TREND_SHARE, TREND_SITTINGS, TREND_DEFINITIONS } = await import(pathToFileURL(path.join(root, 'js/engine/trend.js')).href);
  const table = JSON.parse(fs.readFileSync(path.join(root, 'content/frequency.json'), 'utf8'));
  const shares = Object.fromEntries(Object.values(table.subjects).flatMap((s) => s.topics.map((t) => [t.id, t.mean_share_percent])));
  if (JSON.stringify(shares) !== JSON.stringify(TREND_SHARE)) freq.problems.push('js/engine/trend.js: shares differ from content/frequency.json');
  const label = (id) => table.sittings.find((x) => x.id === id).label;
  const counted = Object.fromEntries(Object.entries(table.subjects).map(([subj, s]) => [subj, { count: s.sittings.length, from: label(s.sittings[0]), to: label(s.sittings.at(-1)) }]));
  if (JSON.stringify(counted) !== JSON.stringify(TREND_SITTINGS)) freq.problems.push('js/engine/trend.js: sittings differ from content/frequency.json');
  const topicRows = Object.values(table.subjects).flatMap((s) => s.topics);
  for (const id of new Set(TEMPLATES.filter((t) => t.kind === 'concept').map((t) => t.topic_id))) if (!(id in TREND_DEFINITIONS)) freq.problems.push(`js/engine/trend.js: ${id} has concept types but no share of definitions`);
  for (const [id, share] of Object.entries(TREND_DEFINITIONS)) {
    const row = topicRows.find((t) => t.id === id);
    if (!row || Math.round((100 * row.definition_items) / row.items) !== share) freq.problems.push(`js/engine/trend.js: the definition share of ${id} differs from content/frequency.json`);
  }
  failures.push(...freq.problems);
  notes.push(...freq.notes);
  checked++;

  // ---- Terms ----
  const { TERMS } = await load(root, 'content/terms/index.js');
  const { termRound, termPool, ROUND, TERM_CHOICES } = await load(root, 'js/engine/terms.js');
  checked++;
  {
    const bad = (msg) => failures.push(`terms: ${msg}`);
    const once = (key) => { const seen = new Set(); for (const t of TERMS) { if (seen.has(key(t))) bad(`${t.id}: repeated ${key(t)}`); seen.add(key(t)); } };
    once((t) => t.id); once((t) => t.def); once((t) => `${t.subject} ${t.term}`);
    for (const t of TERMS) {
      if (!tax.topics.has(t.topic_id) || tax.topics.get(t.topic_id).subject !== t.subject) bad(`${t.id}: topic ${t.topic_id} is not in the taxonomy of ${t.subject}`);
      if (TERMS.filter((o) => o.group === t.group).length < TERM_CHOICES) bad(`${t.id}: its group has fewer than ${TERM_CHOICES} terms`);
      if (t.def.toLowerCase().includes(t.term.toLowerCase())) bad(`${t.id}: the definition contains the term`);
      if (!/^[A-Z].{20,170}\.$/.test(t.def)) bad(`${t.id}: the definition should be one sentence of 20 to 170 characters`);
    }
    const spots = new Array(TERM_CHOICES).fill(0);
    for (let seed = 1; seed <= 400; seed++) {
      const subject = ['ALL', 'PSAD', 'MSTE', 'HGE'][seed % 4];
      const round = termRound({ terms: TERMS, subject, seed });
      if (round.length !== ROUND || new Set(round.map((x) => x.term.id)).size !== ROUND) bad(`seed ${seed}: a round needs ${ROUND} different terms`);
      for (const x of round) {
        if (x.choices[x.answerIndex] !== x.term || new Set(x.choices.map((c) => c.term)).size !== TERM_CHOICES || x.choices.some((c) => c.group !== x.term.group)) bad(`seed ${seed}: ${x.term.id} has a wrong set of choices`);
        spots[x.answerIndex]++;
      }
    }
    if (spots.some((n) => n < 800 || n > 1200)) bad(`correct letters are uneven: ${spots.join('/')}`);
    const avoid = new Set(termPool(TERMS, 'HGE').slice(0, 40).map((t) => t.id));
    if (termRound({ terms: TERMS, subject: 'HGE', seed: 7, avoid }).some((x) => avoid.has(x.term.id))) bad('terms shown lately should come last');
  }
  notes.push(`terms: ${TERMS.length} in ${new Set(TERMS.map((t) => t.group)).size} groups`);

  // ---- Lectures ----
  const { LECTURES } = await load(root, 'content/lectures/index.js');
  checked++;
  {
    const bad = (msg) => failures.push(`lectures: ${msg}`);
    const order = [...tax.topics.keys()].join(' ');
    if (LECTURES.map((l) => l.topic_id).join(' ') !== order) bad('there must be one lecture per topic, in taxonomy order');
    for (const l of LECTURES) {
      if (l.idea.length < 2 || l.formulas.length < 4 || l.watch.length < 2) bad(`${l.topic_id}: too short`);
      if (l.formulas.some((f) => f.length !== 3)) bad(`${l.topic_id}: a formula needs a name, a formula and a note`);
      for (const text of [...l.idea, ...l.formulas.flat(), ...l.code, ...l.watch]) {
        const plain = text.replace(/[_^]\{[^{}]*\}/g, '');
        if (/[_^]/.test(plain)) bad(`${l.topic_id}: broken subscript or superscript in "${text}"`);
        for (const [a, b] of ['()', '[]', '{}']) if (plain.split(a).length !== plain.split(b).length) bad(`${l.topic_id}: unbalanced ${a}${b} in "${text}"`);
      }
    }
    notes.push(`lectures: ${LECTURES.length} topics, ${LECTURES.reduce((n, l) => n + l.formulas.length, 0)} formulas`);
  }

  // ---- Own values ----
  // From the reference values, each slider is taken through all its positions.
  // The set must stay allowed, and the answers and solution must stay clean.
  const { labelsOf, LABELLED } = await load(root, 'content/labels.js');
  const { moveValue } = await load(root, 'js/engine/calculator.js');
  checked++;
  {
    let positions = 0;
    for (const id of LABELLED) if (!TEMPLATES.some((t) => t.id === id)) failures.push(`labels: ${id} is not in the bank`);
    for (const t of TEMPLATES.filter((x) => x.kind !== 'concept')) {
      const labels = Object.values(labelsOf(t));
      if (labels.some((x) => !x) || new Set(labels).size !== labels.length) failures.push(`labels: ${t.id} needs one different name for each value`);
      const start = t.reference_instance.vars;
      for (const [name, spec] of Object.entries(t.vars)) {
        for (const wanted of gridOf(spec)) {
          const { vars, stopped } = moveValue(t, start, name, wanted);
          positions++;
          if (!t.constraints.every((c) => c.test(vars)) || stopped !== (vars[name] !== wanted)) { failures.push(`own values: ${t.id} with ${name} = ${wanted} is not handled`); break; }
          const result = t.model(vars);
          if (t.items.some((i) => !Number.isFinite(result[i.pick])) || /NaN|undefined|Infinity/.test(t.solution(vars, result).join(' '))) { failures.push(`own values: ${t.id} breaks at ${name} = ${wanted}`); break; }
        }
      }
    }
    notes.push(`own values: ${positions} slider positions`);
  }

  // ---- Templates ----
  const ids = new Set();
  for (const file of walk(root, 'content/templates', /\.js$/)) {
    checked++;
    const t = (await load(root, file)).default;
    const fail = (msg) => failures.push(`${file}: ${msg}`);
    if (!t) { fail('no default export'); continue; }
    const problems = schemaProblems(t, file, tax);
    if (problems.length) { problems.forEach(fail); continue; }
    if (ids.has(t.id)) fail(`duplicate template id ${t.id}`);
    // board_frequency is the topic's sittings count from the frequency table (or null before the table exists).
    if (freq.byTopic && t.board_frequency !== freq.byTopic[t.topic_id]) fail(`board_frequency "${t.board_frequency}" must equal the frequency table's "${freq.byTopic[t.topic_id]}" for ${t.topic_id}`);
    ids.add(t.id);
    if (t.kind === 'concept') {
      const counts = [0, 0, 0, 0];
      let built = 0;
      const rng = createRng(SEED);
      for (let i = 0; i < RUNS; i++) {
        const k = i % conceptCount(t);
        const { stem, items, solution } = buildInstance(t, rng, { k });
        const [wantStem, want] = t.situations ? t.situations[k] : ['', [t.questions[k]]];
        const asWritten = items.every((item, n) => {
          const [ask, right, wrong] = want[n];
          counts[item.answerIndex]++;
          return !(item.ask !== ask || item.answerText !== right || item.choices[item.answerIndex].text !== right || item.choices.length !== CHOICES_PER_ITEM
          || new Set(item.choices.map((c) => c.text)).size !== CHOICES_PER_ITEM || item.choices.some((c) => !c.correct && !wrong.includes(c.text)));
        });
        if (!asWritten || stem !== wantStem || items.length !== want.length || solution.length !== (t.situations ? want.length : 2)) { fail(`problem ${k + 1} is not built as written`); break; }
        built += items.length;
      }
      if (counts.some((n) => n < built * 0.2 || n > built * 0.3)) fail(`correct-answer positions are uneven: ${counts.join('/')}`);
      continue;
    }

    const rng = createRng(SEED);
    const positions = new Array(CHOICES_PER_ITEM).fill(0);
    let reported = 0;
    // Every allowed combination of values when the grid is small enough;
    // otherwise RUNS random instances. A small grid is gone through several
    // times, with new shuffles, so that the letter count below rests on at
    // least RUNS instances and not on the luck of one short run.
    // On GitHub (CI is set) or with FULL=1 every combination is built; a local
    // run takes at most LOCAL_SETS of them, evenly spread over the whole list.
    const every = allVarSets(t);
    const stride = every && !FULL ? Math.max(1, every.length / LOCAL_SETS) : 1;
    const grid = stride > 1 ? Array.from({ length: LOCAL_SETS }, (_, i) => every[Math.floor(i * stride)]) : every;
    const totalRuns = grid ? grid.length * Math.ceil(RUNS / grid.length) : RUNS;
    const fallbackUse = t.items.map(() => 0);
    const ranks = t.items.map(() => new Set()); // how many wrong choices were smaller than the answer
    for (let i = 0; i < totalRuns && reported < 5; i++) {
      let inst;
      try {
        inst = grid ? buildInstance(t, rng, grid[i % grid.length]) : buildInstance(t, rng);
      } catch (err) { fail(`instance ${i}: ${err.message}`); reported++; continue; }
      const where = `instance ${i} ${JSON.stringify(inst.vars)}`;
      const bad = (msg) => { fail(`${where}: ${msg}`); reported++; };

      for (const [name, s] of Object.entries(t.vars)) {
        const v = inst.vars[name];
        const k = (v - s.min) / s.step;
        if (!(v >= s.min - 1e-9 && v <= s.max + 1e-9)) bad(`${name} out of range`);
        if (Math.abs(k - Math.round(k)) > 1e-6) bad(`${name} off its step`);
      }
      for (const c of t.constraints) if (!c.test(inst.vars)) bad(`constraint "${c.rule}" violated`);
      if (/\{\w+(:\w+)?\}/.test([inst.stem, ...inst.items.map((i) => i.ask), ...inst.solution].join(' '))) bad('the text has an unfilled placeholder');
      if (!Array.isArray(inst.solution) || inst.solution.length === 0 || inst.solution.some((s) => /NaN|undefined|Infinity/.test(s))) bad('solution text is empty or contains NaN/undefined');

      inst.items.forEach((item, n) => {
        const src = t.items[n];
        const value = inst.result[src.pick];
        if (!Number.isFinite(value) || value <= 0) bad(`item ${n + 1}: answer ${value} is not a positive finite number`);
        if (nearRoundingBoundary(value, src.sig)) bad(`item ${n + 1}: answer ${value} sits on a rounding boundary`);
        if (item.choices.length !== CHOICES_PER_ITEM) bad(`item ${n + 1}: ${item.choices.length} choices`);
        if (new Set(item.choices.map((c) => c.text)).size !== item.choices.length) bad(`item ${n + 1}: choices are not distinct`);
        if (item.choices.filter((c) => c.correct).length !== 1) bad(`item ${n + 1}: needs exactly one correct choice`);
        const shown = Number(item.choices[item.answerIndex].text.replace('−', '-'));
        if (Math.abs(shown - value) > 0.006 * Math.abs(value)) bad(`item ${n + 1}: keyed choice ${shown} does not match model value ${value}`);
        positions[item.answerIndex]++;
        if (item.choices.some((c) => c.fallback)) fallbackUse[n]++;
        ranks[n].add(item.choices.filter((c) => c.value < item.choices[item.answerIndex].value).length);
        if (src.valid && item.choices.some((c) => !c.correct && !src.valid(c.value, inst.vars, inst.result))) bad(`item ${n + 1}: a choice fails the item's own validity rule`);
      });
    }

    ranks.forEach((set, n) => { if (set.size === 1 && !FIXED_RANK.has(`${t.id} ${n + 1}`)) fail(`item ${n + 1}: the answer always has the same rank among the four choices — add named mistakes on its other side`); });
    fallbackUse.forEach((count, n) => {
      if (count > totalRuns * MAX_FALLBACK_SHARE) fail(`item ${n + 1}: generic fallback choice used in ${count} of ${totalRuns} instances (limit ${MAX_FALLBACK_SHARE * 100}%) — add more named mistakes`);
    });

    // Correct answers must not favour a letter.
    const total = positions.reduce((s, n) => s + n, 0);
    if (total && positions.some((n) => n < total * 0.2 || n > total * 0.3)) fail(`correct-answer positions are uneven: ${positions.join('/')}`);

    // Same seed, same instance.
    try {
      const plain = (k, v) => (typeof v === 'function' ? undefined : v);
      const once = JSON.stringify(buildInstance(t, createRng(7)), plain);
      const twice = JSON.stringify(buildInstance(t, createRng(7)), plain);
      if (once !== twice) fail('generation is not deterministic for a fixed seed');
    } catch (err) { fail(`determinism check: ${err.message}`); }

    // Reference instance vs hand-solved answers.
    const refVars = t.reference_instance.vars;
    if (!t.constraints.every((c) => c.test(refVars))) fail('reference instance violates the template constraints');
    else if (!isUsable(t, refVars)) fail('reference instance has an answer on a rounding boundary');
    try {
      const ref = buildInstance(t, createRng(1), refVars);
      ref.items.forEach((item, n) => {
        const want = t.reference_instance.answers[n];
        if (item.answerText !== want) fail(`reference instance item ${n + 1}: computed ${item.answerText}, hand-solved ${want}`);
      });
    } catch (err) { fail(`reference instance: ${err.message}`); }

    // The figure must draw for sampled values.
    if (t.figure) {
      try {
        const sets = [t.reference_instance.vars, ...Array.from({ length: 24 }, (_, i) => sampleVars(t, createRng(3 + i)))];
        for (const vars of sets) {
          const svg = t.figure(vars);
          if (typeof svg !== 'string' || !svg.startsWith('<svg') || /NaN|undefined|Infinity/.test(svg)) { fail(`figure did not produce clean SVG for ${JSON.stringify(vars)}`); break; }
          if (!/aria-label="[^"]{40,}"/.test(svg)) { fail('figure needs a text alternative stating the givens'); break; }
        }
      } catch (err) { fail(`figure: ${err.message}`); }
    }
    notes.push(`${t.id}: ${grid ? `${stride > 1 ? `${grid.length} of` : 'all'} ${every.length} value sets` : `${totalRuns} random instances`}; fallback choice used in ${fallbackUse.map((c) => `${((100 * c) / totalRuns).toFixed(1)}%`).join(' / ')} per item; status ${t.status}`);
  }

  const concepts = conceptBankCheck(root, TEMPLATES.filter((t) => t.kind === 'concept'));
  failures.push(...concepts.problems);
  checked++;
  notes.push(`concept types: ${concepts.count} questions; the right answer is the longest in ${concepts.longest}`);

  // The bank must list every template file, and nothing else.
  const banked = new Set(TEMPLATES.map((t) => t && t.id));
  for (const id of ids) if (!banked.has(id)) failures.push(`js/engine/bank.js: template ${id} exists but is not listed`);
  for (const id of banked) if (!ids.has(id)) failures.push(`js/engine/bank.js: lists ${id}, which has no valid template file`);
  if (banked.size !== TEMPLATES.length) failures.push('js/engine/bank.js: a template is listed twice');

  const tagged = new Set();
  for (const file of walk(root, 'content/templates', /\.js$/)) {
    const t = (await load(root, file)).default;
    if (t && tax.subtopics.has(t.subtopic_id)) tagged.add(t.subtopic_id);
  }
  notes.push(`taxonomy: ${tax.topics.size} topics, ${tax.subtopics.size} subtopics; ${tagged.size} subtopics have a template`);

  if (checked === 0) notes.push('no templates or models yet');
  return { checked, failures, notes };
}
