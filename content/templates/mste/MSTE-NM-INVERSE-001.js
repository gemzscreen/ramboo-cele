// MSTE-NM-INVERSE-001 — inverse interpolation: water level for a wanted storage.
// Single item. Original scenario and wording (ROADMAP §3).
import { levelForStorage } from '../../../js/models/levelForStorage.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-INVERSE-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.interpolation',
  archetype: 'Inverse interpolation: water level for a wanted storage',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 1, max: 4, step: 0.5, unit: 'm' },
    S0: { min: 10, max: 40, step: 5, unit: '' },
    S1: { min: 40, max: 90, step: 5, unit: '' },
    S2: { min: 100, max: 200, step: 5, unit: '' },
    S: { min: 50, max: 180, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the storage curve bends clearly', test: (v) => { const a = v.S1 - v.S0; const b = v.S2 - 2 * v.S1 + v.S0; if (a < 20 || b < 0.5 * a || b > 1.4 * a) return false; const f = (v.S - v.S1) / (v.S2 - v.S1); return f >= 0.25 && f <= 0.75; } },
  ],

  stem: 'A small reservoir was surveyed at three water levels, {h} m apart. From the lowest level up, it holds {S0}, {S1} and {S2} thousand m³. Take the storage as a second-degree function of the height, passed through the three readings.',

  figure: null,
  model: levelForStorage,
  live: null,

  items: [
    {
      ask: 'How high above the lowest of the three levels must the water stand to store {S} thousand m³?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => v.h * (1 + (v.S - v.S1) / (v.S2 - v.S1)) },
        { name: 'straightThroughEnds', value: (v, r) => (2 * v.h * (v.S - v.S0)) / (v.S2 - v.S0) },
        { name: 'aboveMiddle', value: (v, r) => r.z - v.h },
        { name: 'firstDifferenceOnly', value: (v, r) => (v.h * (v.S - v.S0)) / r.a },
        { name: 'stepsOnly', value: (v, r) => r.s },
        { name: 'leftOutHalf', value: (v, r) => (v.h * (-(r.a - r.b) + Math.sqrt((r.a - r.b) ** 2 + 4 * r.b * (v.S - v.S0)))) / (2 * r.b) },
        { name: 'byProportion', value: (v, r) => (2 * v.h * v.S) / v.S2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.015 * r.z,
    },
  ],

  solution: (v, r) => [
    `Differences: ${r.a} and ${v.S2 - v.S1}, so the second difference is ${r.b}. With s steps from the lowest level, S = ${v.S0} + ${r.a}s + ${r.b}s(s − 1)/2.`,
    `Put S = ${v.S}: ${g(r.p)}s² ${r.q < 0 ? '−' : '+'} ${g(Math.abs(r.q))}s = ${v.S - v.S0}, so s = ${g(r.s)}.`,
    `Height: ${g(r.s)}(${v.h}) = ${say(r.z)} m. A straight line between the upper two readings would give ${g(v.h * (1 + (v.S - v.S1) / (v.S2 - v.S1)))} m.`,
  ],

  refs: ['Numerical methods: Newton forward differences, inverse interpolation'],

  // Hand-solved: 1.5(2) = 3.
  reference_instance: { vars: { h: 2, S0: 20, S1: 50, S2: 100, S: 72 }, answers: ['2.98'] },

  status: 'verified',
  bank_version: null,
};
