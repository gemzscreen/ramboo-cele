// Terms engine: draws a round of definition items and keeps the terms that were
// missed. Pure functions, except the small store at the end, whose backend is
// injected like the one in storage.js.
import { createRng } from './rng.js';

export const ROUND = 10;
export const TERM_CHOICES = 4;
export const TERMS_KEY = 'ramboo-cele.terms';

function shuffled(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const termPool = (terms, subject, missed = null) => terms.filter((t) => (subject === 'ALL' || t.subject === subject) && (!missed || missed.has(t.id)));

// The wrong choices are other terms of the same group: the ones it is mixed up with.
export function termItem(term, terms, rng) {
  const others = shuffled(terms.filter((t) => t.group === term.group && t.id !== term.id), rng).slice(0, TERM_CHOICES - 1);
  const choices = shuffled([term, ...others], rng);
  return { term, choices, answerIndex: choices.indexOf(term) };
}

export function termRound({ terms, subject, seed, missed = null, avoid = new Set() }) {
  const rng = createRng(seed);
  const pool = shuffled(termPool(terms, subject, missed), rng);
  const fresh = pool.filter((t) => !avoid.has(t.id));
  return [...fresh, ...pool.filter((t) => avoid.has(t.id))].slice(0, ROUND).map((t) => termItem(t, terms, rng));
}

// Remembers the missed terms and the ones shown lately. A term leaves the
// missed list once it is answered correctly.
export function createTermStore(backend, terms) {
  const known = new Set(terms.map((t) => t.id));
  let memory = null;
  const clean = (list) => (Array.isArray(list) ? list.filter((id) => known.has(id)) : []);
  const read = () => {
    if (memory) return memory;
    try { const d = JSON.parse(backend.getItem(TERMS_KEY)) || {}; return { missed: clean(d.missed), seen: clean(d.seen) }; } catch { return { missed: [], seen: [] }; }
  };
  return {
    missed: () => new Set(read().missed),
    seen: () => new Set(read().seen),
    record(id, correct) {
      const d = read();
      d.missed = d.missed.filter((x) => x !== id);
      if (!correct) d.missed.push(id);
      d.seen = [...d.seen.filter((x) => x !== id), id].slice(-Math.floor(terms.length / 2));
      try { backend.setItem(TERMS_KEY, JSON.stringify(d)); memory = null; } catch { memory = d; }
    },
  };
}
