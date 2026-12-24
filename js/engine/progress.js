// What the Progress charts draw, from the stored set history. Pure: history in, numbers out (tests/engine/progress.check.js).
import { PASSING, WEAK_BELOW, MIN_ITEMS_FOR_ADVICE } from './kpi.js';
import { SUBJECTS } from './exam.js';

export const WEIGHTS = { PSAD: 35, MSTE: 35, HGE: 30 }; // percent of the board rating, as in content/taxonomy.json
const DAY = 86400000;
const dayOf = (ms) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };

export const levelOf = (percent) => (percent >= PASSING ? 'pass' : percent >= WEAK_BELOW ? 'near' : 'weak');

// The average of the subjects by their weight on the board; null until every subject has a set.
export function weightedAverage(bySubject) {
  return SUBJECTS.every((s) => bySubject[s].sets) ? Math.round(SUBJECTS.reduce((sum, s) => sum + (WEIGHTS[s] * bySubject[s].correct) / bySubject[s].total, 0)) : null;
}

// Each of the last sets with its own score and the running score: all items of up to five sets that end with it.
export function scoreTrend(history, count = 20) {
  const sets = [...history].filter((h) => h.total > 0).sort((a, b) => a.at - b.at);
  return sets.map((h, i) => {
    const last = sets.slice(Math.max(0, i - 4), i + 1); const sum = (key) => last.reduce((n, x) => n + x[key], 0);
    return { number: i + 1, at: h.at, subject: h.subject, correct: h.correct, total: h.total, percent: Math.round((100 * h.correct) / h.total), running: Math.round((100 * sum('correct')) / sum('total')) };
  }).slice(-count);
}

// Items answered on each of the last 28 days, oldest first, and the days in a row up to today (or yesterday).
export function studyDays(history, now, days = 28) {
  const items = new Map();
  for (const h of history) items.set(dayOf(h.at), (items.get(dayOf(h.at)) || 0) + h.total);
  const back = (n) => { const d = new Date(dayOf(now)); d.setDate(d.getDate() - n); return d.getTime(); };
  let streak = 0; let from = items.has(back(0)) ? 0 : 1;
  while (items.has(back(from))) { streak++; from++; }
  return { days: Array.from({ length: days }, (_, i) => back(days - 1 - i)).map((at) => ({ at, items: items.get(at) || 0 })), streak };
}

// Topics by what they can still give: the points of the whole rating that you gain by lifting the topic to the
// passing mark. A topic counts with its share of past boards.
export function pointsToGain(byTopic, share) {
  return byTopic.filter((t) => t.total >= MIN_ITEMS_FOR_ADVICE && t.percent < PASSING && share[t.id])
    .map((t) => ({ ...t, share: share[t.id], gain: (WEIGHTS[t.subject] * share[t.id] * (PASSING - t.percent)) / 10000 }))
    .sort((a, b) => b.gain - a.gain);
}
