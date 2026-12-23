// HGE-COMP-ENERGY-001 — energy of compaction: hammer blows in a mold, blows for a larger mold, heavier hammer.
// Situation. Original scenario and wording (ROADMAP §3).
import { blowEnergy } from '../../../js/models/blowEnergy.js';
import { figBlowEnergy } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-ENERGY-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.proctor',
  archetype: 'Energy of compaction: hammer blows in a mold, blows for a larger mold, heavier hammer',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    m: { min: 2.4, max: 2.8, step: 0.1, unit: 'kg' },
    H: { min: 290, max: 330, step: 5, unit: 'mm' },
    n: { min: 3, max: 4, step: 1, unit: 'layers' },
    N: { min: 20, max: 35, step: 1, unit: 'blows' },
    V: { min: 940, max: 1060, step: 10, unit: 'cm³' },
    V2: { min: 1600, max: 2400, step: 25, unit: 'cm³' },
    m2: { min: 4, max: 5, step: 0.1, unit: 'kg' },
    H2: { min: 430, max: 480, step: 10, unit: 'mm' },
    n2: { min: 5, max: 5, step: 1, unit: 'layers' },
  },
  constraints: [
    { rule: 'the blows for the larger mold are not close to a whole number', test: (v) => ((v.N * v.V2) / v.V) % 1 >= 0.1 && ((v.N * v.V2) / v.V) % 1 <= 0.9 },
  ],

  stem: 'A laboratory made its own compaction equipment. The hammer has a mass of {m} kg and falls {H} mm. Soil goes into a mold of {V:comma} cm³ in {n} layers, and each layer gets {N} blows. Take g = 9.81 m/s².',

  figure: figBlowEnergy,
  model: blowEnergy,
  live: null,

  items: [
    {
      ask: 'Determine the energy of compaction for each cubic meter of soil.',
      pick: 'E', unit: 'kJ/m³', sig: 3,
      distractors: [
        { name: 'countedOneLayer', value: (v, r) => r.E / v.n },
        { name: 'leftOutGravity', value: (v, r) => r.E / 9.81 },
        { name: 'addedOneLayer', value: (v, r) => (r.E * (v.n + 1)) / v.n },
        { name: 'usedLargerMold', value: (v, r) => (r.E * v.V) / v.V2 },
        { name: 'usedOtherHammer', value: (v, r) => (r.E * v.m2) / v.m },
        { name: 'leftOutOneLayer', value: (v, r) => (r.E * (v.n - 1)) / v.n },
        { name: 'usedOtherDrop', value: (v, r) => (r.E * v.H2) / v.H },
      ],
    },
    {
      ask: 'The same hammer, drop and number of layers are used with a mold of {V2} cm³. What is the least whole number of blows on each layer that gives at least the same energy for each cubic meter?',
      pick: 'blows', unit: 'blows', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => Math.floor(r.N2) },
        { name: 'keptBlows', value: (v, r) => v.N },
        { name: 'invertedRatio', value: (v, r) => Math.ceil((v.N * v.V) / v.V2) },
        { name: 'usedSquareRootOfRatio', value: (v, r) => Math.ceil(v.N * Math.sqrt(v.V2 / v.V)) },
        { name: 'gaveTotalBlows', value: (v, r) => Math.ceil(v.n * r.N2) },
        { name: 'addedVolumes', value: (v, r) => Math.ceil((v.N * (v.V2 + v.V)) / v.V) },
        { name: 'usedCubeRootOfRatio', value: (v, r) => Math.ceil(v.N * Math.cbrt(v.V2 / v.V)) },
      ],
    },
    {
      ask: 'In the first mold a hammer of {m2} kg is then dropped {H2} mm on {n2} layers, with the same number of blows on each layer. The new energy of compaction is how many times the first?',
      pick: 'ratio', unit: 'times', sig: 3,
      distractors: [
        { name: 'leftOutLayers', value: (v, r) => (v.m2 * v.H2) / (v.m * v.H) },
        { name: 'leftOutDrop', value: (v, r) => (v.m2 * v.n2) / (v.m * v.n) },
        { name: 'leftOutMass', value: (v, r) => (v.H2 * v.n2) / (v.H * v.n) },
        { name: 'usedMassOnly', value: (v, r) => v.m2 / v.m },
        { name: 'squaredDrop', value: (v, r) => (r.ratio * v.H2) / v.H },
        { name: 'usedMeanOfRatios', value: (v, r) => (v.m2 / v.m + v.H2 / v.H + v.n2 / v.n) / 3 },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `One blow: ${v.m}(9.81)(${v.H / 1000}) = ${g(v.m * 9.81 * v.H / 1000)} J. There are ${v.n}(${v.N}) = ${v.n * v.N} blows.`,
    `Energy: ${v.n * v.N}(${g(v.m * 9.81 * v.H / 1000)})/(${v.V} × 10⁻⁶) = ${g(1000 * r.E)} J/m³, or ${say(r.E)} kJ/m³.`,
    `Larger mold: the blows grow with the volume, ${v.N}(${v.V2})/${v.V} = ${g(r.N2)}, so ${r.blows} blows on each layer.`,
    `Heavier hammer: ${v.m2}(${v.H2})(${v.n2})/[${v.m}(${v.H})(${v.n})] = ${say(r.ratio)} times the energy. More energy gives a higher maximum dry density at a lower water content.`,
  ],

  refs: ['Soil mechanics: compaction energy of the Proctor tests'],

  // Hand-solved: 75(2.5)(9.81)(0.3)/(940 × 10⁻⁶) = 587 kJ/m³; 25(2100)/940 = 55.9, so 56; 4.5(450)(5)/[2.5(300)(3)] = 4.50.
  reference_instance: { vars: { m: 2.5, H: 300, n: 3, N: 25, V: 940, V2: 2100, m2: 4.5, H2: 450, n2: 5 }, answers: ['587', '56', '4.50'] },

  status: 'verified',
  bank_version: null,
};
