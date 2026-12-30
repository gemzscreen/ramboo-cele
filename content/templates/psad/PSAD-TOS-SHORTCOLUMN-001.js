// PSAD-TOS-SHORTCOLUMN-001 — floor on two long columns and a short one: shear in the short column, sideways movement, its end moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnShares } from '../../../js/models/columnShares.js';
import { figColumnShares } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-SHORTCOLUMN-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Floor on two long columns and a short one: shear in the short column, sideways movement, its end moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 3.6, max: 5.4, step: 0.2, unit: 'm' },
    h: { min: 1.8, max: 3.4, step: 0.2, unit: 'm' },
    F: { min: 60, max: 180, step: 5, unit: 'kN' },
    B: { min: 10000, max: 40000, step: 2000, unit: 'kN·m²' },
  },
  constraints: [
    { rule: 'the short column is clearly shorter', test: (v) => v.h <= 0.72 * v.H && v.h >= 0.42 * v.H },
    { rule: 'a movement that can be measured', test: (v) => { let r; try { r = columnShares(v); } catch { return false; } return r.d >= 1 && r.M <= 160; } },
  ],

  stem: 'A very stiff floor stands on three equal columns that are fixed at the top and at the foot. Two of them are {H} m high. The third stands on a retaining wall and is only {h} m high. In an earthquake a horizontal force of {F} kN acts on the floor, which moves sideways without turning. The bending stiffness of each column is EI = {B} kN·m². Neglect the axial force and the shear strain of the columns.',

  figure: figColumnShares,
  model: columnShares,
  live: null,

  items: [
    {
      ask: 'Determine the shear in the short column.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'equalShares', value: (v, r) => v.F / 3 },
        { name: 'straight', value: (v, r) => (v.F * v.H) / (v.H + 2 * v.h) },
        { name: 'square', value: (v, r) => (v.F * v.H ** 2) / (v.H ** 2 + 2 * v.h ** 2) },
        { name: 'longColumn', value: (v, r) => r.U },
        { name: 'oneLong', value: (v, r) => (v.F * r.q) / (1 + r.q) },
        { name: 'fourth', value: (v, r) => (v.F * v.H ** 4) / (v.H ** 4 + 2 * v.h ** 4) },
        { name: 'longPair', value: (v, r) => 2 * r.U },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the sideways movement of the floor.',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'hinged', value: (v, r) => 4 * r.d },
        { name: 'equalShares', value: (v, r) => (1000 * v.F * v.H ** 3) / (36 * v.B) },
        { name: 'noShort', value: (v, r) => (1000 * v.F * v.H ** 3) / (24 * v.B) },
        { name: 'half', value: (v, r) => r.d / 2 },
        { name: 'double', value: (v, r) => 2 * r.d },
        { name: 'allShort', value: (v, r) => (1000 * v.F * v.h ** 3) / (36 * v.B) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'Determine the moment at the ends of the short column.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'hinged', value: (v, r) => r.V * v.h },
        { name: 'longColumn', value: (v, r) => r.N },
        { name: 'equalShares', value: (v, r) => (v.F * v.h) / 6 },
        { name: 'longHeight', value: (v, r) => (r.V * v.H) / 2 },
        { name: 'third', value: (v, r) => (r.V * v.h) / 3 },
        { name: 'cantileverHalf', value: (v, r) => (v.F * v.h) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `A column with fixed ends has the stiffness 12EI/h³. All three move by the same amount, so the shears are as the stiffnesses. The short column is (${v.H}/${v.h})³ = ${g(r.q)} times as stiff as a long one: V = ${v.F}(${g(r.q)})/(2 + ${g(r.q)}) = ${say(r.V)} kN.`,
    `A long column carries ${g(r.U)} kN. Movement: VH³/(12EI) = ${g(r.U)}(${v.H})³/[12(${v.B})] = ${g(r.d / 1000)} m = ${say(r.d)} mm.`,
    `The moment is zero at half the height, so M = Vh/2 = ${g(r.V)}(${v.h})/2 = ${say(r.M)} kN·m. A long column has only ${g(r.N)} kN·m. Low walls between columns make short columns in the same way, and many buildings have failed there in earthquakes.`,
  ],

  refs: ['Theory of structures: stiffness of columns, sway'],

  // Hand-solved: 4 m, 2 m, 100 kN, 20 000: 80; 2.6667; 80.
  reference_instance: { vars: { H: 4, h: 2, F: 100, B: 20000 }, answers: ['80.0', '2.67', '80.0'] },

  status: 'verified',
  bank_version: null,
};
