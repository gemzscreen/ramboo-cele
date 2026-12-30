// PSAD-CMT-SANDSG-001 — specific gravity and absorption of sand in a flask.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandInFlask } from '../../../js/models/sandInFlask.js';
import { figSandFlask } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-SANDSG-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.aggregate-cement-testing',
  archetype: 'Specific gravity and absorption of sand in a flask',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 482, max: 498, step: 1, unit: 'g' },
    B: { min: 640, max: 690, step: 5, unit: 'g' },
    C: { min: 945, max: 1000, step: 1, unit: 'g' },
  },
  constraints: [
    { rule: 'the bulk specific gravity is 2.45 to 2.70', test: (v) => { let r; try { r = sandInFlask(v); } catch { return false; } return r.ssd >= 2.45 && r.ssd <= 2.7; } },
    { rule: 'the apparent specific gravity is 2.85 at most', test: (v) => { let r; try { r = sandInFlask(v); } catch { return false; } return r.app <= 2.85; } },
    { rule: 'the absorption is at least 0.8%', test: (v) => { let r; try { r = sandInFlask(v); } catch { return false; } return r.ab >= 0.8; } },
    { rule: 'the bulk and the apparent specific gravity differ by at least 2.5%', test: (v) => { let r; try { r = sandInFlask(v); } catch { return false; } return r.app >= 1.025 * r.ssd; } },
  ],

  stem: 'In a test of river sand, 500 g of the sand is brought to the saturated surface-dry condition, that is, with its pores full of water and its surface dry. It is put in a flask, which is then filled with water to the mark. The flask now has a mass of {C} g. Filled to the same mark with water alone, the flask has a mass of {B} g. The sand is taken out and dried in an oven, and its mass is then {A} g.',

  figure: figSandFlask,
  model: sandInFlask,
  live: null,

  items: [
    {
      ask: 'Determine the bulk specific gravity of the sand in the saturated surface-dry condition.',
      pick: 'ssd', unit: '', sig: 3,
      distractors: [
        { name: 'usedDryMass', value: (v, r) => r.od },
        { name: 'gaveApparent', value: (v, r) => r.app },
        { name: 'leftOutPoresBelow', value: (v, r) => 500 / (v.B + v.A - v.C) },
        { name: 'tookGainAsVolume', value: (v, r) => 500 / (v.C - v.B) },
        { name: 'tookGainAsVolumeDry', value: (v, r) => v.A / (v.C - v.B) },
        { name: 'gaveDensityOfWholeFlask', value: (v, r) => v.C / v.B },
      ],
    },
    {
      ask: 'Determine the apparent specific gravity of the sand.',
      pick: 'app', unit: '', sig: 3,
      distractors: [
        { name: 'gaveSurfaceDry', value: (v, r) => r.ssd },
        { name: 'gaveOvenDry', value: (v, r) => r.od },
        { name: 'usedSurfaceDryOnTop', value: (v, r) => 500 / (v.B + v.A - v.C) },
        { name: 'averagedTwo', value: (v, r) => (r.ssd + r.app) / 2 },
        { name: 'tookGainAsVolume', value: (v, r) => v.A / (v.C - v.B) },
        { name: 'tookGainAsVolumeWet', value: (v, r) => 500 / (v.C - v.B) },
        { name: 'subtractedPoresTwice', value: (v, r) => v.A / (r.out - 2 * (500 - v.A)) },
      ],
    },
    {
      ask: 'Determine the absorption of the sand.',
      pick: 'ab', unit: '%', sig: 3,
      distractors: [
        { name: 'usedSurfaceDryMass', value: (v, r) => (500 - v.A) / 5 },
        { name: 'usedVolume', value: (v, r) => (100 * (500 - v.A)) / r.out },
        { name: 'usedFlaskMass', value: (v, r) => (100 * (500 - v.A)) / v.B },
        { name: 'usedPartsOfFlask', value: (v, r) => (100 * (500 - v.A)) / (v.C - v.B) },
        { name: 'halvedIt', value: (v, r) => r.ab / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Water pushed out by the grains with their pores: ${v.B} + 500 − ${v.C} = ${r.out} g, or ${r.out} cm³.`,
    `Bulk specific gravity, surface-dry: 500/${r.out} = ${say(r.ssd)}.`,
    `The apparent specific gravity counts only the solid part, without the pores that water can enter: ${v.A}/(${v.B} + ${v.A} − ${v.C}) = ${say(r.app)}.`,
    `Absorption: (500 − ${v.A})/${v.A} = ${say(r.ab)}%.`,
  ],

  refs: ['Specific gravity and absorption of fine aggregate (ASTM C128)'],

  // Hand-solved: 500/190 = 2.63; 490/180 = 2.72; 10/490 = 2.04%.
  reference_instance: { vars: { A: 490, B: 660, C: 970 }, answers: ['2.63', '2.72', '2.04'] },

  status: 'verified',
  bank_version: null,
};
