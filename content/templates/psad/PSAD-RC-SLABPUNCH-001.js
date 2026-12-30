// PSAD-RC-SLABPUNCH-001 — flat slab at an inner column: factored punching shear, design strength, largest load.
// Situation. Original scenario and wording (ROADMAP §3).
import { slabPunch } from '../../../js/models/slabPunch.js';
import { figSlabPunch } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-SLABPUNCH-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Flat slab at an inner column: factored punching shear, design strength, largest load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 4.5, max: 6.5, step: 0.25, unit: 'm' },
    c: { min: 300, max: 600, step: 25, unit: 'mm' },
    d: { min: 130, max: 230, step: 5, unit: 'mm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    q: { min: 9, max: 18, step: 0.5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the square column and depth keep the first limit governing', test: (v) => v.c <= 3.8 * v.d },
    { rule: 'the slab is used in earnest', test: (v) => { let r; try { r = slabPunch(v); } catch { return false; } return r.V >= 0.55 * r.R && r.V <= 1.25 * r.R; } },
  ],

  stem: 'A flat slab without beams or drop panels rests on square columns of {c} × {c} mm, in square panels of {L} × {L} m. Its average effective depth is {d} mm. The factored load is {q} kPa, with the weight of the slab included. f′<sub>c</sub> = {fc} MPa, normal-weight concrete. Look at an inner column, with no moment passed from slab to column. The slab has no shear steel. φ = 0.75.',

  figure: figSlabPunch,
  model: slabPunch,
  live: null,

  items: [
    {
      ask: 'Determine the factored shear on the critical section around the column.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholePanel', value: (v, r) => v.q * v.L * v.L },
        { name: 'columnOnly', value: (v, r) => v.q * (v.L * v.L - (v.c / 1000) ** 2) },
        { name: 'fullDepthAround', value: (v, r) => v.q * (v.L * v.L - ((v.c + 2 * v.d) / 1000) ** 2) },
        { name: 'oneWay', value: (v, r) => (v.q * v.L * (v.L - v.c / 1000)) / 2 },
        { name: 'oneWayAtD', value: (v, r) => v.q * v.L * (v.L / 2 - (v.c + 2 * v.d) / 2000) },
        { name: 'quarter', value: (v, r) => r.V / 4 },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.012 * r.V,
    },
    {
      ask: 'Determine the design punching strength of the slab.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.R / 0.75 },
        { name: 'oneWayStress', value: (v, r) => (r.R * 0.17) / 0.33 },
        { name: 'columnPerimeter', value: (v, r) => (0.75 * r.vc * 4 * v.c * v.d) / 1000 },
        { name: 'fullDepthAround', value: (v, r) => (0.75 * r.vc * 4 * (v.c + 2 * v.d) * v.d) / 1000 },
        { name: 'bendingPhi', value: (v, r) => (r.R * 0.9) / 0.75 },
        { name: 'threeSides', value: (v, r) => 0.75 * r.R },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'What is the largest factored load that punching allows?',
      pick: 'qm', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'wholePanel', value: (v, r) => r.R / (v.L * v.L) },
        { name: 'noPhi', value: (v, r) => r.qm / 0.75 },
        { name: 'oneWayStress', value: (v, r) => (r.qm * 0.17) / 0.33 },
        { name: 'columnPerimeter', value: (v, r) => ((0.75 * r.vc * 4 * v.c * v.d) / 1000) / r.area },
        { name: 'sameLoad', value: (v, r) => v.q },
        { name: 'fullDepthAround', value: (v, r) => (0.75 * r.vc * 4 * (v.c + 2 * v.d) * v.d) / 1000 / r.area },
        { name: 'phiTwice', value: (v, r) => 0.75 * r.qm },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.qm) >= 0.03 * r.qm,
    },
  ],

  solution: (v, r) => [
    `The critical section is d/2 from the faces of the column: a square with sides of ${v.c} + ${v.d} = ${r.s} mm and b<sub>o</sub> = 4(${r.s}) = ${r.b0} mm. The load outside it: V<sub>u</sub> = ${v.q}[${v.L}² − ${r.s / 1000}²] = ${say(r.V)} kN.`,
    `v<sub>c</sub> is the least of 0.33√f′<sub>c</sub>, 0.17(1 + 2/β)√f′<sub>c</sub> and 0.083(α<sub>s</sub>d/b<sub>o</sub> + 2)√f′<sub>c</sub>. For a square inner column β = 1 and α<sub>s</sub> = 40, and 0.083[40(${v.d})/${r.b0} + 2] = ${g(0.083 * ((40 * v.d) / r.b0 + 2))}, so 0.33 governs: v<sub>c</sub> = ${g(r.vc)} MPa. φV<sub>c</sub> = 0.75(${g(r.vc)})(${r.b0})(${v.d})/1000 = ${say(r.R)} kN${r.V > r.R ? ', less than the shear. The slab needs a larger column, a drop panel or shear steel' : ', more than the shear'}.`,
    `q = ${g(r.R)}/${g(r.area)} = ${say(r.qm)} kPa. Punching comes without warning, so a flat slab also needs bottom bars that run through the column.`,
  ],

  refs: ['NSCP 2015 Section 422.6: two-way shear strength'],

  // Hand-solved: 5 m, 400 and 160 mm, 30 MPa, 14 kPa: 345.61; 485.85; 19.681.
  reference_instance: { vars: { L: 5, c: 400, d: 160, fc: 30, q: 14 }, answers: ['346', '486', '19.7'] },

  status: 'verified',
  bank_version: null,
};
