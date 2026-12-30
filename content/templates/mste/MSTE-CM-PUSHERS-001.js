// MSTE-CM-PUSHERS-001 — scrapers that one pusher tractor can keep loading: number without waiting.
// Single item. Original scenario and wording (ROADMAP §3).
import { pusherScrapers } from '../../../js/models/pusherScrapers.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-PUSHERS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Scrapers that one pusher tractor can keep loading: number without waiting',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 400, max: 2000, step: 50, unit: 'm' },
    v: { min: 16, max: 30, step: 1, unit: 'km/h' },
    w: { min: 28, max: 45, step: 1, unit: 'km/h' },
    f: { min: 1.5, max: 3, step: 0.1, unit: 'min' },
    p: { min: 1.1, max: 1.9, step: 0.1, unit: 'min' },
  },
  constraints: [
    { rule: 'a usual number of scrapers', test: (v) => { let r; try { r = pusherScrapers(v); } catch { return false; } return r.N >= 3 && r.N <= 8; } },
    { rule: 'not on the edge of another number', test: (v) => { let r; try { r = pusherScrapers(v); } catch { return false; } return r.x - Math.floor(r.x) >= 0.08 && r.x - Math.floor(r.x) <= 0.92; } },
  ],

  stem: 'Scrapers carry earth over {D} m, at {v} km/h loaded and at {w} km/h on the way back. Loading, dumping and turning take another {f} minutes for each scraper in every cycle. A pusher tractor helps each scraper to load. It needs {p} minutes for one scraper, until it stands ready for the next one.',

  figure: null,
  model: pusherScrapers,
  live: null,

  items: [
    {
      ask: 'How many scrapers can one pusher serve at most, so that no scraper has to wait for it?',
      pick: 'N', unit: 'scrapers', sig: 3, decimals: 0,
      distractors: [
        { name: 'oneWay', value: (v, r) => Math.floor(((0.06 * v.D) / v.v + v.f) / v.p) },
        { name: 'roundedUp', value: (v, r) => r.N + 1 },
        { name: 'noFixedTime', value: (v, r) => Math.floor((r.T - v.f) / v.p) },
        { name: 'twoMore', value: (v, r) => r.N + 2 },
        { name: 'oneLess', value: (v, r) => r.N - 1 },
        { name: 'pusherAdded', value: (v, r) => Math.floor((r.T + v.p) / v.p) + 1 },
      ],
      valid: (x, v, r) => Math.abs(x - Math.round(x)) < 1e-9 && x >= 1 && Math.abs(x - r.N) >= 1,
    },
  ],

  solution: (v, r) => [
    `Travel: 0.06(${v.D})/${v.v} + 0.06(${v.D})/${v.w} = ${g((0.06 * v.D) / v.v)} + ${g((0.06 * v.D) / v.w)} minutes. With the other ${v.f} minutes the cycle of a scraper takes ${g(r.T)} minutes.`,
    `In this time the pusher can load ${g(r.T)}/${v.p} = ${g(r.x)} scrapers, so ${r.N} whole ones.`,
    `With ${r.N + 1} scrapers the pusher would set the pace, and every scraper would lose some time in each cycle.`,
  ],

  refs: ['Construction management: balance of machines'],

  // Hand-solved: 1000 m, 20 and 30 km/h, 2 min, 1.6 min: 4.
  reference_instance: { vars: { D: 1000, v: 20, w: 30, f: 2, p: 1.6 }, answers: ['4'] },

  status: 'verified',
  bank_version: null,
};
