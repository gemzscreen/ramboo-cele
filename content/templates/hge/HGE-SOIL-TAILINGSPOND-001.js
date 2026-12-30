// HGE-SOIL-TAILINGSPOND-001 — mine waste pumped into a pond: volume of the mix, volume of the settled rock, rise in a year.
// Situation. Original scenario and wording (ROADMAP §3).
import { tailingsPond } from '../../../js/models/tailingsPond.js';
import { figTailingsPond } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-TAILINGSPOND-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Mine waste pumped into a pond: volume of the mix, volume of the settled rock, rise in a year',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 500, max: 5000, step: 100, unit: 't/day' },
    C: { min: 25, max: 45, step: 1, unit: '%' },
    G: { min: 2.65, max: 3.1, step: 0.05, unit: '' },
    e: { min: 0.8, max: 1.3, step: 0.05, unit: '' },
    A: { min: 5, max: 50, step: 1, unit: 'hectares' },
  },
  constraints: [
    { rule: 'a rise that a real pond may have', test: (v) => { let r; try { r = tailingsPond(v); } catch { return false; } return r.h >= 0.8 && r.h <= 6; } },
  ],

  stem: 'A mine pumps finely ground rock as a mix with water into a pond. Each day {M} t of dry rock leave the mill, and rock makes up {C}% of the mass of the mix. The specific gravity of the rock is {G}. In the pond the rock settles to a void ratio of {e}, with its pores full of water, and the rest of the water stands on top. The pond has upright sides and an area of {A} hectares (1 hectare = 10 000 m²). The density of water is 1 t/m³.',

  figure: figTailingsPond,
  model: tailingsPond,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the mix that is pumped in a day.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'waterOnly', value: (v, r) => r.W },
        { name: 'rockAsWater', value: (v, r) => v.M + r.W },
        { name: 'byVolume', value: (v, r) => (100 * r.s) / v.C },
        { name: 'shareOfRock', value: (v, r) => r.s + v.M * (1 - v.C / 100) },
        { name: 'settled', value: (v, r) => r.U },
        { name: 'waterFromRock', value: (v, r) => r.s + (v.M * 100) / v.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the volume that the rock of one day takes up after it has settled, pores included.',
      pick: 'U', unit: 'm³', sig: 3,
      distractors: [
        { name: 'solid', value: (v, r) => r.s },
        { name: 'voidsOnly', value: (v, r) => r.s * v.e },
        { name: 'noGravity', value: (v, r) => v.M * (1 + v.e) },
        { name: 'divided', value: (v, r) => r.s / (1 + v.e) },
        { name: 'porosity', value: (v, r) => r.s / v.e },
        { name: 'allMix', value: (v, r) => r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'By how much does the surface of the settled rock rise in 365 days?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'solidOnly', value: (v, r) => (365 * r.s) / (10000 * v.A) },
        { name: 'mix', value: (v, r) => (365 * r.V) / (10000 * v.A) },
        { name: 'water', value: (v, r) => (365 * r.F) / (10000 * v.A) },
        { name: 'noGravity', value: (v, r) => (365 * v.M * (1 + v.e)) / (10000 * v.A) },
        { name: 'workingDays', value: (v, r) => (250 * r.U) / (10000 * v.A) },
        { name: 'voidsOnly', value: (v, r) => (365 * r.s * v.e) / (10000 * v.A) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `Rock: ${v.M}/${v.G} = ${g(r.s)} m³. Water: ${v.M}(100 − ${v.C})/${v.C} = ${g(r.W)} t, or as many m³. Mix: ${say(r.V)} m³.`,
    `V = V<sub>s</sub>(1 + e) = ${g(r.s)}(1 + ${v.e}) = ${say(r.U)} m³.`,
    `365(${g(r.U)})/(${v.A} × 10 000) = ${say(r.h)} m. Each day ${g(r.F)} m³ of water is set free. It must be taken out of the pond, best back to the mill, because high water behind the dam of such a pond has caused many failures.`,
  ],

  refs: ['Soil properties: phase relations, void ratio'],

  // Hand-solved: 2700 t, 30%, 2.7, e = 1, 20 ha: 7300; 2000; 3.65.
  reference_instance: { vars: { M: 2700, C: 30, G: 2.7, e: 1, A: 20 }, answers: ['7300', '2000', '3.65'] },

  status: 'verified',
  bank_version: null,
};
