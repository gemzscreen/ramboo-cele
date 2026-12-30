// PSAD-STEEL-LUG-001 — lifting plate on one pin: rupture beside the hole, shearing out of the end, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { pinLug } from '../../../js/models/pinLug.js';
import { figPinLug } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-LUG-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.tension-members',
  archetype: 'Lifting plate on one pin: rupture beside the hole, shearing out of the end, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 120, max: 300, step: 10, unit: 'mm' },
    t: { min: 12, max: 32, step: 2, unit: 'mm' },
    d: { min: 40, max: 90, step: 5, unit: 'mm' },
    k: { min: 1, max: 2, step: 1, unit: 'mm' },
    a: { min: 50, max: 140, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the plate is wide enough for the code', test: (v) => v.w >= 2 * Math.min(2 * v.t + 16, (v.w - v.d - v.k) / 2) + v.d },
    { rule: 'the end is long enough for the code', test: (v) => v.a >= 1.33 * Math.min(2 * v.t + 16, (v.w - v.d - v.k) / 2) && v.a <= 2.4 * Math.min(2 * v.t + 16, (v.w - v.d - v.k) / 2) },
    { rule: 'the effective width is at least 25 mm', test: (v) => (v.w - v.d - v.k) / 2 >= 25 },
    { rule: 'the three limits differ', test: (v) => { let r; try { r = pinLug(v); } catch { return false; } return [[r.T, r.V], [r.T, r.B], [r.V, r.B]].every(([x, y]) => Math.abs(x / y - 1) >= 0.04); } },
  ],

  stem: 'A steel plate {w} mm wide and t = {t} mm thick hangs from a single strong pin with a diameter d = {d} mm. The hole is {k} mm larger than the pin and is centered in the width of the plate. From the edge of the hole to the end of the plate the distance is a = {a} mm. The plate does not turn on the pin under full load. The steel has F<sub>y</sub> = 248 MPa and F<sub>u</sub> = 400 MPa. For strength design use φ = 0.75. In tension the width that counts on each side of the hole is b<sub>e</sub> = 2t + 16 mm, but not more than the width that is there. The end can shear out on two planes, each a + d/2 long. The nominal bearing strength of the pin area is 1.8F<sub>y</sub>dt. Yielding of the whole width does not rule.',

  figure: figPinLug,
  model: pinLug,
  live: null,

  items: [
    {
      ask: 'Determine the design strength in tensile rupture beside the hole.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeNetWidth', value: (v, r) => (0.75 * 400 * v.t * (v.w - v.d - v.k)) / 1000 },
        { name: 'usedOneSide', value: (v, r) => r.T / 2 },
        { name: 'leftOutFactor', value: (v, r) => r.T / 0.75 },
        { name: 'usedYieldingInstead', value: (v, r) => (0.9 * 248 * 2 * v.t * r.be) / 1000 },
        { name: 'usedFormulaWidth', value: (v, r) => (0.75 * 400 * 2 * v.t * (2 * v.t + 16)) / 1000 },
        { name: 'leftOutSixteen', value: (v, r) => (0.75 * 400 * 2 * v.t * Math.min(2 * v.t, r.be)) / 1000 },
      ],
    },
    {
      ask: 'Determine the design strength against shearing out of the end.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalfOfPin', value: (v, r) => (0.75 * 0.6 * 400 * 2 * v.t * v.a) / 1000 },
        { name: 'usedOnePlane', value: (v, r) => r.V / 2 },
        { name: 'leftOutShearFactor', value: (v, r) => r.V / 0.6 },
        { name: 'addedWholePin', value: (v, r) => (0.75 * 0.6 * 400 * 2 * v.t * (v.a + v.d)) / 1000 },
        { name: 'leftOutFactor', value: (v, r) => r.V / 0.75 },
        { name: 'usedYieldStress', value: (v, r) => (r.V * 248) / 400 },
      ],
    },
    {
      ask: 'What factored load may hang from the plate, with bearing checked too?',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveTension', value: (v, r) => r.T },
        { name: 'gaveShear', value: (v, r) => r.V },
        { name: 'gaveBearing', value: (v, r) => r.B },
        { name: 'leftOutFactor', value: (v, r) => r.R / 0.75 },
        { name: 'usedUltimateInBearing', value: (v, r) => (0.75 * 1.8 * 400 * v.d * v.t) / 1000 },
        { name: 'leftOutBearingFactor', value: (v, r) => r.B / 1.8 },
      ],
    },
  ],

  solution: (v, r) => [
    `Width that counts: 2(${v.t}) + 16 = ${2 * v.t + 16} mm, and (${v.w} − ${v.d + v.k})/2 = ${g((v.w - v.d - v.k) / 2)} mm is there. Use ${g(r.be)} mm.`,
    `Tension: 0.75(400)(2)(${v.t})(${g(r.be)})/1000 = ${say(r.T)} kN.`,
    `Shear: 0.75(0.6)(400)(2)(${v.t})(${v.a} + ${v.d / 2})/1000 = ${say(r.V)} kN.`,
    `Bearing: 0.75(1.8)(248)(${v.d})(${v.t})/1000 = ${g(r.B)} kN. Yielding of the whole width: ${g(r.Y)} kN.`,
    `The smallest rules: ${say(r.R)} kN.`,
  ],

  refs: ['NSCP 2015 Section 504.5: pin-connected members; Section 510.7: bearing strength'],

  // Hand-solved: b<sub>e</sub> = 54: 300(2)(20)(54)/1000 = 648; 180(2)(20)(105)/1000 = 756; 334.8(50)(20)/1000 = 335.
  reference_instance: { vars: { w: 160, t: 20, d: 50, k: 2, a: 80 }, answers: ['648', '756', '335'] },

  status: 'verified',
  bank_version: null,
};
