// MSTE-MAT-BOTTLE-001 — specific gravity of asphalt with a glass bottle.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { asphaltBottle } from '../../../js/models/asphaltBottle.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-BOTTLE-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.bituminous',
  archetype: 'Specific gravity of asphalt with a glass bottle',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 28, max: 38, step: 0.01, unit: 'g' },
    B: { min: 52, max: 64, step: 0.01, unit: 'g' },
    C: { min: 42, max: 58, step: 0.01, unit: 'g' },
    D: { min: 52, max: 66, step: 0.01, unit: 'g' },
  },
  constraints: [
    { rule: 'the specific gravity is 1.00 to 1.05', test: (v) => { let r; try { r = asphaltBottle(v); } catch { return false; } return r.G >= 1 && r.G <= 1.05; } },
    { rule: 'the asphalt fills 40 to 80% of the bottle', test: (v) => { let r; try { r = asphaltBottle(v); } catch { return false; } return r.water >= 0.4 * (v.B - v.A) && r.water <= 0.8 * (v.B - v.A); } },
    { rule: 'the bottle holds 22 to 28 mL', test: (v) => v.B - v.A >= 22 && v.B - v.A <= 28 },
  ],

  stem: 'A glass bottle weighs {A} g when empty and {B} g when full of water. With some asphalt cement in it, it weighs {C} g. When the rest of the bottle is then filled with water, it weighs {D} g. All weighings are at the same temperature.',

  figure: null,
  model: asphaltBottle,
  live: null,

  items: [
    {
      ask: 'Determine the specific gravity of the asphalt.',
      pick: 'G', unit: '', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => r.water / r.asphalt },
        { name: 'dividedByWholeBottle', value: (v, r) => r.asphalt / (v.B - v.A) },
        { name: 'usedWaterLeft', value: (v, r) => r.asphalt / (v.D - v.C) },
        { name: 'usedAllWeights', value: (v, r) => v.C / v.B },
        { name: 'usedLastWeights', value: (v, r) => v.D / v.B },
        { name: 'usedWaterLeftOverBottle', value: (v, r) => (v.D - v.C) / (v.B - v.A) },
      ],
      valid: (x) => x > 0.2 && x < 4,
    },
  ],

  solution: (v, r) => [
    `Asphalt: ${v.C} − ${v.A} = ${g(r.asphalt)} g.`,
    `The full bottle holds ${v.B} − ${v.A} = ${g(v.B - v.A)} g of water. With the asphalt in it there is room for only ${v.D} − ${v.C} = ${g(v.D - v.C)} g.`,
    `So the asphalt takes the place of ${g(r.water)} g of water.`,
    `Specific gravity: ${g(r.asphalt)}/${g(r.water)} = ${say(r.G)}.`,
  ],

  refs: ['Construction materials: specific gravity of asphalt with a pycnometer'],

  // Hand-solved: 18.4 g; 25 − 7 = 18 g; 18.4/18 = 1.02.
  reference_instance: { vars: { A: 32, B: 57, C: 50.4, D: 57.4 }, answers: ['1.02'] },

  status: 'verified',
  bank_version: null,
};
