// MSTE-QS-CUTBARS-001 — equal pieces cut from commercial bars: number of bars to buy.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cutBars } from '../../../js/models/cutBars.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-CUTBARS-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Equal pieces cut from commercial bars: number of bars to buy',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    S: { min: 6, max: 12, step: 1.5, unit: 'm' },
    c: { min: 1.4, max: 4, step: 0.05, unit: 'm' },
    n: { min: 60, max: 400, step: 5, unit: 'pieces' },
  },
  constraints: [
    { rule: 'every bar leaves a useless end of 0.3 m or more', test: (v) => v.S - Math.floor(v.S / v.c + 1e-9) * v.c >= 0.3 },
    { rule: '3 to 6 pieces from a bar', test: (v) => { let r; try { r = cutBars(v); } catch { return false; } return r.each >= 3 && r.each <= 6 && v.n % r.each !== 0 && (1.05 * v.n * v.c) / v.S <= 0.94 * r.N; } },
  ],

  stem: 'A footing schedule needs {n} straight bars of the same size, each {c} m long. They are cut from commercial bars {S} m long, and the short ends that are left cannot be used.',

  figure: null,
  model: cutBars,
  live: null,

  items: [
    {
      ask: 'How many commercial bars must be bought?',
      pick: 'N', unit: 'bars', sig: 3, decimals: 0,
      distractors: [
        { name: 'usedTotalLength', value: (v, r) => Math.ceil((v.n * v.c) / v.S) },
        { name: 'roundedPiecesUp', value: (v, r) => Math.ceil(v.n / (r.each + 1)) },
        { name: 'cutOneLess', value: (v, r) => Math.ceil(v.n / Math.max(1, r.each - 1)) },
        { name: 'addedTenPercent', value: (v, r) => Math.ceil(1.1 * r.N) },
        { name: 'addedFivePercentToLength', value: (v, r) => Math.ceil((1.05 * v.n * v.c) / v.S) },
        { name: 'addedTwentyPercent', value: (v, r) => Math.ceil(1.2 * r.N) },
      ],
    },
  ],

  solution: (v, r) => [
    `Pieces from one bar: ${v.S}/${v.c} = ${g(v.S / v.c)}, so ${r.each} whole pieces.`,
    `Bars: ${v.n}/${r.each} = ${g(v.n / r.each)}, so ${r.N} bars.`,
    `Total length alone would give only ${Math.ceil((v.n * v.c) / v.S)} bars. In fact ${g(r.waste)}% of the steel bought is wasted.`,
  ],

  refs: ['Quantity surveying: cutting list of reinforcing bars'],

  // Hand-solved: 9/2.4 = 3.75, 3 pieces; 200/3 = 66.7, 67 bars.
  reference_instance: { vars: { S: 9, c: 2.4, n: 200 }, answers: ['67'] },

  status: 'verified',
  bank_version: null,
};
