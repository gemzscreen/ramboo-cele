// MSTE-HWY-ABRASION-001 — los Angeles abrasion test: loss of the aggregate.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { abrasionLoss } from '../../../js/models/abrasionLoss.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-ABRASION-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-materials',
  archetype: 'Los Angeles abrasion test: loss of the aggregate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    M: { min: 4990, max: 5010, step: 5, unit: 'g' },
    a: { min: 4500, max: 4820, step: 10, unit: 'g' },
    b: { min: 2600, max: 4000, step: 20, unit: 'g' },
  },
  constraints: [
    { rule: 'the loss is 20 to 48%', test: (v) => { let r; try { r = abrasionLoss(v); } catch { return false; } return r.loss >= 20 && r.loss <= 48; } },
    { rule: 'the first loss is 17 to 23% of the whole', test: (v) => { let r; try { r = abrasionLoss(v); } catch { return false; } return r.ratio >= 0.17 && r.ratio <= 0.23; } },
  ],

  stem: 'Crushed rock for a road base is tested in the Los Angeles machine. The dry sample has a mass of {M} g. After 100 turns of the drum, {a} g stays on the 1.70 mm (No. 12) sieve. All of the sample goes back into the drum. After 500 turns in all, {b} g stays on the same sieve, dry.',

  figure: null,
  model: abrasionLoss,
  live: null,

  items: [
    {
      ask: 'Determine the abrasion loss of the aggregate in the full test.',
      pick: 'loss', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveFirstLoss', value: (v, r) => r.first },
        { name: 'gaveWhatStays', value: (v, r) => 100 - r.loss },
        { name: 'usedWhatStaysAsBase', value: (v, r) => (100 * (v.M - v.b)) / v.b },
        { name: 'countedAfterFirstReading', value: (v, r) => (100 * (v.a - v.b)) / v.M },
        { name: 'addedLosses', value: (v, r) => r.loss + r.first },
        { name: 'tookMean', value: (v, r) => (r.loss + r.first) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `What passes the 1.70 mm sieve at the end is the loss: ${v.M} − ${v.b} = ${v.M - v.b} g.`,
    `Loss: ${v.M - v.b}/${v.M} = ${say(r.loss)}% of the first mass.`,
    `After 100 turns it was ${g(r.first)}%, or ${g(r.ratio)} of the whole. A ratio near 0.2 shows a rock of even hardness.`,
  ],

  refs: ['ASTM C131: resistance to degradation of small-size coarse aggregate'],

  // Hand-solved: (5000 − 3520)/5000 = 29.6%.
  reference_instance: { vars: { M: 5000, a: 4700, b: 3520 }, answers: ['29.6'] },

  status: 'verified',
  bank_version: null,
};
