// MSTE-MAT-AIR-001 — air content of fresh concrete from its density.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { freshAir } from '../../../js/models/freshAir.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-MAT-AIR-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Air content of fresh concrete by the gravimetric method',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 320, max: 400, step: 20, unit: 'kg' },
    W: { min: 170, max: 200, step: 10, unit: 'kg' },
    S: { min: 680, max: 780, step: 20, unit: 'kg' },
    G: { min: 980, max: 1080, step: 20, unit: 'kg' },
    D: { min: 2260, max: 2400, step: 20, unit: 'kg/m³' },
  },
  constraints: [
    { rule: 'the measured density is below that of concrete without air', test: (v) => v.D < (v.C + v.W + v.S + v.G) / (v.C / 3150 + v.W / 1000 + (v.S + v.G) / 2650) },
    { rule: 'air content between 1.5% and 6%', test: (v) => { const x = freshAir(v).air; return x >= 1.5 && x <= 6; } },
  ],

  stem: 'A trial batch of concrete contains {C} kg of cement, {W} kg of water, {S} kg of sand and {G} kg of gravel, with the aggregates saturated surface-dry. The specific gravities are 3.15 for the cement and 2.65 for both aggregates. The fresh concrete, consolidated in a container, has a density of {D} kg/m³. Use 1000 kg/m³ for water.',

  figure: null,
  model: freshAir,
  live: null,

  items: [
    {
      ask: 'Determine the air content of the fresh concrete.',
      pick: 'air', unit: '%', sig: 3,
      distractors: [
        { name: 'usedOneSpecificGravityForAllSolids', value: (v, r) => 100 * (1 - v.D / (r.M / ((v.C + v.S + v.G) / 2650 + v.W / 1000))) },
        { name: 'swappedTheSpecificGravities', value: (v, r) => 100 * Math.abs(1 - v.D / (r.M / (v.C / 2650 + v.W / 1000 + (v.S + v.G) / 3150))) },
        { name: 'comparedWithOneCubicMetre', value: (v, r) => 100 * Math.abs(1 - r.V) },
        { name: 'comparedWithOrdinaryConcrete', value: (v, r) => 100 * Math.abs(1 - v.D / 2400) },
        { name: 'leftOutTheCement', value: (v, r) => 100 * Math.abs(1 - v.D / ((r.M - v.C) / (r.V - v.C / 3150))) },
        { name: 'countedTheWaterAsVoids', value: (v, r) => 100 * (v.W / 1000 / r.V) },
      ],
    },
  ],

  solution: (v, r) => [
    `Total mass: ${v.C} + ${v.W} + ${v.S} + ${v.G} = ${r.M} kg.`,
    `Volume without air: ${v.C}/3150 + ${v.W}/1000 + (${v.S} + ${v.G})/2650 = ${g(r.V)} m³.`,
    `Density without air: ${r.M}/${g(r.V)} = ${g(r.T)} kg/m³.`,
    `Air content = (${g(r.T)} − ${v.D})/${g(r.T)} × 100 = ${f(r.air)}%.`,
  ],

  refs: ['Gravimetric air content: (T − D)/T × 100, with T the density without air'],

  // Hand-solved: M = 2340; V = 0.11429 + 0.18 + 0.67925 = 0.97354; T = 2403.6; (2403.6 - 2320)/2403.6 = 3.478%.
  reference_instance: { vars: { C: 360, W: 180, S: 740, G: 1060, D: 2320 }, answers: ['3.48'] },

  status: 'verified',
  bank_version: null,
};
