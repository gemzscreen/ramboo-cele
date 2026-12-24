// HGE-SOIL-SOAKED-001 — saturated clay of known weight and water content: dry unit weight, specific gravity, void ratio.
// Situation. Original scenario and wording (ROADMAP §3).
import { soakedSample } from '../../../js/models/soakedSample.js';
import { figSoakedSample } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SOAKED-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.phase-relations',
  archetype: 'Saturated clay of known weight and water content: dry unit weight, specific gravity, void ratio',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    G: { min: 17, max: 21.5, step: 0.1, unit: 'kN/m³' },
    w: { min: 16, max: 48, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the solids have a specific gravity of 2.60 to 2.80', test: (v) => { let r; try { r = soakedSample(v); } catch { return false; } return r.Gs >= 2.6 && r.Gs <= 2.8; } },
  ],

  stem: 'A sample of clay is taken from below the water table and is fully saturated. It weighs {G} kN/m³ and has a water content of {w}%. Water weighs 9.81 kN/m³.',

  figure: figSoakedSample,
  model: soakedSample,
  live: null,

  items: [
    {
      ask: 'Determine the dry unit weight of the clay.',
      pick: 'gd', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'subtractedWater', value: (v, r) => v.G - 9.81 },
        { name: 'subtractedShare', value: (v, r) => v.G * (1 - v.w / 100) },
        { name: 'multiplied', value: (v, r) => v.G * (1 + v.w / 100) },
        { name: 'subtractedWaterContentOfWater', value: (v, r) => v.G - (v.w / 100) * 9.81 },
        { name: 'keptUnitWeight', value: (v, r) => v.G },
        { name: 'usedDoubleWater', value: (v, r) => v.G / (1 + v.w / 50) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gd) >= 0.05 * Math.abs(r.gd),
    },
    {
      ask: 'Determine the specific gravity of the solids.',
      pick: 'Gs', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutVoids', value: (v, r) => r.gd / 9.81 },
        { name: 'usedSaturatedWeight', value: (v, r) => v.G / (9.81 - (v.w / 100) * r.gd) },
        { name: 'usedSaturatedInBoth', value: (v, r) => v.G / (9.81 - (v.w / 100) * v.G) },
        { name: 'usedSubmergedWeight', value: (v, r) => r.gd / (v.G - r.gd) },
        { name: 'dividedByWater', value: (v, r) => v.G / 9.81 },
        { name: 'leftOutDryWeight', value: (v, r) => r.gd / (9.81 * (1 - v.w / 100)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Gs) >= 0.05 * Math.abs(r.Gs),
    },
    {
      ask: 'Determine the void ratio of the clay.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'gavePorosity', value: (v, r) => r.e / (1 + r.e) },
        { name: 'usedAssumedSolids', value: (v, r) => v.w / 100 },
        { name: 'dividedByWaterContent', value: (v, r) => (1 - v.w / 100) * r.Gs - 1 },
        { name: 'usedMoistWeight', value: (v, r) => (r.Gs * 9.81) / v.G - 1 },
        { name: 'multipliedByRatio', value: (v, r) => r.e * (1 + v.w / 100) },
        { name: 'leftOutOne', value: (v, r) => (r.Gs * 9.81) / r.gd },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.05 * Math.abs(r.e),
    },
  ],

  solution: (v, r) => [
    `Dry unit weight: ${v.G}/(1 + ${v.w / 100}) = ${say(r.gd)} kN/m³.`,
    `One cubic meter holds ${v.w / 100}(${g(r.gd)}) = ${g((v.w / 100) * r.gd)} kN of water, which fills ${g(((v.w / 100) * r.gd) / 9.81)} m³. The solids fill the rest, so G<sub>s</sub> = ${g(r.gd)}/(9.81 − ${g((v.w / 100) * r.gd)}) = ${say(r.Gs)}.`,
    `The voids are full of water: e = wG<sub>s</sub> = ${v.w / 100}(${g(r.Gs)}) = ${say(r.e)}.`,
  ],

  refs: ['Soil mechanics: phase relations of a saturated soil'],

  // Hand-solved: 20/1.25 = 16.0; 16/5.81 = 2.75; 0.25(2.7539) = 0.688.
  reference_instance: { vars: { G: 20, w: 25 }, answers: ['16.0', '2.75', '0.688'] },

  status: 'verified',
  bank_version: null,
};
