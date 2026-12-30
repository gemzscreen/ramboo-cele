// MSTE-CM-HOISTRUSH-001 — site hoist in the morning: minutes until the last worker is up.
// Single item. Original scenario and wording (ROADMAP §3).
import { hoistRush } from '../../../js/models/hoistRush.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-HOISTRUSH-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Site hoist in the morning: minutes until the last worker is up',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 70, max: 300, step: 5, unit: '' },
    n: { min: 10, max: 24, step: 2, unit: '' },
    H: { min: 36, max: 120, step: 6, unit: 'm' },
    s: { min: 30, max: 60, step: 5, unit: 'm/min' },
    a: { min: 1.5, max: 3, step: 0.5, unit: 'min' },
  },
  constraints: [
    { rule: 'the last trip is not full', test: (v) => v.N % v.n !== 0 },
    { rule: 'a morning that is long enough to matter', test: (v) => { let r; try { r = hoistRush(v); } catch { return false; } return r.k >= 5 && r.k <= 16; } },
  ],

  stem: '{N} workers wait at the foot of a tower for the site hoist, which has {n} places. All of them work on the top floor, {H} m higher. The hoist runs at {s} m/min in both directions. Loading and unloading take {a} minutes together for each trip up. The hoist starts at the foot and comes down empty.',

  figure: null,
  model: hoistRush,
  live: null,

  items: [
    {
      ask: 'How many minutes pass until the last worker is on the top floor?',
      pick: 'T', unit: 'min', sig: 3,
      distractors: [
        { name: 'emptyReturnToo', value: (v, r) => r.k * (2 * r.o + v.a) },
        { name: 'noReturn', value: (v, r) => r.k * (r.o + v.a) },
        { name: 'noLoading', value: (v, r) => (2 * r.k - 1) * r.o },
        { name: 'notRounded', value: (v, r) => (v.N / v.n) * (2 * r.o + v.a) - r.o },
        { name: 'oneTripLess', value: (v, r) => r.T - 2 * r.o - v.a },
        { name: 'oneTripMore', value: (v, r) => r.T + 2 * r.o + v.a },
        { name: 'loadingTwice', value: (v, r) => r.T + r.k * v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.02 * r.T,
    },
  ],

  solution: (v, r) => [
    `Trips: ${v.N}/${v.n} = ${g(v.N / v.n)}, so ${r.k} trips. The last one is not full.`,
    `One way takes ${v.H}/${v.s} = ${g(r.o)} minutes. Each trip up takes ${v.a} + ${g(r.o)} = ${g(r.o + v.a)} minutes.`,
    `The hoist comes down empty ${r.k - 1} times: ${r.k}(${g(r.o + v.a)}) + ${r.k - 1}(${g(r.o)}) = ${say(r.T)} minutes. Crews that start at different hours, or that begin on lower floors, shorten this wait.`,
  ],

  refs: ['Construction management: equipment productivity, vertical transport'],

  // Hand-solved: 130 workers, 16 places, 60 m at 40 m/min, 1.5 min: 9(3) + 8(1.5) = 39.
  reference_instance: { vars: { N: 130, n: 16, H: 60, s: 40, a: 1.5 }, answers: ['39.0'] },

  status: 'verified',
  bank_version: null,
};
