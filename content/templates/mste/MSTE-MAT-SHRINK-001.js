// MSTE-MAT-SHRINK-001 — wet board that dries: its new width.
// Single item. Original scenario and wording (ROADMAP §3).
import { dryingBoard } from '../../../js/models/dryingBoard.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-SHRINK-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.masonry-timber',
  archetype: 'Wet board that dries: its new width',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 150, max: 300, step: 10, unit: 'mm' },
    M1: { min: 35, max: 60, step: 1, unit: '%' },
    M2: { min: 10, max: 18, step: 1, unit: '%' },
    S: { min: 5, max: 9, step: 0.5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A freshly sawn board is {W} mm wide and has a moisture content of {M1}%. In the building it dries to {M2}%. This wood shrinks {S}% across its width from the fiber saturation point of 30% down to the oven-dry state, evenly with the moisture content. The {S}% is taken from the width at or above the saturation point.',

  figure: null,
  model: dryingBoard,
  live: null,

  items: [
    {
      ask: 'How much width does the board lose?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'fromFirstWater', value: (v, r) => (v.W * v.S * (v.M1 - v.M2)) / 3000 },
        { name: 'wholeShrinkage', value: (v, r) => (v.W * v.S) / 100 },
        { name: 'waterDrop', value: (v, r) => (v.W * (30 - v.M2)) / 1000 },
        { name: 'restOfWater', value: (v, r) => (v.W * v.S * v.M2) / 3000 },
        { name: 'ofFirstWater', value: (v, r) => (v.W * v.S * (v.M1 - v.M2)) / (100 * v.M1) },
        { name: 'halfOnly', value: (v, r) => r.d / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `Above 30% the wood loses only free water and keeps its width. The drop that counts is from 30% to ${v.M2}%, or ${r.M}%.`,
    `Shrinkage: ${v.S}(${r.M})/30 = ${g((v.S * r.M) / 30)}% of the width.`,
    `${g((v.S * r.M) / 3000)}(${v.W}) = ${say(r.d)} mm. The board is then ${g(r.W2)} mm wide, which opens gaps in a floor laid with wet boards.`,
  ],

  refs: ['Materials: shrinkage of timber'],

  // Hand-solved: 250(0.08)(15/30).
  reference_instance: { vars: { W: 250, M1: 45, M2: 15, S: 8 }, answers: ['10.0'] },

  status: 'verified',
  bank_version: null,
};
