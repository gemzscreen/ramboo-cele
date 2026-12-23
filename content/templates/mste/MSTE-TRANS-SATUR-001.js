// MSTE-TRANS-SATUR-001 — signal approach: ratio of volume to capacity.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { approachSaturation } from '../../../js/models/approachSaturation.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-SATUR-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Signal approach: ratio of volume to capacity',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 1650, max: 1900, step: 50, unit: 'veh/h' },
    n: { min: 2, max: 3, step: 1, unit: 'lanes' },
    g: { min: 20, max: 45, step: 1, unit: 's' },
    C: { min: 60, max: 120, step: 5, unit: 's' },
    q: { min: 300, max: 1600, step: 20, unit: 'veh/h' },
  },
  constraints: [
    { rule: 'the green is 25 to 48% of the cycle', test: (v) => v.g >= 0.25 * v.C && v.g <= 0.48 * v.C },
    { rule: 'the ratio is 0.55 to 0.96', test: (v) => { let r; try { r = approachSaturation(v); } catch { return false; } return r.X >= 0.55 && r.X <= 0.96; } },
  ],

  stem: 'At a signal with a cycle of {C} s, one approach has an effective green of {g} s. The approach has {n} lanes. Each lane can pass {s} vehicles an hour if the light is always green. The approach carries {q} vehicles an hour, spread evenly over its lanes.',

  figure: null,
  model: approachSaturation,
  live: null,

  items: [
    {
      ask: 'Determine the ratio of the volume to the capacity of the approach.',
      pick: 'X', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutGreen', value: (v, r) => v.q / (v.s * v.n) },
        { name: 'usedRed', value: (v, r) => (v.q * v.C) / (v.s * v.n * (v.C - v.g)) },
        { name: 'invertedIt', value: (v, r) => 1 / r.X },
        { name: 'gaveSpareShare', value: (v, r) => 1 - r.X },
        { name: 'usedGreenRatioOnly', value: (v, r) => v.g / v.C },
        { name: 'usedGreenToRed', value: (v, r) => (v.q * (v.C - v.g)) / (v.s * v.n * v.g) },
      ],
    },
  ],

  solution: (v, r) => [
    `Share of green: ${v.g}/${v.C} = ${g(v.g / v.C)}.`,
    `Capacity: ${v.s}(${v.n})(${g(v.g / v.C)}) = ${g(r.c)} vehicles an hour.`,
    `Ratio: ${v.q}/${g(r.c)} = ${say(r.X)}. Below 1, the queue clears in the green on average. Above about 0.90, delays grow fast.`,
  ],

  refs: ['Traffic engineering: capacity of a signalized approach'],

  // Hand-solved: 3600/3 = 1200; 900/1200 = 0.75.
  reference_instance: { vars: { s: 1800, n: 2, g: 30, C: 90, q: 900 }, answers: ['0.750'] },

  status: 'verified',
  bank_version: null,
};
