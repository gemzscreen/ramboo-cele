// HGE-BEAR-TOWERPULL-001 — footing of a tower leg that is pulled up: weight, friction on the sides, allowable pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { towerPull } from '../../../js/models/towerPull.js';
import { figPulledFooting } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-TOWERPULL-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.shallow-foundations',
  archetype: 'Footing of a tower leg that is pulled up: weight, friction on the sides, allowable pull',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 1.5, max: 3, step: 0.1, unit: 'm' },
    Hs: { min: 1.2, max: 2.8, step: 0.1, unit: 'm' },
    t: { min: 0.3, max: 0.6, step: 0.05, unit: 'm' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 28, max: 36, step: 1, unit: '°' },
    F: { min: 2, max: 2, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'a shallow footing', test: (v) => v.Hs <= 1.5 * v.B },
  ],

  stem: 'In a strong wind, one leg of a power line tower pulls up on its square footing. The footing is {B} m wide and {t} m thick, and {Hs} m of compacted sand lies on it. The sand weighs {g} kN/m³ and has a friction angle of {q}°. Concrete weighs 24 kN/m³. Assume that the sand directly above the footing is lifted with it, and that friction acts on the four vertical sides of this block of sand. For the pressure on these sides use K = 1 − sin φ. Neglect the pier in the sand and friction on the sides of the footing.',

  figure: figPulledFooting,
  model: towerPull,
  live: null,

  items: [
    {
      ask: 'Determine the weight of the footing with the sand above it.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'soilOnly', value: (v, r) => v.B ** 2 * v.g * v.Hs },
        { name: 'footingOnly', value: (v, r) => v.B ** 2 * 24 * v.t },
        { name: 'allSoil', value: (v, r) => v.B ** 2 * v.g * (v.Hs + v.t) },
        { name: 'allConcrete', value: (v, r) => v.B ** 2 * 24 * (v.Hs + v.t) },
        { name: 'oneSide', value: (v, r) => v.B * (24 * v.t + v.g * v.Hs) },
        { name: 'halfOnly', value: (v, r) => r.W / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'Determine the largest friction on the four sides of the block of sand.',
      pick: 'S', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullPressure', value: (v, r) => 2 * r.S },
        { name: 'leftOutK', value: (v, r) => r.S / r.K },
        { name: 'leftOutTan', value: (v, r) => r.S / Math.tan((v.q * Math.PI) / 180) },
        { name: 'oneSide', value: (v, r) => r.S / 4 },
        { name: 'twoSides', value: (v, r) => r.S / 2 },
        { name: 'active', value: (v, r) => (r.S * Math.tan(((45 - v.q / 2) * Math.PI) / 180) ** 2) / r.K },
        { name: 'withFooting', value: (v, r) => r.S * ((v.Hs + v.t) / v.Hs) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'What pull may the leg put on the footing with a safety factor of {F} on the total resistance?',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => 2 * r.Pa },
        { name: 'weightOnly', value: (v, r) => r.W / 2 },
        { name: 'onFriction', value: (v, r) => r.W + r.S / 2 },
        { name: 'onWeight', value: (v, r) => r.W / 2 + r.S },
        { name: 'frictionOnly', value: (v, r) => r.S / 2 },
        { name: 'subtracted', value: (v, r) => Math.abs(r.W - r.S) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pa) >= 0.03 * r.Pa,
    },
  ],

  solution: (v, r) => [
    `Footing: 24(${v.t}) = ${g(24 * v.t)} kPa. Sand: ${v.g}(${v.Hs}) = ${g(v.g * v.Hs)} kPa. W = ${v.B}²(${g(24 * v.t)} + ${g(v.g * v.Hs)}) = ${say(r.W)} kN.`,
    `K = 1 − sin ${v.q}° = ${g(r.K)}. The side pressure grows from zero at the ground to ${g(r.K)}(${g(v.g * v.Hs)}) = ${g(r.K * v.g * v.Hs)} kPa at the footing, with a mean of ${g((r.K * v.g * v.Hs) / 2)} kPa. The four sides have an area of 4(${v.B})(${v.Hs}) = ${g(4 * v.B * v.Hs)} m². S = ${g((r.K * v.g * v.Hs) / 2)}(${g(4 * v.B * v.Hs)}) tan ${v.q}° = ${say(r.S)} kN.`,
    `Allowable pull: (${g(r.W)} + ${g(r.S)})/${v.F} = ${say(r.Pa)} kN. Water above the footing would make the sand lighter and the footing much weaker.`,
  ],

  refs: ['Geotechnical engineering: uplift of shallow foundations'],

  // Hand-solved: 2.5^2(12 + 36) = 300; 2(2.5)(0.5)(18)(4)(0.57735) = 103.92; 201.96.
  reference_instance: { vars: { B: 2.5, Hs: 2, t: 0.5, g: 18, q: 30, F: 2 }, answers: ['300', '104', '202'] },

  status: 'verified',
  bank_version: null,
};
