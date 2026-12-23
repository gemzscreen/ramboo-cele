// MSTE-MAT-TACK-001 — tack coat: diluted asphalt emulsion for a road.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tackCoat } from '../../../js/models/tackCoat.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-TACK-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.bituminous',
  archetype: 'Tack coat: diluted asphalt emulsion for a road',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 6, max: 14, step: 0.5, unit: 'm' },
    L: { min: 0.8, max: 4, step: 0.2, unit: 'km' },
    q: { min: 0.12, max: 0.3, step: 0.02, unit: 'L/m²' },
    s: { min: 57, max: 65, step: 1, unit: '%' },
    k: { min: 0.5, max: 1, step: 0.25, unit: '' },
  },
  constraints: [
    { rule: 'the spray does not run off', test: (v) => (v.q / (v.s / 100)) * (1 + v.k) <= 0.7 },
    { rule: 'the job takes 2000 to 30000 liters', test: (v) => { let r; try { r = tackCoat(v); } catch { return false; } return r.mix >= 2000 && r.mix <= 30000; } },
  ],

  stem: 'A road {W} m wide gets a tack coat over a length of {L} km before its overlay. After the water has dried, {q} L of asphalt must be left on each square meter. The emulsion holds {s}% asphalt by volume. At the site each liter of emulsion is thinned with {k} L of water.',

  figure: null,
  model: tackCoat,
  live: null,

  items: [
    {
      ask: 'How much of the thinned emulsion must be sprayed?',
      pick: 'mix', unit: 'L', sig: 3,
      distractors: [
        { name: 'leftOutAddedWater', value: (v, r) => r.E },
        { name: 'gaveAsphalt', value: (v, r) => 1000 * v.W * v.L * v.q },
        { name: 'leftOutEmulsionWater', value: (v, r) => 1000 * v.W * v.L * v.q * (1 + v.k) },
        { name: 'usedWaterShare', value: (v, r) => (1000 * v.W * v.L * v.q * (1 + v.k)) / (1 - v.s / 100) },
        { name: 'multipliedByResidue', value: (v, r) => (1000 * v.W * v.L * v.q * v.s * (1 + v.k)) / 100 },
        { name: 'gaveAddedWater', value: (v, r) => r.E * v.k },
        { name: 'thinnedTwice', value: (v, r) => r.mix * (1 + v.k) },
      ],
    },
  ],

  solution: (v, r) => [
    `Area: ${v.W}(${g(1000 * v.L)}) = ${g(1000 * v.W * v.L)} m². Asphalt to leave on it: ${v.q}(${g(1000 * v.W * v.L)}) = ${g(1000 * v.W * v.L * v.q)} L.`,
    `Emulsion that holds this asphalt: ${g(1000 * v.W * v.L * v.q)}/${v.s / 100} = ${g(r.E)} L.`,
    `With the added water: ${g(r.E)}(1 + ${v.k}) = ${say(r.mix)} L, or ${g(r.rate)} L on each square meter.`,
  ],

  refs: ['Road construction: tack coat with emulsified asphalt, residual rate'],

  // Hand-solved: 2520/0.6 = 4200; × 2 = 8400.
  reference_instance: { vars: { W: 7, L: 2, q: 0.18, s: 60, k: 1 }, answers: ['8400'] },

  status: 'verified',
  bank_version: null,
};
