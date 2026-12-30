// HGE-STRESS-LONGDIKE-001 — long dike with sloping sides on clay: pressure of the fill, stress in the clay, effective stress at last.
// Situation. Original scenario and wording (ROADMAP §3).
import { dikeStress } from '../../../js/models/dikeStress.js';
import { figLongDike } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-LONGDIKE-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Long dike with sloping sides on clay: pressure of the fill, stress in the clay, effective stress at last',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    c: { min: 4, max: 10, step: 0.5, unit: 'm' },
    s: { min: 1.5, max: 3, step: 0.5, unit: '' },
    h: { min: 2.5, max: 7, step: 0.5, unit: 'm' },
    g: { min: 18, max: 20, step: 0.5, unit: 'kN/m³' },
    z: { min: 3, max: 10, step: 0.5, unit: 'm' },
    k: { min: 16, max: 18.5, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the stress has spread by a clear part', test: (v) => { let r; try { r = dikeStress(v); } catch { return false; } return r.i <= 0.93 * r.q && r.i >= 0.6 * r.q; } },
  ],

  stem: 'A long flood dike is {h} m high. Its crest is {c} m wide, and both sides slope 1 vertical to {s} horizontal. The fill weighs {g} kN/m³. Point P is in the clay, {z} m below the ground under the middle of the crest. The clay weighs {k} kN/m³ and the water table is at the ground. The unit weight of water is 9.81 kN/m³. Half of the dike gives at P the vertical stress (q/π)[((a + b)/b)α − (a/b)β], where a is half the crest, b is the width of one slope, tan α = (a + b)/z and tan β = a/z, with angles in radians.',

  figure: figLongDike,
  model: dikeStress,
  live: null,

  items: [
    {
      ask: 'Determine the pressure q of the dike on the ground under the crest.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'buoyant', value: (v, r) => (v.g - 9.81) * v.h },
        { name: 'clayWeight', value: (v, r) => v.k * v.h },
        { name: 'waterAdded', value: (v, r) => (v.g + 9.81) * v.h },
        { name: 'meanOfTrapezoid', value: (v, r) => (r.q * (r.a + r.b / 2)) / (r.a + r.b) },
        { name: 'water', value: (v, r) => 9.81 * v.h },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'Determine the vertical stress that the whole dike adds at P.',
      pick: 'i', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'halfTheDike', value: (v, r) => r.i / 2 },
        { name: 'stripOfFullBase', value: (v, r) => ((2 * r.q) / Math.PI) * (r.A + Math.sin(r.A) * Math.cos(r.A)) },
        { name: 'stripOfCrest', value: (v, r) => ((2 * r.q) / Math.PI) * (r.B + Math.sin(r.B) * Math.cos(r.B)) },
        { name: 'twoToOne', value: (v, r) => (r.q * (2 * r.a + r.b)) / (2 * r.a + 2 * r.b + v.z) },
        { name: 'noSecondTerm', value: (v, r) => ((2 * r.q) / Math.PI) * r.A },
        { name: 'added', value: (v, r) => ((2 * r.q) / Math.PI) * (((r.a + r.b) / r.b) * r.A + (r.a / r.b) * r.B) / 2 },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.i },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.i) >= 0.03 * r.i,
    },
    {
      ask: 'Determine the effective vertical stress at P long after the dike is built.',
      pick: 'v', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'totalStress', value: (v, r) => v.k * v.z + r.i },
        { name: 'rightAfter', value: (v, r) => r.o },
        { name: 'noSpread', value: (v, r) => r.o + r.q },
        { name: 'halfTheDike', value: (v, r) => r.o + r.i / 2 },
        { name: 'waterTwice', value: (v, r) => Math.abs(r.i + (v.k - 2 * 9.81) * v.z) },
        { name: 'waterForClay', value: (v, r) => 9.81 * v.z + r.i },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
  ],

  solution: (v, r) => [
    `q = ${v.g}(${v.h}) = ${say(r.q)} kPa.`,
    `a = ${g(r.a)} m and b = ${v.s}(${v.h}) = ${g(r.b)} m. α = arctan(${g(r.a + r.b)}/${v.z}) = ${g(r.A)} rad and β = arctan(${g(r.a)}/${v.z}) = ${g(r.B)} rad. Both halves: 2(${g(r.q)}/π)[${g((r.a + r.b) / r.b)}(${g(r.A)}) − ${g(r.a / r.b)}(${g(r.B)})] = ${say(r.i)} kPa. This is ${g((100 * r.i) / r.q)}% of q.`,
    `Before the dike: (${v.k} − 9.81)(${v.z}) = ${g(r.o)} kPa. In time the extra pressure of the water in the clay drains away, and the grains carry all of the new load: ${g(r.o)} + ${g(r.i)} = ${say(r.v)} kPa. Right after a fast fill the clay still has its old strength, so a high dike is built in stages.`,
  ],

  refs: ['Stresses in soil: stress below long embankments'],

  // Hand-solved: 6 m, 2, 4 m, 19, 5 m, 17.81: 76; 66.313; 106.31.
  reference_instance: { vars: { c: 6, s: 2, h: 4, g: 19, z: 5, k: 17.81 }, answers: ['76.0', '66.3', '106'] },

  status: 'verified',
  bank_version: null,
};
