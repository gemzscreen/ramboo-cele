// MSTE-MAT-BRICK-001 — brick soaked in cold and boiling water: saturation coefficient.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { brickSoak } from '../../../js/models/brickSoak.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-BRICK-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.masonry-timber',
  archetype: 'Brick soaked in cold and boiling water: saturation coefficient',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D: { min: 1800, max: 2500, step: 10, unit: 'g' },
    C: { min: 1950, max: 2850, step: 10, unit: 'g' },
    B: { min: 2000, max: 2950, step: 10, unit: 'g' },
  },
  constraints: [
    { rule: 'the brick takes up 8 to 18% in cold water', test: (v) => v.C >= 1.08 * v.D && v.C <= 1.18 * v.D },
    { rule: 'boiling adds more water, and the ratio is 0.65 to 0.92', test: (v) => { let r; try { r = brickSoak(v); } catch { return false; } return r.S >= 0.65 && r.S <= 0.92; } },
  ],

  stem: 'A clay brick has a mass of {D:comma} g when oven-dry. After 24 hours in cold water its mass is {C:comma} g, and after 5 hours in boiling water it is {B:comma} g.',

  figure: null,
  model: brickSoak,
  live: null,

  items: [
    {
      ask: 'Determine the saturation coefficient of the brick.',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'gaveRatioOfMasses', value: (v, r) => v.C / v.B },
        { name: 'gaveInverse', value: (v, r) => 1 / r.S },
        { name: 'dividedByDryMass', value: (v, r) => (v.C - v.D) / v.D },
        { name: 'gaveShareStillOpen', value: (v, r) => 1 - r.S },
        { name: 'usedDryOverBoiled', value: (v, r) => v.D / v.B },
        { name: 'squaredRatio', value: (v, r) => r.S * r.S },
        { name: 'gaveBoiledAbsorption', value: (v, r) => (v.B - v.D) / v.D },
      ],
    },
  ],

  solution: (v, r) => [
    `Water taken from cold water: ${v.C} − ${v.D} = ${v.C - v.D} g, or ${g(r.cold)}% of the dry mass.`,
    `Water taken with boiling: ${v.B} − ${v.D} = ${v.B - v.D} g, or ${g(r.boiled)}%.`,
    `Saturation coefficient: ${v.C - v.D}/${v.B - v.D} = ${say(r.S)}. The lower this value, the more pores stay empty in the rain.`,
  ],

  refs: ['Materials: absorption and saturation coefficient of clay brick'],

  // Hand-solved: 240/300 = 0.800.
  reference_instance: { vars: { D: 2000, C: 2240, B: 2300 }, answers: ['0.800'] },

  status: 'verified',
  bank_version: null,
};
