// MSTE-NM-INTERP-001 — second-degree interpolation in a stage-discharge table.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { quadInterp } from '../../../js/models/quadInterp.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-NM-INTERP-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.interpolation',
  archetype: 'Newton forward differences: second-degree interpolation in a table',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y1: { min: 2, max: 8, step: 0.5, unit: 'm³/s' },
    y2: { min: 7, max: 20, step: 0.5, unit: 'm³/s' },
    y3: { min: 18, max: 45, step: 0.5, unit: 'm³/s' },
  },
  constraints: [
    { rule: 'discharge rises faster at each step', test: (v) => { const r = quadInterp(v); return r.d1 >= 3 && r.dd >= 0.35 * v.y2 && r.dd <= v.y2; } },
  ],

  stem: 'A river gauge has been calibrated at three stages: at depths of 1, 2 and 3 m the discharges are {y1}, {y2} and {y3} m³/s. The discharge at a depth of 2.5 m is to be read from the second-degree polynomial that passes through all three points.',

  figure: null,
  model: quadInterp,
  live: null,

  items: [
    {
      ask: 'Determine the discharge at a depth of 2.5 m.',
      pick: 'y', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => r.linear },
        { name: 'extendedTheFirstStep', value: (v, r) => v.y1 + 1.5 * r.d1 },
        { name: 'forgotToHalve', value: (v, r) => v.y1 + 1.5 * r.d1 + 0.75 * r.dd },
        { name: 'usedOneHalfStep', value: (v, r) => v.y1 + 0.5 * r.d1 - r.dd / 8 },
        { name: 'averagedAllThree', value: (v, r) => (v.y1 + v.y2 + v.y3) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `First differences: ${v.y2} − ${v.y1} = ${g(r.d1)} and ${v.y3} − ${v.y2} = ${g(v.y3 - v.y2)}. Second difference: ${g(r.dd)}.`,
    'From the first point, 2.5 m is p = 1.5 steps away.',
    `y = y₁ + pΔ + [p(p − 1)/2]Δ² = ${v.y1} + 1.5(${g(r.d1)}) + 0.375(${g(r.dd)}) = ${f(r.y)} m³/s.`,
    `A straight line between the last two points would give ${f(r.linear)} m³/s, which is too high because the curve bends upward.`,
  ],

  refs: ['Numerical methods: Newton forward-difference interpolation'],

  // Hand-solved: differences 7 and 14, second 7; 5 + 10.5 + 2.625 = 18.125.
  reference_instance: { vars: { y1: 5, y2: 12, y3: 26 }, answers: ['18.1'] },

  status: 'verified',
  bank_version: null,
};
