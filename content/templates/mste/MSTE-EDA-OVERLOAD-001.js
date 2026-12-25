// MSTE-EDA-OVERLOAD-001 — strength and load that both vary: chance that the load is larger.
// Single item. Original scenario and wording (ROADMAP §3).
import { loadOverStrength } from '../../../js/models/loadOverStrength.js';
import { phi } from '../../../js/models/normalProbability.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-OVERLOAD-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.distributions',
  archetype: 'Strength and load that both vary: chance that the load is larger',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R: { min: 40, max: 70, step: 1, unit: 'kN' },
    a: { min: 3, max: 8, step: 1, unit: 'kN' },
    S: { min: 25, max: 55, step: 1, unit: 'kN' },
    b: { min: 3, max: 9, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'a chance that the table can show', test: (v) => { let r; try { r = loadOverStrength(v); } catch { return false; } return r.z >= 1 && r.z <= 2.3; } },
    { rule: 'z is not a half-way case at the third decimal', test: (v) => { let r; try { r = loadOverStrength(v); } catch { return false; } return Math.round((1000 * (v.R - v.S)) / r.s) % 10 !== 5; } },
  ],

  stem: 'The strength of a type of roof anchor has a mean of {R} kN and a standard deviation of {a} kN. The largest wind load on an anchor has a mean of {S} kN and a standard deviation of {b} kN. Both follow a normal distribution, and they do not depend on each other. Round z to two decimal places for the table.',

  figure: null,
  model: loadOverStrength,
  live: null,

  items: [
    {
      ask: 'In what percentage of cases is the load larger than the strength?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'deviationsAdded', value: (v, r) => 100 * phi(-(v.R - v.S) / (v.a + v.b)) },
        { name: 'strengthOnly', value: (v, r) => 100 * phi(-(v.R - v.S) / v.a) },
        { name: 'loadOnly', value: (v, r) => 100 * phi(-(v.R - v.S) / v.b) },
        { name: 'twoTails', value: (v, r) => 2 * r.p },
        { name: 'halfTail', value: (v, r) => r.p / 2 },
        { name: 'meanToZ', value: (v, r) => 50 - r.p },
        { name: 'meanDeviation', value: (v, r) => 100 * phi((-2 * (v.R - v.S)) / (v.a + v.b)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
  ],

  solution: (v, r) => [
    `Look at the margin M = strength − load. It is also normal. Its mean is ${v.R} − ${v.S} = ${v.R - v.S} kN, and the variances add: √(${v.a}² + ${v.b}²) = ${g(r.s)} kN.`,
    `The anchor fails when M is below zero: z = (0 − ${v.R - v.S})/${g(r.s)} = −${r.z.toFixed(2)}.`,
    `The area to the left of z is ${formatSig(r.p / 100, 3)}, so the load is larger in ${formatSig(r.p, 3)}% of cases.`,
  ],

  refs: ['Statistics: difference of two normal variables', 'Structural reliability'],

  // Hand-solved: margin 18, deviation 10, z = -1.80, table 0.0359.
  reference_instance: { vars: { R: 60, a: 6, S: 42, b: 8 }, answers: ['3.59'] },

  status: 'verified',
  bank_version: null,
};
