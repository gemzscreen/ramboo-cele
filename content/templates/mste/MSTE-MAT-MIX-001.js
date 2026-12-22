// MSTE-MAT-MIX-001 — fine aggregate by the absolute volume method.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { mixAbsoluteVolume } from '../../../js/models/mixAbsoluteVolume.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => mixAbsoluteVolume({ ...v, sgC: 3.15, sgG: 2.65, sgF: 2.65 });

export default {
  id: 'MSTE-MAT-MIX-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Concrete mix by absolute volume: mass of fine aggregate per cubic metre',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 320, max: 420, step: 10, unit: 'kg' },
    wc: { min: 0.45, max: 0.6, step: 0.05, unit: '' },
    G: { min: 950, max: 1100, step: 25, unit: 'kg' },
    air: { min: 1, max: 3, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'fine aggregate between 550 and 950 kg', test: (v) => { const F = model(v).F; return F >= 550 && F <= 950; } },
  ],

  stem: 'A trial mix for a box culvert is to yield exactly 1 m³ of concrete. It uses {C} kg of cement, a water–cement ratio of {wc} by mass and '
    + '{G} kg of saturated surface-dry gravel, and it is expected to entrap {air}% air by volume. The specific gravities are 3.15 for the cement '
    + 'and 2.65 for both the gravel and the sand. Take the density of water as 1000 kg/m³.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the mass of saturated surface-dry sand needed.',
      pick: 'F', unit: 'kg', sig: 3,
      distractors: [
        { name: 'forgotTheAir', value: (v, r) => (r.vF + r.vA) * 2650 },
        { name: 'usedDensityOfConcreteInstead', value: (v, r) => 2400 - v.C - r.water - v.G },
        { name: 'usedSpecificGravityOfCement', value: (v, r) => r.vF * 3150 },
        { name: 'forgotTheWater', value: (v, r) => (r.vF + r.vW) * 2650 },
        { name: 'countedAirTwice', value: (v, r) => (r.vF - r.vA) * 2650 },
      ],
    },
  ],

  solution: (v, r) => [
    `Water: ${v.wc}(${v.C}) = ${g(r.water)} kg.`,
    `Solid volumes in 1 m³: cement ${v.C}/3150 = ${g(r.vC)} m³; water ${g(r.water)}/1000 = ${g(r.vW)} m³; gravel ${v.G}/2650 = ${g(r.vG)} m³; air ${v.air}/100 = ${g(r.vA)} m³.`,
    `The sand fills what is left: 1 − ${g(r.vC)} − ${g(r.vW)} − ${g(r.vG)} − ${g(r.vA)} = ${g(r.vF)} m³.`,
    `Mass of sand = ${g(r.vF)}(2650) = ${f(r.F)} kg.`,
  ],

  refs: ['Concrete mix design: absolute volume method, V = mass/(1000 × specific gravity)'],

  // Hand-solved: water 175; volumes 0.111111 + 0.175 + 0.377358 + 0.02 = 0.683469; sand 0.316531(2650) = 838.81.
  reference_instance: { vars: { C: 350, wc: 0.5, G: 1000, air: 2 }, answers: ['839'] },

  status: 'verified',
  bank_version: null,
};
