// MSTE-QS-PIT-001 — pit with sloping sides: loose volume to haul away.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pitHaul } from '../../../js/models/pitHaul.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-PIT-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Pit with sloping sides: loose volume to haul away',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 8, max: 24, step: 1, unit: 'm' },
    b: { min: 5, max: 16, step: 1, unit: 'm' },
    d: { min: 2, max: 5, step: 0.5, unit: 'm' },
    s: { min: 0.5, max: 1.5, step: 0.25, unit: '' },
    w: { min: 15, max: 35, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the pit is longer than wide', test: (v) => v.a >= v.b + 2 },
    { rule: 'the sides take a fair part of the volume', test: (v) => { let r; try { r = pitHaul(v); } catch { return false; } return r.V >= 1.35 * r.A0 * v.d; } },
  ],

  stem: 'A pit for a water tank has a level rectangular bottom {a} m by {b} m and is {d} m deep. All four sides slope {s} m outward for each meter of height. The soil swells by {w}% when it is dug, and all of it is hauled away.',

  figure: null,
  model: pitHaul,
  live: null,

  items: [
    {
      ask: 'Using the prismoidal formula, determine the loose volume that the trucks must haul away.',
      pick: 'loose', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutSwell', value: (v, r) => r.V },
        { name: 'averagedTheEnds', value: (v, r) => ((v.d * (r.A0 + r.A1)) / 2) * (1 + v.w / 100) },
        { name: 'leftOutSlopes', value: (v, r) => r.A0 * v.d * (1 + v.w / 100) },
        { name: 'dividedBySwell', value: (v, r) => r.V / (1 + v.w / 100) },
        { name: 'usedTopArea', value: (v, r) => r.A1 * v.d * (1 + v.w / 100) },
        { name: 'slopedOneSide', value: (v, r) => ((v.d * (r.A0 + 4 * (v.a + (v.s * v.d) / 2) * (v.b + (v.s * v.d) / 2) + (v.a + v.s * v.d) * (v.b + v.s * v.d))) / 6) * (1 + v.w / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Bottom: ${v.a}(${v.b}) = ${g(r.A0)} m². At the ground each side is 2(${v.s})(${v.d}) = ${g(2 * v.s * v.d)} m longer: ${g(v.a + 2 * v.s * v.d)}(${g(v.b + 2 * v.s * v.d)}) = ${g(r.A1)} m².`,
    `At half of the depth: ${g(v.a + v.s * v.d)}(${g(v.b + v.s * v.d)}) = ${g(r.Am)} m².`,
    `Prismoidal formula: V = ${v.d}[${g(r.A0)} + 4(${g(r.Am)}) + ${g(r.A1)}]/6 = ${g(r.V)} m³ in the ground.`,
    `Loose volume: ${g(r.V)}(1 + ${v.w / 100}) = ${say(r.loose)} m³.`,
  ],

  refs: ['Quantity surveying: prismoidal formula, swell of excavated soil'],

  // Hand-solved: 3(60 + 468 + 192)/6 = 360; 360(1.25) = 450.
  reference_instance: { vars: { a: 10, b: 6, d: 3, s: 1, w: 25 }, answers: ['450'] },

  status: 'verified',
  bank_version: null,
};
