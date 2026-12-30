// PSAD-FTG-UPLIFT-001 — footing of a tower leg that is pulled up: weight of the concrete, safety, depth for a wanted safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { upliftFooting } from '../../../js/models/upliftFooting.js';
import { figUpliftFooting } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-UPLIFT-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Footing of a tower leg that is pulled up: weight of the concrete, safety, depth for a wanted safety',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 80, max: 260, step: 10, unit: 'kN' },
    b: { min: 1.6, max: 3, step: 0.2, unit: 'm' },
    t: { min: 0.3, max: 0.5, step: 0.1, unit: 'm' },
    c: { min: 0.3, max: 0.5, step: 0.1, unit: 'm' },
    D: { min: 1.6, max: 3, step: 0.2, unit: 'm' },
    g: { min: 16, max: 18.5, step: 0.5, unit: 'kN/m³' },
    F0: { min: 2, max: 2, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the safety is 1.1 to 1.75 and the new depth is reasonable', test: (v) => { let r; try { r = upliftFooting(v); } catch { return false; } return r.F >= 1.1 && r.F <= 1.75 && r.D2 <= 4.5; } },
  ],

  stem: 'In a typhoon the leg of a transmission tower pulls its footing up with {T} kN. The square footing is {b} m by {b} m and {t} m thick, and its bottom lies {D} m below the ground. A square pedestal, {c} m by {c} m, reaches from the footing to the ground surface. The soil weighs {g} kN/m³ and the concrete 24 kN/m³. Count only the concrete and the soil straight above the footing, and no friction in the soil. Take the factor of safety as the weight of the concrete and this soil divided by the pull.',

  figure: figUpliftFooting,
  model: upliftFooting,
  live: null,

  items: [
    {
      ask: 'Determine the weight of the concrete.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPedestal', value: (v, r) => 24 * v.b * v.b * v.t },
        { name: 'pedestalFullDepth', value: (v, r) => 24 * (v.b * v.b * v.t + v.c * v.c * v.D) },
        { name: 'usedSoilWeight', value: (v, r) => (v.g * r.C) / 24 },
        { name: 'wholeBlock', value: (v, r) => 24 * v.b * v.b * v.D },
        { name: 'underWater', value: (v, r) => ((24 - 9.81) * r.C) / 24 },
        { name: 'pedestalFourTimes', value: (v, r) => 24 * (v.b * v.b * v.t + 4 * v.c * v.c * (v.D - v.t)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.02 * r.C,
    },
    {
      ask: 'Determine the factor of safety against being pulled out.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutSoil', value: (v, r) => r.C / v.T },
        { name: 'leftOutConcrete', value: (v, r) => r.S / v.T },
        { name: 'soilOverWholeDepth', value: (v, r) => (r.C + v.g * (v.b * v.b - v.c * v.c) * v.D) / v.T },
        { name: 'inverted', value: (v, r) => 1 / r.F },
        { name: 'pullTakenFromSoil', value: (v, r) => r.S / (v.T - r.C) },
        { name: 'allConcrete', value: (v, r) => (24 * v.b * v.b * v.D) / v.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'How deep must the bottom of the same footing lie for a factor of safety of {F0}?',
      pick: 'D2', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutThickness', value: (v, r) => r.D2 - v.t },
        { name: 'proportional', value: (v, r) => (v.D * v.F0) / r.F },
        { name: 'leftOutConcrete', value: (v, r) => v.t + (v.F0 * v.T) / (v.g * (v.b * v.b - v.c * v.c)) },
        { name: 'soilOnly', value: (v, r) => v.t + (v.F0 * v.T - 24 * v.b * v.b * v.t) / (v.g * v.b * v.b) - 0.5 * v.t },
        { name: 'usedConeOfSoil', value: (v, r) => r.D2 / 1.5 },
        { name: 'addedThickness', value: (v, r) => r.D2 + v.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D2) >= 0.03 * r.D2,
    },
  ],

  solution: (v, r) => [
    `Footing ${v.b}²(${v.t}) = ${g(v.b * v.b * v.t)} m³, pedestal ${v.c}²(${g(v.D - v.t)}) = ${g(v.c * v.c * (v.D - v.t))} m³. Weight: 24(${g(v.b * v.b * v.t + v.c * v.c * (v.D - v.t))}) = ${say(r.C)} kN.`,
    `Soil on the footing: ${v.g}(${v.b}² − ${v.c}²)(${g(v.D - v.t)}) = ${g(r.S)} kN. Safety: (${g(r.C)} + ${g(r.S)})/${v.T} = ${say(r.F)}.`,
    `Each metre above the footing weighs 24(${v.c}²) + ${v.g}(${v.b}² − ${v.c}²) = ${g(24 * v.c * v.c + v.g * (v.b * v.b - v.c * v.c))} kN. Needed: ${v.F0}(${v.T}) − ${g(24 * v.b * v.b * v.t)} for the footing slab = ${g(v.F0 * v.T - 24 * v.b * v.b * v.t)} kN, or ${g(r.D2 - v.t)} m. Depth: ${g(r.D2 - v.t)} + ${v.t} = ${say(r.D2)} m.`,
  ],

  refs: ['Foundation design: footings in uplift'],

  // Hand-solved: 44.5; 1.49; 2.74.
  reference_instance: { vars: { T: 100, b: 2, t: 0.4, c: 0.4, D: 2, g: 17, F0: 2 }, answers: ['44.5', '1.49', '2.74'] },

  status: 'verified',
  bank_version: null,
};
