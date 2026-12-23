// PSAD-SOM-DEFLECT-001 — simple steel beam: deflection from a uniform load, total deflection, inertia for a limit of span over 360.
// Situation. Original scenario and wording (ROADMAP §3).
import { beamDeflection } from '../../../js/models/beamDeflection.js';
import { figDeflectedBeam } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-SOM-DEFLECT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'Simple steel beam: deflection from a uniform load, total deflection, inertia for a limit of span over 360',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 5, max: 10, step: 0.5, unit: 'm' },
    w: { min: 6, max: 20, step: 1, unit: 'kN/m' },
    P: { min: 10, max: 60, step: 5, unit: 'kN' },
    I: { min: 80, max: 500, step: 10, unit: '×10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'total deflection between L/700 and L/250, and not near L/360', test: (v) => { const { total, limit } = beamDeflection(v); return total / limit >= 0.51 && total / limit <= 1.44 && Math.abs(total / limit - 1) >= 0.08; } },
  ],

  stem: 'A rolled steel floor beam spans {L} m between two masonry walls that let its ends turn freely. It carries a uniform load of {w} kN/m, its own weight included, and a concentrated load of {P} kN at midspan. The moment of inertia of its section is {I}×10⁶ mm⁴, and E = 200 GPa. The total deflection is not to be more than 1/360 of the span.',

  figure: figDeflectedBeam,
  model: beamDeflection,
  live: null,

  items: [
    {
      ask: 'Determine the midspan deflection from the uniform load alone.',
      pick: 'uniform', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedFixedEnds', value: (v, r) => r.uniform / 5 },
        { name: 'usedCantilever', value: (v, r) => (r.uniform * 48) / 5 },
        { name: 'loadAtMidspan', value: (v, r) => (r.uniform * 8) / 5 },
        { name: 'usedOneHundredEightyFive', value: (v, r) => (r.uniform * 384) / (5 * 185) },
      ],
    },
    {
      ask: 'Determine the total midspan deflection.',
      pick: 'total', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutUniformLoad', value: (v, r) => r.point },
        { name: 'leftOutPointLoad', value: (v, r) => r.uniform },
        { name: 'usedFixedEndsForBoth', value: (v, r) => r.uniform / 5 + r.point / 4 },
        { name: 'doubledPointLoad', value: (v, r) => r.uniform + 2 * r.point },
        { name: 'gaveTheLimit', value: (v, r) => r.limit },
      ],
    },
    {
      ask: 'What is the least moment of inertia that keeps the deflection within the limit?',
      pick: 'Ireq', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'invertedTheRatio', value: (v, r) => (v.I * r.limit) / r.total },
        { name: 'usedSpanOver240', value: (v, r) => (r.Ireq * 240) / 360 },
        { name: 'usedUniformLoadOnly', value: (v, r) => (v.I * r.uniform) / r.limit },
        { name: 'usedSpanOver180', value: (v, r) => r.Ireq / 2 },
        { name: 'usedPointLoadOnly', value: (v, r) => (v.I * r.point) / r.limit },
      ],
    },
  ],

  solution: (v, r) => [
    `Uniform load: 5wL⁴/(384EI) = 5(${v.w})(${v.L})⁴(10¹²)/[384(200 000)(${v.I}×10⁶)] = ${f(r.uniform)} mm, with w in N/mm.`,
    `Load at midspan: PL³/(48EI) = ${v.P}(10³)(${v.L})³(10⁹)/[48(200 000)(${v.I}×10⁶)] = ${g(r.point)} mm.`,
    `Total: ${g(r.uniform)} + ${g(r.point)} = ${f(r.total)} mm.`,
    `Limit: ${g(1000 * v.L)}/360 = ${g(r.limit)} mm. Deflection varies inversely with I, so I = ${v.I}(${g(r.total)}/${g(r.limit)}) = ${f(r.Ireq)}×10⁶ mm⁴.`,
  ],

  refs: ['Elastic deflection of simple beams: 5wL⁴/(384EI) and PL³/(48EI)'],

  // Hand-solved: 5(12)(7⁴)(10¹²)/(384 × 2×10⁵ × 1.8×10⁸) = 10.421; 5.955; total 16.376; I = 180(16.376/19.444) = 151.6.
  reference_instance: { vars: { L: 7, w: 12, P: 30, I: 180 }, answers: ['10.4', '16.4', '152'] },

  status: 'verified',
  bank_version: null,
};
