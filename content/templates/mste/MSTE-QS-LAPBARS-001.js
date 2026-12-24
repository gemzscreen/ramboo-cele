// MSTE-QS-LAPBARS-001 — bars along a strip footing with laps: mass of steel.
// Single item. Original scenario and wording (ROADMAP §3).
import { lappedBars } from '../../../js/models/lappedBars.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-LAPBARS-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Bars along a strip footing with laps: mass of steel',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 30, max: 90, step: 1, unit: 'm' },
    l: { min: 12, max: 12, step: 1, unit: 'm' },
    p: { min: 600, max: 1200, step: 50, unit: 'mm' },
    d: { min: 16, max: 25, step: 1, unit: 'mm' },
    n: { min: 3, max: 6, step: 1, unit: 'bars' },
  },
  constraints: [
    { rule: 'a common bar', test: (v) => [16, 20, 25].includes(v.d) },
    { rule: 'the lap is 40 to 60 bar diameters', test: (v) => v.p >= 40 * v.d && v.p <= 60 * v.d },
    { rule: 'the number of stock bars is clear', test: (v) => ((v.L - v.p / 1000) / (v.l - v.p / 1000)) % 1 >= 0.1 },
  ],

  stem: 'A strip footing is {L} m long. {n} bars with a diameter of {d} mm run along its whole length, side by side. The bars are sold in lengths of {l} m, and wherever two bars meet, they overlap by {p} mm. As few laps as possible are used, and the last bar of each line is cut to fit. Leave out the cover at the ends. Steel has a density of 7850 kg/m³.',

  figure: null,
  model: lappedBars,
  live: null,

  items: [
    {
      ask: 'What is the mass of the bars in the footing, without the cut-off pieces?',
      pick: 'W', unit: 'kg', sig: 3,
      distractors: [
        { name: 'leftOutLaps', value: (v, r) => v.n * v.L * r.w },
        { name: 'wholeStock', value: (v, r) => v.n * r.k * v.l * r.w },
        { name: 'oneLapMore', value: (v, r) => v.n * (v.L + (r.k * v.p) / 1000) * r.w },
        { name: 'oneLineMore', value: (v, r) => (v.n + 1) * r.all * r.w },
        { name: 'lapsTwice', value: (v, r) => v.n * (v.L + (2 * (r.k - 1) * v.p) / 1000) * r.w },
        { name: 'oneLineLess', value: (v, r) => (v.n - 1) * r.all * r.w },
        { name: 'subtracted', value: (v, r) => v.n * (v.L - ((r.k - 1) * v.p) / 1000) * r.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.018 * r.W,
    },
  ],

  solution: (v, r) => [
    `Each bar after the first adds ${v.l} − ${v.p / 1000} = ${g(v.l - v.p / 1000)} m. (${v.L} − ${v.p / 1000})/${g(v.l - v.p / 1000)} = ${g((v.L - v.p / 1000) / (v.l - v.p / 1000))}, so one line needs ${r.k} bars and has ${r.k - 1} laps.`,
    `Length of one line: ${v.L} + ${r.k - 1}(${v.p / 1000}) = ${g(r.all)} m.`,
    `Mass: 7850(π/4)(${v.d / 1000})² = ${g(r.w)} kg/m. ${v.n}(${g(r.all)})(${g(r.w)}) = ${say(r.W)} kg.`,
  ],

  refs: ['Quantity surveying: reinforcement with laps'],

  // Hand-solved: 4(50 + 4 x 0.9)(2.46615) = 528.7 kg.
  reference_instance: { vars: { L: 50, l: 12, p: 900, d: 20, n: 4 }, answers: ['529'] },

  status: 'verified',
  bank_version: null,
};
