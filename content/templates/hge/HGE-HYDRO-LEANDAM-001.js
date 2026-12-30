// HGE-HYDRO-LEANDAM-001 — triangular dam without tension: least base without and with uplift, pressure at the toe.
// Situation. Original scenario and wording (ROADMAP §3).
import { leanDam } from '../../../js/models/leanDam.js';
import { figLeanDam } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-LEANDAM-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Triangular dam without tension: least base without and with uplift, pressure at the toe',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 10, max: 50, step: 1, unit: 'm' },
    g: { min: 22.5, max: 24.5, step: 0.1, unit: 'kN/m³' },
    k: { min: 25, max: 100, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the uplift changes the base', test: (v) => { let r; try { r = leanDam(v); } catch { return false; } return r.B >= 1.05 * r.B0; } },
  ],

  stem: 'A concrete dam has a triangular section {H} m high, with an upright face on the water side and its point at the top. The concrete weighs {g} kN/m³. In the design flood the water stands at the top of the dam, and there is no water on the other side. The dam must not have tension at the heel, so the resultant of its weight, the push of the water and any uplift must cross the base within the middle third.',

  figure: figLeanDam,
  model: leanDam,
  live: null,

  items: [
    {
      ask: 'Neglect uplift. Determine the least width of the base.',
      pick: 'B0', unit: 'm', sig: 3,
      distractors: [
        { name: 'overturning', value: (v, r) => v.H / Math.sqrt(2 * r.s) },
        { name: 'noRoot', value: (v, r) => v.H / r.s },
        { name: 'submerged', value: (v, r) => v.H / Math.sqrt(r.s - 1) },
        { name: 'height', value: (v, r) => v.H },
        { name: 'halfBase', value: (v, r) => 0.8 * r.B0 },
        { name: 'rootTurned', value: (v, r) => (v.H * Math.sqrt(r.s)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B0) >= 0.03 * r.B0,
    },
    {
      ask: 'Now the uplift pressure is {k}% of the full water pressure at the heel and falls in a straight line to zero at the toe. Determine the least width of the base.',
      pick: 'B', unit: 'm', sig: 3,
      distractors: [
        { name: 'noUplift', value: (v, r) => r.B0 },
        { name: 'fullUplift', value: (v, r) => v.H / Math.sqrt(r.s - 1) },
        { name: 'upliftAdded', value: (v, r) => v.H / Math.sqrt(r.s + v.k / 100) },
        { name: 'noRoot', value: (v, r) => v.H / r.e },
        { name: 'evenUplift', value: (v, r) => v.H / Math.sqrt(Math.max(0.2, r.s - v.k / 50)) },
        { name: 'percentOfBase', value: (v, r) => r.B0 * (1 + v.k / 100) },
        { name: 'overturning', value: (v, r) => v.H / Math.sqrt(2 * r.e) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
    {
      ask: 'With this base and this uplift, determine the pressure between the dam and the ground at the toe.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'average', value: (v, r) => r.q / 2 },
        { name: 'noUplift', value: (v, r) => v.g * v.H },
        { name: 'fullUplift', value: (v, r) => 9.81 * v.H * (r.s - 1) },
        { name: 'waterOnly', value: (v, r) => 9.81 * v.H },
        { name: 'upliftAdded', value: (v, r) => 9.81 * v.H * (r.s + v.k / 100) },
        { name: 'fourThirds', value: (v, r) => (4 * r.q) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `For 1 m of the dam: W = ½(${v.g})(${v.H})B acts B/3 from the heel, and the push of the water P = ½(9.81)(${v.H})² acts ${v.H}/3 m above the base. For the least base, the resultant passes B/3 from the toe, which is B/3 from the line of W. So W(B/3) = P(${v.H}/3), and B² = 9.81(${v.H})²/${v.g}: B = ${say(r.B0)} m.`,
    `The uplift U = ½(${g(v.k / 100)})(9.81)(${v.H})B also acts B/3 from the heel, so it takes away from the weight. The net weight is as if the concrete weighed ${v.g} − ${g(v.k / 100)}(9.81) = ${g(9.81 * r.e)} kN/m³. B² = 9.81(${v.H})²/${g(9.81 * r.e)}: B = ${say(r.B)} m.`,
    `The net force is N = ½(${g(9.81 * r.e)})(${v.H})(${g(r.B)}) = ${g((9.81 * r.e * v.H * r.B) / 2)} kN/m. With the resultant at the third point the pressure is zero at the heel and 2N/B at the toe: q = ${g(9.81 * r.e)}(${v.H}) = ${say(r.q)} kPa. Drains under the dam lower the uplift and save concrete. Safety against sliding must be checked too.`,
  ],

  refs: ['Hydrostatics: gravity dams, middle third, uplift'],

  // Hand-solved: 30 m, 24 kN/m3, 50%: s = 2.44648; 30/1.56412 = 19.1801; 30/sqrt 1.94648 = 21.5028; 24(30) - 147.15 = 572.85.
  reference_instance: { vars: { H: 30, g: 24, k: 50 }, answers: ['19.2', '21.5', '573'] },

  status: 'verified',
  bank_version: null,
};
