// HGE-BEAR-CLAY-001 — square footing on clay loaded fast: ultimate pressure, allowable pressure, load.
// Situation. Original scenario and wording (ROADMAP §3).
import { claySquareBase } from '../../../js/models/claySquareBase.js';
import { figClayBase } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-CLAY-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.shallow-foundations',
  archetype: 'Square footing on clay loaded fast: ultimate pressure, allowable pressure, load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 30, max: 90, step: 5, unit: 'kPa' },
    D: { min: 1, max: 2, step: 0.25, unit: 'm' },
    B: { min: 1.4, max: 2.6, step: 0.2, unit: 'm' },
    y: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    n: { min: 2.5, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the allowable pressure is 90 to 300 kPa', test: (v) => { let r; try { r = claySquareBase(v); } catch { return false; } return r.qa >= 90 && r.qa <= 300; } },
  ],

  stem: 'A square footing {B} m on a side has its base {D} m below the ground in saturated clay with an undrained shear strength of {c} kPa and a unit weight of {y} kN/m³. The load comes on quickly, so φ = 0. Use Terzaghi’s equation for general shear, with N<sub>c</sub> = 5.7, N<sub>q</sub> = 1 and N<sub>γ</sub> = 0. The factor of safety of {n} applies to the net bearing capacity, that is, to the pressure above that of the soil beside the base.',

  figure: figClayBase,
  model: claySquareBase,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate bearing capacity of the clay.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedStripFooting', value: (v, r) => 5.7 * v.c + r.q },
        { name: 'leftOutDepth', value: (v, r) => r.net },
        { name: 'usedNcOfFlatBase', value: (v, r) => 1.3 * 5.14 * v.c + r.q },
        { name: 'usedCircle', value: (v, r) => 1.2 * 5.7 * v.c + r.q },
        { name: 'usedFactorTwice', value: (v, r) => 1.69 * 5.7 * v.c + r.q },
        { name: 'halvedStrength', value: (v, r) => (1.3 * 5.7 * v.c) / 2 + r.q },
      ],
    },
    {
      ask: 'Determine the allowable pressure on the clay at the base, with the soil beside the base counted.',
      pick: 'qa', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'dividedAll', value: (v, r) => r.qu / v.n },
        { name: 'gaveNet', value: (v, r) => r.net / v.n },
        { name: 'subtractedDepth', value: (v, r) => r.net / v.n - r.q },
        { name: 'usedStripFooting', value: (v, r) => (5.7 * v.c) / v.n + r.q },
        { name: 'addedDepthTwice', value: (v, r) => r.qa + r.q },
      ],
    },
    {
      ask: 'Determine the total load that the base may bring on the clay.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedNet', value: (v, r) => (r.net / v.n) * v.B ** 2 },
        { name: 'usedUltimate', value: (v, r) => r.qu * v.B ** 2 },
        { name: 'dividedAll', value: (v, r) => (r.qu / v.n) * v.B ** 2 },
        { name: 'usedWidthOnly', value: (v, r) => r.qa * v.B },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure of the soil beside the base: q = ${v.y}(${v.D}) = ${g(r.q)} kPa.`,
    `q<sub>u</sub> = 1.3cN<sub>c</sub> + qN<sub>q</sub> = 1.3(${v.c})(5.7) + ${g(r.q)} = ${say(r.qu)} kPa.`,
    `Net capacity: ${g(r.qu)} − ${g(r.q)} = ${g(r.net)} kPa.`,
    `Allowable: ${g(r.net)}/${v.n} + ${g(r.q)} = ${say(r.qa)} kPa.`,
    `Load: ${g(r.qa)}(${v.B})² = ${say(r.P)} kN, with the footing and the soil on it counted in.`,
  ],

  refs: ['Terzaghi bearing capacity: square footing, q<sub>u</sub> = 1.3cN<sub>c</sub> + qN<sub>q</sub> + 0.4γBN<sub>γ</sub>'],

  // Hand-solved: 370.5 + 27.75 = 398.25; 123.5 + 27.75 = 151.25; × 4 = 605.
  reference_instance: { vars: { c: 50, D: 1.5, B: 2, y: 18.5, n: 3 }, answers: ['398', '151', '605'] },

  status: 'verified',
  bank_version: null,
};
