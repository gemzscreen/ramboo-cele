// HGE-BUOY-HYDROM-001 — hydrometer: volume below the surface, specific gravity of a liquid, depth in a lighter one.
// Situation. Original scenario and wording (ROADMAP §3).
import { hydrometerStem } from '../../../js/models/hydrometerStem.js';
import { figHydrometer } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-HYDROM-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Hydrometer: volume below the surface, specific gravity of a liquid, depth in a lighter one',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 25, max: 60, step: 5, unit: 'g' },
    d: { min: 6, max: 12, step: 1, unit: 'mm' },
    h: { min: 30, max: 80, step: 5, unit: 'mm' },
    s: { min: 0.85, max: 0.95, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the rise takes 6 to 15% of the volume out of the liquid', test: (v) => { let r; try { r = hydrometerStem(v); } catch { return false; } return r.V >= 0.85 * v.m && r.V <= 0.94 * v.m; } },
    { rule: 'in the lighter liquid it sinks 30 to 120 mm more', test: (v) => { let r; try { r = hydrometerStem(v); } catch { return false; } return r.sink >= 30 && r.sink <= 120; } },
  ],

  stem: 'A hydrometer has a mass of {m} g and a round stem {d} mm in diameter. It floats upright in fresh water, with the surface crossing the stem. In a heavier liquid it also floats upright, and {h} mm more of the stem shows above the surface than in water. It is then used in a lighter liquid with a specific gravity of {s}, where the surface still crosses the stem. Take the density of water as 1 g/cm³ and neglect surface tension.',

  figure: figHydrometer,
  model: hydrometerStem,
  live: null,

  items: [
    {
      ask: 'What volume of the hydrometer is below the surface of the heavier liquid?',
      pick: 'V', unit: 'cm³', sig: 3,
      distractors: [
        { name: 'gaveVolumeInWater', value: (v, r) => v.m },
        { name: 'addedStem', value: (v, r) => v.m + (r.A * v.h) / 10 },
        { name: 'usedDiameterAsRadius', value: (v, r) => v.m - (4 * r.A * v.h) / 10 },
        { name: 'gaveStemVolume', value: (v, r) => (r.A * v.h) / 10 },
        { name: 'subtractedTwice', value: (v, r) => v.m - (2 * r.A * v.h) / 10 },
      ],
    },
    {
      ask: 'Determine the specific gravity of the heavier liquid.',
      pick: 'SG', unit: '', sig: 3,
      distractors: [
        { name: 'invertedRatio', value: (v, r) => r.V / v.m },
        { name: 'usedDiameterAsRadius', value: (v, r) => v.m / (v.m - (4 * r.A * v.h) / 10) },
        { name: 'usedHalfRise', value: (v, r) => v.m / (v.m - (r.A * v.h) / 20) },
        { name: 'subtractedTwice', value: (v, r) => v.m / (v.m - (2 * r.A * v.h) / 10) },
      ],
    },
    {
      ask: 'How much deeper does the hydrometer float in the lighter liquid than in water?',
      pick: 'sink', unit: 'mm', sig: 3,
      distractors: [
        { name: 'multipliedByGravity', value: (v, r) => (10 * v.m * (1 - v.s)) / r.A },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.sink / 4 },
        { name: 'usedSquareStem', value: (v, r) => (r.sink * Math.PI) / 4 },
        { name: 'comparedWithHeavierLiquid', value: (v, r) => r.sink + v.h },
        { name: 'gaveHalf', value: (v, r) => r.sink / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `In water the buoyancy equals the weight, so ${v.m} g of water is displaced: ${v.m} cm³ is below the surface.`,
    `Area of the stem: (π/4)(${v.d / 10})² = ${g(r.A)} cm². In the heavier liquid ${g(v.h / 10)} cm less of it is below the surface: V = ${v.m} − ${g(r.A)}(${g(v.h / 10)}) = ${say(r.V)} cm³.`,
    `The weight is the same in both liquids: s(${g(r.V)}) = ${v.m}, so s = ${say(r.SG)}.`,
    `In the lighter liquid the volume below the surface is ${v.m}/${v.s} = ${g(v.m / v.s)} cm³, which is ${g(v.m / v.s - v.m)} cm³ more than in water.`,
    `That is ${g(v.m / v.s - v.m)}/${g(r.A)} = ${g(r.sink / 10)} cm of stem, so it floats ${say(r.sink)} mm deeper.`,
  ],

  refs: ['Archimedes\' principle for a floating body'],

  // Hand-solved: 40 − 0.50265(6) = 36.984; 40/36.984 = 1.0815; (42.105 − 40)/0.50265 = 4.188 cm.
  reference_instance: { vars: { m: 40, d: 8, h: 60, s: 0.95 }, answers: ['37.0', '1.08', '41.9'] },

  status: 'verified',
  bank_version: null,
};
