// Exam engine: assembles a set from the bank and grades it. Pure functions —
// no DOM, no clock, no storage — so the harness can test them directly.
import { buildInstance } from './generator.js';
import { createRng } from './rng.js';
import { isConcept, conceptCount, problemOfQuestion } from './concept.js';

// Board pacing carried from the legacy app (ROADMAP Phase 1).
export const PACING = {
  PSAD: { items: 75, minutes: 360 },
  MSTE: { items: 75, minutes: 300 },
  HGE: { items: 50, minutes: 240 },
};
export const SUBJECTS = Object.keys(PACING);
export const secondsPerItem = (subject) => (PACING[subject].minutes * 60) / PACING[subject].items;

// PSAD and HGE draw whole situations (3 items each); MSTE draws single items.
export const UNIT_FORMAT = { PSAD: 'situation', HGE: 'situation', MSTE: 'single' };
export const DRILLS = {
  quick: { label: 'Quick drill', units: { PSAD: 1, HGE: 1, MSTE: 5 } },
  full: { label: 'Full set', units: { PSAD: 3, HGE: 3, MSTE: 10 } },
  // Board length. HGE has 50 items, so its 17th situation asks only two of its three.
  mock: { label: 'Mock set', units: { PSAD: 25, HGE: 17, MSTE: 75 }, boardLength: true },
};
// How many items a set of this size has.
export const drillItems = (subject, drill) => (DRILLS[drill].boardLength
  ? PACING[subject].items
  : DRILLS[drill].units[subject] * (UNIT_FORMAT[subject] === 'situation' ? 3 : 1));

export function poolFor(subject, templates) {
  return templates.filter((t) => t.subject === subject && t.format === UNIT_FORMAT[subject]);
}

// The subject's topics that have problem types, by name, with how many each has.
export function topicsFor(subject, templates) {
  const topics = new Map();
  for (const t of poolFor(subject, templates)) {
    const row = topics.get(t.topic_id) || { id: t.topic_id, name: t.topic, types: 0 };
    row.types++;
    topics.set(t.topic_id, row);
  }
  return [...topics.values()].sort((a, b) => a.name.localeCompare(b.name));
}

// The subject's templates in the chosen topics (a Set of topic ids).
export const topicTemplates = (subject, templates, topicIds) => poolFor(subject, templates).filter((t) => topicIds.has(t.topic_id));

const seedFrom = (rng) => Math.floor(rng() * 4294967296) >>> 0;

function shuffled(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// One unit (a situation or a single item) is fully determined by its template
// and seed, so a stored { templateId, seed } is enough to show it again.
export function buildUnit(template, seed) {
  return { templateId: template.id, topic: template.topic, topicId: template.topic_id, concept: isConcept(template), seed, instance: buildInstance(template, createRng(seed)) };
}

// Which mistake an item is: its place in the problem, or, for a concept type, the
// number of the question in the type's whole list.
export const mistakeItem = (unit, item) => (unit.concept ? unit.instance.vars.k * unit.instance.items.length + item : item);

// Identifies one exact problem: the type plus its values.
export const unitKey = (unit) => `${unit.templateId}|${JSON.stringify(unit.instance.vars)}`;
const conceptKey = (template, k) => `${template.id}|{"k":${k}}`;

// The subject's templates that have outstanding mistakes, most-missed first.
export function mistakeTemplates(subject, templates, mistakes) {
  const count = new Map();
  for (const m of mistakes) count.set(m.templateId, (count.get(m.templateId) || 0) + 1);
  return poolFor(subject, templates)
    .filter((t) => count.has(t.id))
    .sort((a, b) => count.get(b.id) - count.get(a.id));
}

export function outstandingMistakes(subject, templates, mistakes) {
  const ids = new Set(poolFor(subject, templates).map((t) => t.id));
  return mistakes.filter((m) => ids.has(m.templateId)).length;
}

// Picks a topic with a chance in proportion to its share, then the problem type
// of that topic used least so far (at random among equals). A topic with both
// concept and numeric types first picks the kind, by `definitionShares` (topic id
// -> percent of its board items that are definitions). A topic with no share is
// never picked.
function pickByShare(pool, shares, definitionShares, used, rng) {
  const topics = [...new Set(pool.map((t) => t.topic_id))].filter((id) => shares[id] > 0);
  if (topics.length === 0) throw new Error('no topic in this pool has a share');
  let left = rng() * topics.reduce((sum, id) => sum + shares[id], 0);
  const topic = topics.find((id) => (left -= shares[id]) < 0) || topics.at(-1);
  let ofTopic = pool.filter((t) => t.topic_id === topic);
  const concepts = ofTopic.filter(isConcept);
  if (concepts.length && concepts.length < ofTopic.length && definitionShares) {
    ofTopic = rng() * 100 < (definitionShares[topic] || 0) ? concepts : ofTopic.filter((t) => !isConcept(t));
  }
  const types = shuffled(ofTopic, rng);
  const least = Math.min(...types.map((t) => used.get(t.id) || 0));
  const template = types.find((t) => (used.get(t.id) || 0) === least);
  used.set(template.id, least + 1);
  return template;
}

// The next problem of a concept type: a missed one, else one not seen lately, else
// any that is not in this set yet; null when the set already has them all.
function conceptUnit(template, units, avoid, missed, rng) {
  const free = shuffled(Array.from({ length: conceptCount(template) }, (_, k) => k), rng)
    .filter((k) => !units.some((u) => u.templateId === template.id && u.instance.vars.k === k));
  if (free.length === 0) return null;
  const wrong = new Set(missed.filter((m) => m.templateId === template.id).map((m) => problemOfQuestion(template, m.item)));
  const k = free.find((x) => wrong.has(x)) ?? free.find((x) => !avoid.has(conceptKey(template, x))) ?? free[0];
  // A seed decides the problem, so seeds are drawn until one gives this problem.
  for (;;) {
    const unit = buildUnit(template, seedFrom(rng));
    if (unit.instance.vars.k === k) return unit;
  }
}

// A set is determined by (subject, drill, seed, bank, avoid, shares). `avoid` is a set
// of unitKeys already seen; the assembler steers away from them when it can. With `shares`
// (topic id -> weight) topics come up in proportion to it instead of evenly. `missed` lists the
// outstanding mistakes, whose concept questions come first.
export function assembleSet({ subject, drill, seed, templates, avoid = new Set(), shares = null, definitionShares = null, missed = [] }) {
  if (!PACING[subject]) throw new Error(`unknown subject "${subject}"`);
  if (!DRILLS[drill]) throw new Error(`unknown drill "${drill}"`);
  const pool = poolFor(subject, templates);
  if (pool.length === 0) throw new Error(`no ${subject} templates in the bank yet`);

  const rng = createRng(seed);
  const wanted = DRILLS[drill].units[subject];
  const units = [];
  // A concept type whose problems were all seen lately waits, unless one of them was missed.
  const fresh = pool.filter((t) => !isConcept(t) || missed.some((m) => m.templateId === t.id)
    || Array.from({ length: conceptCount(t) }, (_, k) => k).some((k) => !avoid.has(conceptKey(t, k))));
  let order = [];
  const used = new Map();
  while (units.length < wanted) {
    // Go through every template once before any repeats; when the bank is
    // smaller than the set, a template comes back with different values.
    if (!shares && order.length === 0) order = shuffled(fresh.length ? fresh : pool, rng);
    const template = shares ? pickByShare(pool, shares, definitionShares, used, rng) : order.shift();
    let unit = isConcept(template) ? conceptUnit(template, units, avoid, missed, rng) : null;
    if (unit) { units.push(unit); continue; }
    for (let attempt = 0; attempt < 50; attempt++) {
      unit = buildUnit(template, seedFrom(rng));
      const key = unitKey(unit);
      const inThisSet = units.some((u) => unitKey(u) === key);
      // Never the same problem twice in one set; a previously seen problem is
      // accepted only if fresh values keep failing to turn up.
      if (!inThisSet && (!avoid.has(key) || attempt >= 40)) break;
    }
    units.push(unit);
  }

  return completeSet({ subject, drill, seed, units });
}

function completeSet({ subject, drill, seed, units }) {
  let questions = [];
  units.forEach((unit, u) => unit.instance.items.forEach((_, i) => questions.push({ unit: u, item: i })));
  if (DRILLS[drill].boardLength) questions = questions.slice(0, PACING[subject].items);

  return {
    subject, drill, seed, units, questions,
    timeLimitSec: Math.round(questions.length * secondsPerItem(subject)),
    distinctTemplates: new Set(units.map((u) => u.templateId)).size,
  };
}

// ---------- Saving a running set ----------
// Short fingerprint (FNV-1a) of what the examinee sees: values and choices in
// order. A saved set is resumed only if it still builds exactly the same
// problems, because an app update can change what a seed produces.
export function setFingerprint(set) {
  const text = JSON.stringify(set.units.map((u) => [u.templateId, u.instance.vars, u.instance.items.map((it) => [it.ask, it.answerIndex, it.choices.map((c) => c.text)])]));
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16);
}

export function packSet(set, progress) {
  return {
    version: 1, subject: set.subject, drill: set.drill, seed: set.seed, source: set.source,
    units: set.units.map((u) => [u.templateId, u.seed]), fingerprint: setFingerprint(set), ...progress,
  };
}

// The set and progress held in a saved record, or null when it is damaged or no
// longer matches the bank.
export function unpackSet(saved, templates) {
  try {
    if (saved.version !== 1 || !PACING[saved.subject] || !Object.hasOwn(DRILLS, saved.drill)) return null;
    const units = saved.units.map(([id, seed]) => buildUnit(poolFor(saved.subject, templates).find((t) => t.id === id), seed));
    const set = completeSet({ subject: saved.subject, drill: saved.drill, seed: saved.seed, units });
    set.source = saved.source;
    const n = set.questions.length;
    const { answers, checked, q, usedSec, mode } = saved;
    const sound = setFingerprint(set) === saved.fingerprint
      && ['practice', 'exam'].includes(mode)
      && Array.isArray(answers) && answers.length === n && answers.every((a) => a === null || [0, 1, 2, 3].includes(a))
      && Array.isArray(checked) && checked.length === n && checked.every((c) => typeof c === 'boolean')
      && Number.isInteger(q) && q >= 0 && q < n && Number.isFinite(usedSec) && usedSec >= 0;
    return sound ? { set, answers, checked, q, usedSec, mode } : null;
  } catch {
    return null;
  }
}

// `answers[q]` is the chosen choice index for question q, or null if unanswered.
export function gradeSet(set, answers) {
  const byTopic = {};
  const byTopicId = {};
  const perItem = set.questions.map(({ unit, item }, q) => {
    const u = set.units[unit];
    const it = u.instance.items[item];
    const chosen = answers[q] ?? null;
    const isCorrect = chosen === it.answerIndex;
    const topic = (byTopic[u.topic] ||= { correct: 0, total: 0 });
    topic.total++;
    if (isCorrect) topic.correct++;
    // Same tally keyed by the taxonomy id, for the saved history and the KPIs.
    const byId = (byTopicId[u.topicId] ||= { name: u.topic, correct: 0, total: 0 });
    byId.total++;
    if (isCorrect) byId.correct++;
    return {
      unit, item, chosen, isCorrect,
      answerIndex: it.answerIndex,
      mistakeItem: mistakeItem(u, item),
      templateId: u.templateId,
      seed: u.seed,
      mistake: chosen === null || isCorrect ? null : it.choices[chosen].mistake,
    };
  });
  const correct = perItem.filter((p) => p.isCorrect).length;
  return { total: perItem.length, correct, answered: perItem.filter((p) => p.chosen !== null).length, perItem, byTopic, byTopicId };
}
