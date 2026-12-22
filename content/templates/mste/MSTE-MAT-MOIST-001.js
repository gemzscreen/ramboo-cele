// MSTE-MAT-MOIST-001 — batch water corrected for aggregate moisture.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { batchWater } from '../../../js/models/batchWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-MAT-MOIST-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.aggregates',
  archetype: 'Mixing water corrected for the moisture and absorption of sand and gravel',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 160, max: 200, step: 10, unit: 'kg' },
    S: { min: 650, max: 850, step: 50, unit: 'kg' },
    G: { min: 950, max: 1100, step: 50, unit: 'kg' },
    ms: { min: 4, max: 7, step: 1, unit: '%' },
    as: { min: 1, max: 2, step: 0.5, unit: '%' },
    mg: { min: 0.2, max: 0.6, step: 0.2, unit: '%' },
    ag: { min: 1, max: 1.6, step: 0.2, unit: '%' },
  },
  constraints: [],

  stem: 'A concrete batch is designed for {W} kg of mixing water, not counting water held inside the aggregate particles. The batch contains {S} kg of sand and '
    + '{G} kg of gravel, both weighed oven-dry. In the stockpile the sand has a total moisture content of {ms}% and an absorption of {as}%, '
    + 'while the gravel has a total moisture content of {mg}% and an absorption of {ag}%. All percentages are of the oven-dry mass.',

  figure: null,
  model: batchWater,
  live: null,

  items: [
    {
      ask: 'Determine the mass of water that should be added at the mixer.',
      pick: 'add', unit: 'kg', sig: 3,
      distractors: [
        { name: 'ignoredAbsorption', value: (v) => v.W - (v.S * v.ms + v.G * v.mg) / 100 },
        { name: 'wrongSignForDryGravel', value: (v, r) => v.W - r.freeSand + r.freeGravel },
        { name: 'addedTheWaterInTheSand', value: (v, r) => v.W + r.freeSand - r.freeGravel },
        { name: 'ignoredTheGravel', value: (v, r) => v.W - r.freeSand },
        { name: 'madeNoCorrection', value: (v) => v.W },
      ],
    },
  ],

  solution: (v, r) => [
    'An aggregate wetter than saturated surface-dry gives water to the mix; one drier than that takes water from it. The free moisture is the total moisture less the absorption.',
    `Sand: ${v.S}(${v.ms} − ${v.as})/100 = ${g(r.freeSand)} kg given to the mix.`,
    `Gravel: ${v.G}(${v.mg} − ${v.ag})/100 = ${g(r.freeGravel).replace('-', '−')} kg. The minus sign means the gravel absorbs this much.`,
    `Water to add = ${v.W} − ${g(r.freeSand)} + ${g(-r.freeGravel)} = ${f(r.add)} kg.`,
  ],

  refs: ['Concrete batching: free moisture = total moisture − absorption'],

  // Hand-solved: sand 800(0.035) = 28; gravel 1000(-0.006) = -6; 180 - 28 + 6 = 158.
  reference_instance: { vars: { W: 180, S: 800, G: 1000, ms: 5, as: 1.5, mg: 0.4, ag: 1 }, answers: ['158'] },

  status: 'verified',
  bank_version: null,
};
