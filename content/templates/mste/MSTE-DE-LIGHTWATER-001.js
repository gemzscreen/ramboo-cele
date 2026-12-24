// MSTE-DE-LIGHTWATER-001 — light that fades in a lake: depth where a given share is left.
// Single item. Original scenario and wording (ROADMAP §3).
import { lightInWater } from '../../../js/models/lightInWater.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-LIGHTWATER-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Light that fades in a lake: depth where a given share is left',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x1: { min: 1, max: 4, step: 0.5, unit: 'm' },
    p1: { min: 30, max: 75, step: 5, unit: '%' },
    p2: { min: 1, max: 10, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the reading is not at 1 m', test: (v) => v.x1 !== 1 },
    { rule: 'the depth is 4 to 40 m', test: (v) => { let r; try { r = lightInWater(v); } catch { return false; } return r.x >= 4 && r.x <= 40; } },
  ],

  stem: 'Sunlight fades as it goes down into a lake. In each thin layer, the loss is in proportion to the light that enters it and to the thickness of the layer. At a depth of {x1} m, {p1}% of the light at the surface is left. Water plants need at least {p2}% of the light at the surface.',

  figure: null,
  model: lightInWater,
  live: null,

  items: [
    {
      ask: 'Down to what depth can these plants grow?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => (v.x1 * (100 - v.p2)) / (100 - v.p1) },
        { name: 'ratioOfShares', value: (v, r) => (v.x1 * v.p1) / v.p2 },
        { name: 'fromReading', value: (v, r) => r.x - v.x1 },
        { name: 'addedReading', value: (v, r) => r.x + v.x1 },
        { name: 'usedLoss', value: (v, r) => (v.x1 * Math.log(v.p2 / 100)) / Math.log(1 - v.p1 / 100) },
        { name: 'halfOnly', value: (v, r) => r.x / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `dI/dx = −kI gives I = I₀e^−kx.`,
    `At ${v.x1} m: ${v.p1 / 100} = e^−${v.x1}k, so k = ${g(r.k)} per m.`,
    `${v.p2 / 100} = e^−${g(r.k)}x, so x = ${say(r.x)} m. Muddy water after a flood makes k larger, and the deep plants die.`,
  ],

  refs: ['Differential equations: separable, exponential decay'],

  // Hand-solved: 2 ln 0.04/ln 0.5 = 9.29 m.
  reference_instance: { vars: { x1: 2, p1: 50, p2: 4 }, answers: ['9.29'] },

  status: 'verified',
  bank_version: null,
};
