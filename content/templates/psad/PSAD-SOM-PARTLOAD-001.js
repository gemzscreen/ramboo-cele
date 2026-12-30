// PSAD-SOM-PARTLOAD-001 — cantilever loaded only near the wall: slope at the end of the load, deflection there and at the free end.
// Situation. Original scenario and wording (ROADMAP §3).
import { partLoadArm } from '../../../js/models/partLoadArm.js';
import { figPartLoad } from '../../../js/figures/postsAndLintels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-PARTLOAD-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'Cantilever loaded only near the wall: slope at the end of the load, deflection there and at the free end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 2.4, max: 5, step: 0.2, unit: 'm' },
    a: { min: 1.2, max: 3, step: 0.2, unit: 'm' },
    w: { min: 8, max: 30, step: 1, unit: 'kN/m' },
    I: { min: 30, max: 200, step: 5, unit: '×10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'a good part of the beam is free', test: (v) => v.L - v.a >= 0.6 && v.L <= 2.6 * v.a },
    { rule: 'the free end sinks 2 to 25 mm', test: (v) => { let r; try { r = partLoadArm(v); } catch { return false; } return r.dL >= 2 && r.dL <= 25; } },
  ],

  stem: 'A steel cantilever is {L} m long. A uniform load of {w} kN/m stands only on the {a} m next to the wall. The beam has I = {I} × 10⁶ mm⁴ and E = 200 GPa. Its own weight is left out.',

  figure: figPartLoad,
  model: partLoadArm,
  live: null,

  items: [
    {
      ask: 'Determine the slope of the beam where the load ends, in thousandths of a radian.',
      pick: 'q', unit: 'mrad', sig: 3,
      distractors: [
        { name: 'wholeLength', value: (v, r) => (1000 * v.w * v.L ** 3) / (6 * r.EI) },
        { name: 'usedTwo', value: (v, r) => 3 * r.q },
        { name: 'usedEight', value: (v, r) => (6 * r.q) / 8 },
        { name: 'likeSimpleBeam', value: (v, r) => r.q / 4 },
        { name: 'doubled', value: (v, r) => 2 * r.q },
        { name: 'middleOfLoad', value: (v, r) => r.q / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the deflection where the load ends.',
      pick: 'da', unit: 'mm', sig: 3,
      distractors: [
        { name: 'slopeTimesLength', value: (v, r) => r.q * v.a },
        { name: 'pointLoadAtEnd', value: (v, r) => (8 * r.da) / 3 },
        { name: 'usedSix', value: (v, r) => (8 * r.da) / 6 },
        { name: 'freeEnd', value: (v, r) => r.dL },
        { name: 'wholeLength', value: (v, r) => (1000 * v.w * v.L ** 4) / (8 * r.EI) },
        { name: 'halfOnly', value: (v, r) => r.da / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.da) >= 0.03 * r.da,
    },
    {
      ask: 'Determine the deflection at the free end.',
      pick: 'dL', unit: 'mm', sig: 3,
      distractors: [
        { name: 'sameAsLoadEnd', value: (v, r) => r.da },
        { name: 'wholeLength', value: (v, r) => (1000 * v.w * v.L ** 4) / (8 * r.EI) },
        { name: 'straightFromWall', value: (v, r) => (r.da * v.L) / v.a },
        { name: 'slopeOnly', value: (v, r) => r.q * (v.L - v.a) },
        { name: 'slopeWholeLength', value: (v, r) => r.da + r.q * v.L },
        { name: 'subtracted', value: (v, r) => Math.abs(r.da - r.q * (v.L - v.a)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dL) >= 0.03 * r.dL,
    },
  ],

  solution: (v, r) => [
    `EI = 200(${v.I}) = ${g(r.EI)} kN·m². The part next to the wall bends like a cantilever ${v.a} m long: θ = wa³/(6EI) = ${v.w}(${v.a})³/[6(${g(r.EI)})] = ${g(r.q / 1000)} rad, or ${say(r.q)} thousandths of a radian.`,
    `δ = wa⁴/(8EI) = ${v.w}(${v.a})⁴/[8(${g(r.EI)})] = ${g(r.da / 1000)} m = ${say(r.da)} mm.`,
    `Beyond the load there is no moment, so the beam stays straight and keeps its slope: ${g(r.da)} + ${g(r.q)}(${g(v.L - v.a)}) = ${say(r.dL)} mm.`,
  ],

  refs: ['Strength of materials: deflection of beams, moment areas'],

  // Hand-solved: 2; 3; 5.
  reference_instance: { vars: { L: 3, a: 2, w: 12, I: 40 }, answers: ['2.00', '3.00', '5.00'] },

  status: 'verified',
  bank_version: null,
};
